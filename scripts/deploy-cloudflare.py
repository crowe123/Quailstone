#!/usr/bin/env python3
"""Publishes dist/ to the Cloudflare Pages project by direct upload. Run `npm run build` first.

One command, with a Cloudflare API token (permission: Account > Cloudflare Pages > Edit):
  CLOUDFLARE_API_TOKEN=<token> python3 scripts/deploy-cloudflare.py
It hashes every file, uploads the ones Cloudflare does not have yet, creates the deployment
and prints its address. In a Claude cloud session the token is saved on the environment and
added by the network proxy, so any placeholder value works: CLOUDFLARE_API_TOKEN=proxy-injected

Without an API token: pass a short-lived upload token as PAGES_UPLOAD_JWT (from
GET /accounts/{id}/pages/projects/{name}/upload-token). The files are uploaded and
.deploy-manifest.json is written; the deployment itself must then be created separately.

In a Claude cloud session with the token saved on the environment, the proxy replaces the
upload token on the file-upload calls too and Cloudflare refuses them (403). There, upload
the files before the token is saved (or after removing it), then create the deployment
alone with: PAGES_SKIP_UPLOAD=1 CLOUDFLARE_API_TOKEN=proxy-injected python3 scripts/deploy-cloudflare.py

Wrangler does the same job: npx wrangler pages deploy dist --project-name=quailstone-landscaping
"""
import base64, json, mimetypes, os, sys, urllib.request
from blake3 import blake3

DIST = 'dist'
API = 'https://api.cloudflare.com/client/v4/pages/assets'
ACCOUNT = os.environ.get('CLOUDFLARE_ACCOUNT_ID', '0f2e40d2f40fb5b09ed7f4cf9ca95076')
PROJECT = os.environ.get('PAGES_PROJECT', 'quailstone-landscaping')
BRANCH = os.environ.get('PAGES_BRANCH', 'main')
TOKEN = os.environ.get('CLOUDFLARE_API_TOKEN', '')
PROJECT_API = f'https://api.cloudflare.com/client/v4/accounts/{ACCOUNT}/pages/projects/{PROJECT}'
JWT = os.environ.get('PAGES_UPLOAD_JWT', '')
if TOKEN and not JWT:
    req = urllib.request.Request(f'{PROJECT_API}/upload-token', headers={'Authorization': f'Bearer {TOKEN}'})
    JWT = json.load(urllib.request.urlopen(req, timeout=60))['result']['jwt']
SKIP = {'_headers', '_redirects', '_routes.json', '_worker.js'}
mimetypes.add_type('image/webp', '.webp'); mimetypes.add_type('font/woff2', '.woff2')
mimetypes.add_type('text/markdown', '.md'); mimetypes.add_type('application/manifest+json', '.webmanifest')

files = {}
for root, _, names in os.walk(DIST):
    for n in names:
        full = os.path.join(root, n); rel = '/' + os.path.relpath(full, DIST).replace(os.sep, '/')
        if rel.lstrip('/') in SKIP: continue
        data = open(full, 'rb').read()
        ext = os.path.splitext(n)[1][1:]
        b64 = base64.b64encode(data).decode()
        h = blake3((b64 + ext).encode()).hexdigest()[:32]
        files[rel] = {'hash': h, 'b64': b64, 'type': mimetypes.guess_type(n)[0] or 'application/octet-stream', 'size': len(data)}

manifest = {p: f['hash'] for p, f in files.items()}
json.dump(manifest, open('.deploy-manifest.json', 'w'))
print(f'{len(files)} files, {sum(f["size"] for f in files.values()) / 1e6:.1f} MB; manifest written to .deploy-manifest.json')
if not JWT:
    sys.exit('PAGES_UPLOAD_JWT not set: manifest written, nothing uploaded')

if not os.environ.get('PAGES_SKIP_UPLOAD'):
    def call(path, body):
        req = urllib.request.Request(f'{API}/{path}', data=json.dumps(body).encode(), headers={'Authorization': f'Bearer {JWT}', 'Content-Type': 'application/json'})
        return json.load(urllib.request.urlopen(req, timeout=300))

    hashes = sorted({f['hash'] for f in files.values()})
    missing = set(call('check-missing', {'hashes': hashes})['result'])
    print(f'{len(missing)} of {len(hashes)} files need uploading')
    by_hash = {f['hash']: f for f in files.values()}
    batch, size, sent = [], 0, 0
    def flush():
        global batch, size, sent
        if not batch: return
        r = call('upload', batch)
        assert r.get('success'), r
        sent += len(batch); print(f'  uploaded {sent}/{len(missing)}', flush=True)
        batch, size = [], 0
    for h in sorted(missing):
        f = by_hash[h]
        batch.append({'key': h, 'value': f['b64'], 'metadata': {'contentType': f['type']}, 'base64': True})
        size += len(f['b64'])
        if size > 20_000_000 or len(batch) >= 200: flush()
    flush()
    r = call('upsert-hashes', {'hashes': hashes})
    print('hashes registered:', r.get('success'))

if not TOKEN:
    sys.exit('CLOUDFLARE_API_TOKEN not set: files uploaded, deployment not created')
# Create the deployment: the file list plus the _headers file, as a multipart form.
import uuid
boundary = uuid.uuid4().hex
def part(name, value, filename=None):
    disp = f'form-data; name="{name}"' + (f'; filename="{filename}"' if filename else '')
    ctype = 'Content-Type: text/plain\r\n' if filename else ''
    return f'--{boundary}\r\nContent-Disposition: {disp}\r\n{ctype}\r\n'.encode() + value + b'\r\n'
body = part('manifest', json.dumps(manifest).encode()) + part('branch', BRANCH.encode())
for special in sorted(SKIP):
    full = os.path.join(DIST, special)
    if os.path.exists(full): body += part(special, open(full, 'rb').read(), special)
body += f'--{boundary}--\r\n'.encode()
req = urllib.request.Request(f'{PROJECT_API}/deployments', data=body, headers={'Authorization': f'Bearer {TOKEN}', 'Content-Type': f'multipart/form-data; boundary={boundary}'})
d = json.load(urllib.request.urlopen(req, timeout=300))['result']
print('deployment created:', d['url'], f'({d["environment"]})')
print(f'live at https://{PROJECT}.pages.dev once Cloudflare finishes, usually under a minute')
