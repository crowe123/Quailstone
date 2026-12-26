#!/usr/bin/env python3
"""Semantic baseline scorer for the query "landscaping san diego".

Usage:
  python3 semantic_score.py build  corpus/*.html     # rebuild term list + weights from ranking pages
  python3 semantic_score.py score  mypage.html [more.html ...]   # score local HTML/text file(s)
  python3 semantic_score.py score  mypage.html --missing   # also list terms not yet used

Method:
  * Text = visible text of the page with <script>, <style>, <noscript>, <nav>, <header>,
    <footer>, <form>, <svg>, <iframe>, <select>, <button> removed (.txt files used as-is).
  * Terms = single words and adjacent two-word phrases, lowercased, stopwords and
    boilerplate/brand words removed.
  * Term list = top N_TERMS terms ranked by (pages using it, then mean capped count),
    restricted to terms used by at least MIN_PAGES corpus pages.
  * weight(term) = pages_using / pages_total
  * score(page)  = sum over terms of min(count, CAP) * weight
  * baseline     = mean score of the corpus pages (stored in term_weights.json)
"""
import sys, re, json, os, html
from html.parser import HTMLParser
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
WEIGHTS = os.path.join(HERE, 'term_weights.json')
N_TERMS, CAP, MIN_PAGES = 80, 5, 3

STOP = set("""a about above after again against all also am an and any are aren as at be because been before being below
between both but by can cannot could did do does doing don down during each few for from further get got had has have having
he her here hers him his how i if in into is it its itself just let like ll may me might more most must my no nor not now of
off on once one only or other our ours out over own re s same she should so some such t than that the their theirs them then
there these they this those through to too under until up us ve very was we were what when where which while who whom why will
with would you your yours yourself d m o y two three four five six seven eight nine ten first new us see use used using make
made many much need needs want take every within across around per well best great top help helps including include includes
without whether often right here way ways back even still always never today next last year years day days time times
bring brings come comes look looks find finds receive start starts explore everything support full offer offers provide provides
complete know work works working thing things give gives keep keeps going long high based set ensure""".split())
# words too generic alone but meaningful inside a phrase (kept for two-word phrases only)
PHRASE_ONLY = set("san diego artificial retaining living county california".split())
# navigation / UI / brand boilerplate that carries no topical meaning
BOILER = set("""click view read learn menu home contact call email phone privacy policy terms cookie cookies skip content
login sign signup search page pages site website copyright rights reserved facebook instagram youtube twitter linkedin yelp
houzz thumbtack angi google nextdoor share follow subscribe newsletter submit send message name address zip code required
select please enter loading close open show hide previous next slide photos photo image video gallery blog post posts
com www http https inc llc ca jan feb mar apr jun jul aug sep oct nov dec pro pros hired hire hires verified responds
quickly online now review reviews rating ratings stars star nearman greenway greendreams gdl brightview benchmark pacific
install direct solutions dreams green said says overall like liked request requests profile profiles details filter filters
sort results result near area areas mi miles ago month months week weeks hour hours hrs min mins reply replied
ll ve re don didn doesn isn wasn couldn wouldn won""".split())
KEEP_SHORT = {'hoa', 'sod', 'bbq', 'led', 'turf', 'yard', 'lawn', 'tree', 'soil', 'pool', 'spa', 'fire', 'deck', 'wall', 'walk', 'rock'}
SKIP_TAGS = {'script', 'style', 'noscript', 'nav', 'header', 'footer', 'form', 'svg', 'iframe', 'select', 'button', 'template'}
VOID = {'br', 'hr', 'img', 'input', 'meta', 'link', 'source', 'area', 'base', 'col', 'embed', 'param', 'track', 'wbr'}


class _Text(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out, self.skip = [], 0

    def handle_starttag(self, tag, attrs):
        if tag in VOID:
            self.out.append(' . ' if tag in ('br', 'hr') else ' ')
            return
        if tag in SKIP_TAGS:
            self.skip += 1
        elif tag in ('p', 'div', 'li', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'td', 'tr', 'section', 'article', 'a', 'span'):
            self.out.append(' . ' if tag not in ('a', 'span') else ' ')

    def handle_endtag(self, tag):
        if tag in SKIP_TAGS and self.skip:
            self.skip -= 1
        elif tag in ('p', 'div', 'li', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'td', 'tr', 'section', 'article'):
            self.out.append(' . ')

    def handle_data(self, data):
        if not self.skip:
            self.out.append(data)


def extract_text(path):
    raw = open(path, encoding='utf-8', errors='ignore').read()
    if path.lower().endswith(('.html', '.htm')) or '<html' in raw[:2000].lower() or '<body' in raw.lower():
        p = _Text()
        p.feed(raw)
        return ' '.join(p.out)
    return raw


def normalize(w):
    # light plural folding so "pavers"/"paver", "landscapes"/"landscape" count together
    if len(w) > 4 and w.endswith('ies'):
        return w[:-3] + 'y'
    if len(w) > 3 and w.endswith('s') and not w.endswith(('ss', 'us', 'is')):
        return w[:-1]
    return w


def ok(w):
    return ("'" not in w and w not in STOP and w not in BOILER and not w.isdigit()
            and (len(w) > 3 or w in KEEP_SHORT or len(w) == 3 and w not in STOP))


def term_counts(text):
    text = html.unescape(text).lower().replace('’', "'")
    c = Counter()
    for sent in re.split(r'[.!?;:|\n\r•·—–()\[\]{}"“”/\\,]+', text):
        toks = [normalize(t) for t in re.findall(r"[a-z][a-z'\-]*[a-z]|[a-z]", sent)]
        toks = [t.strip("'-") for t in toks]
        for i, t in enumerate(toks):
            if ok(t):
                if t not in PHRASE_ONLY:
                    c[t] += 1
                if i + 1 < len(toks) and ok(toks[i + 1]):
                    c[t + ' ' + toks[i + 1]] += 1
    return c


def word_count(text):
    return len(re.findall(r"[A-Za-z0-9][A-Za-z0-9'\-]*", text))


def score(counts, weights):
    return sum(min(counts.get(t, 0), CAP) * w for t, w in weights.items())


def build(files):
    docs = {os.path.basename(f): term_counts(extract_text(f)) for f in files}
    n = len(docs)
    df, tot = Counter(), Counter()
    for c in docs.values():
        for t, v in c.items():
            df[t] += 1
            tot[t] += v
    cand = [t for t in df if df[t] >= MIN_PAGES]
    capmean = {t: sum(min(c.get(t, 0), CAP) for c in docs.values()) / n for t in cand}
    cand.sort(key=lambda t: (-df[t], -capmean[t], t))
    terms = cand[:N_TERMS]
    weights = {t: round(df[t] / n, 4) for t in terms}
    rows = [{'term': t, 'pages_using': df[t], 'pages_total': n, 'weight': weights[t],
             'avg_count_per_page': round(tot[t] / n, 2),
             'avg_count_on_pages_using': round(tot[t] / df[t], 2)} for t in terms]
    scores = {name: round(score(c, weights), 2) for name, c in docs.items()}
    baseline = round(sum(scores.values()) / n, 2)
    json.dump({'query': 'landscaping san diego', 'n_terms': N_TERMS, 'cap': CAP, 'pages_total': n,
               'max_possible_score': round(sum(weights.values()) * CAP, 2),
               'baseline_avg_score': baseline, 'corpus_scores': scores, 'weights': weights, 'terms': rows},
              open(WEIGHTS, 'w'), indent=1)
    print(f'{"#":>2} {"term":28} pages  avg/page  avg/using  weight')
    for i, r in enumerate(rows, 1):
        print(f'{i:>2} {r["term"]:28} {r["pages_using"]:>2}/{n}  {r["avg_count_per_page"]:>7}  {r["avg_count_on_pages_using"]:>8}  {r["weight"]}')
    print('\nPer-page scores:')
    for k, v in sorted(scores.items(), key=lambda x: -x[1]):
        print(f'  {v:>7}  {k}')
    print(f'\nBASELINE (mean) = {baseline}   max possible = {round(sum(weights.values()) * CAP, 2)}')
    print('saved', WEIGHTS)


def score_files(files, show_missing):
    d = json.load(open(WEIGHTS))
    w = d['weights']
    for f in files:
        text = extract_text(f)
        c = term_counts(text)
        s = score(c, w)
        used = [t for t in w if c.get(t, 0) > 0]
        print(f'{f}\n  words={word_count(text)}  score={s:.2f}  baseline={d["baseline_avg_score"]}  '
              f'ratio={s / d["baseline_avg_score"]:.2f}x  max={d["max_possible_score"]}  terms_used={len(used)}/{len(w)}')
        if show_missing:
            miss = sorted((t for t in w if c.get(t, 0) == 0), key=lambda t: -w[t])
            under = sorted((t for t in w if 0 < c.get(t, 0) < CAP), key=lambda t: -w[t])
            print('  MISSING (weight):', ', '.join(f'{t} ({w[t]})' for t in miss))
            print('  BELOW CAP (count):', ', '.join(f'{t} ({c[t]})' for t in under))


if __name__ == '__main__':
    if len(sys.argv) < 3 or sys.argv[1] not in ('build', 'score'):
        sys.exit(__doc__)
    args = [a for a in sys.argv[2:] if not a.startswith('--')]
    if sys.argv[1] == 'build':
        build(args)
    else:
        score_files(args, '--missing' in sys.argv)
