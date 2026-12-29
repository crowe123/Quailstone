// Replaces slot tokens written in markdown with real HTML:
//   [[embed]]          one lazy map (or YouTube) iframe, from frontmatter mapQuery / videoUrl
//   [[gallery]]        "How the work looks" images for this page, from src/data/images.json
//   [[phone]]          the phone number as a plain tel: link, read from src/config.ts
//   [[phone:line]]     the same as a highlighted line with the opening days beside it
//   [[beforeafter]]    the page's before and after example images side by side
//   [[chips:field]]    a frontmatter string array as a chip list (neighborhoods, landmarks, routes)
// A slot with no data is removed, so pages never render an empty block or a placeholder.
import fs from 'node:fs';
import path from 'node:path';

const el = (tagName, properties = {}, children = []) => ({ type: 'element', tagName, properties, children });
const text = (value) => ({ type: 'text', value });

function imgNode(i, eager = false) {
  const props = { src: i.src, alt: i.alt ?? '', width: i.width, height: i.height, loading: eager ? 'eager' : 'lazy', decoding: 'async' };
  if (i.srcset) { props.srcSet = i.srcset; props.sizes = i.sizes ?? '(min-width: 768px) 704px, 100vw'; }
  return el('img', props);
}

export default function rehypeSlots() {
  return (tree, file) => {
    const fm = file.data?.astro?.frontmatter ?? {};
    const manifestPath = path.resolve('src/data/images.json');
    const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};
    const key = path.basename(file.path ?? '', '.md');
    const dir = path.basename(path.dirname(file.path ?? ''));
    const page = manifest[`${dir}/${key}`] ?? {};

    const walk = (node) => {
      if (!node.children) return;
      node.children = node.children.flatMap((child) => {
        if (child.type === 'element' && child.tagName === 'p' && child.children.length === 1 && child.children[0].type === 'text') {
          const m = child.children[0].value.trim().match(/^\[\[([a-z]+)(?::([\w-]+))?\]\]$/);
          if (m) {
            const [, kind, arg] = m;
            if (kind === 'embed') {
              const yt = fm.videoUrl?.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/)?.[1];
              const src = yt ? `https://www.youtube-nocookie.com/embed/${yt}` : `https://www.google.com/maps?q=${encodeURIComponent(fm.mapQuery ?? 'San Diego, CA')}&output=embed`;
              const title = yt ? `Video: ${fm.h1}` : `Map of the ${fm.place ?? 'San Diego County'} service area`;
              return [el('div', { className: ['embed'] }, [el('iframe', { src, title, width: 800, height: 450, loading: 'lazy', referrerPolicy: 'no-referrer-when-downgrade', allowFullScreen: true })])];
            }
            if (kind === 'gallery') {
              const g = page.gallery ?? [];
              if (!g.length) return [];
              return [el('h3', {}, [text('How the work looks')]), el('div', { className: ['gallery'] }, g.map((i) => imgNode(i))), el('p', { className: ['cap'] }, [text('Example images of this type of work. They are not photographs of real jobs.')])];
            }
            if (kind === 'phone') {
              // Phone comes from src/config.ts, the single identity file; it is never written into content.
              const cfg = fs.readFileSync(path.resolve('src/config.ts'), 'utf8');
              const display = cfg.match(/display: '([^']+)', e164/)?.[1];
              const e164 = cfg.match(/e164: '([^']+)'/)?.[1];
              if (!display || !e164) return [];
              const tel = el('p', {}, [el('a', { className: ['tel-lg'], href: `tel:${e164}` }, [text(display)])]);
              if (arg !== 'line') return [tel];
              const days = cfg.match(/hours: \{ display: '([^',]+)/)?.[1];
              return [el('div', { className: ['phone-inline'] }, [tel, el('p', { className: ['tel-note'] }, [text(days ? `Answered ${days}` : '')])])];
            }
            if (kind === 'beforeafter') {
              // The page's before and after example images side by side, taken out of the automatic placement.
              const pick = (w) => (page.inline ?? []).find((i) => (i.caption ?? '').includes(`“${w}”`));
              const [b, a] = [pick('before'), pick('after')];
              if (!b || !a) return [];
              page.inlineAuto = page.inline.filter((i) => i !== b && i !== a);
              const side = (i, label) => el('div', {}, [imgNode({ ...i, sizes: '(min-width: 768px) 344px, 50vw' }), el('p', { className: ['ba-label'] }, [text(label)])]);
              return [el('div', { className: ['before-after'] }, [side(b, 'Before'), side(a, 'After')]), el('p', { className: ['cap'] }, [text('Example images of a lawn replaced with low-water planting. They are not photographs of a real job.')])];
            }
            if (kind === 'chips') {
              const items = fm[arg] ?? [];
              if (!items.length) return [];
              return [el('ul', { className: ['chips'] }, items.map((t) => el('li', {}, [text(t)])))];
            }
          }
        }
        walk(child);
        return [child];
      });
    };
    walk(tree);

    // Inline images from the manifest are placed automatically: one before each H2 after the
    // first, and any left over as a group before the last H2. Pages never write image markup.
    const inline = [...(page.inlineAuto ?? page.inline ?? [])];
    if (inline.length && !tree.children.some((n) => n.type === 'element' && n.tagName === 'img')) {
      const h2s = tree.children.map((n, i) => (n.type === 'element' && n.tagName === 'h2' ? i : -1)).filter((i) => i > -1);
      const slots = h2s.slice(1);
      const out = []; let k = 0;
      tree.children.forEach((n, i) => {
        if (slots.includes(i) && inline.length) {
          const isLast = i === slots[slots.length - 1];
          const take = isLast ? inline.splice(0) : inline.splice(0, 1);
          for (const im of take) out.push(imgNode(im), el('p', { className: ['cap'] }, [text(im.caption ?? '')]));
        }
        out.push(n);
      });
      for (const im of inline) out.push(imgNode(im), el('p', { className: ['cap'] }, [text(im.caption ?? '')]));
      tree.children = out;
    }
  };
}
