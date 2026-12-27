#!/usr/bin/env python3
"""Uploads dist/ to Cloudflare Pages by direct upload and writes the deployment manifest.

Step 1 (this script): hash every file, upload the ones Cloudflare does not have yet.
  PAGES_UPLOAD_JWT=<token from GET /accounts/{id}/pages/projects/{name}/upload-token> python3 scripts/deploy-cloudflare.py
Step 2: create the deployment with the manifest it writes (.deploy-manifest.json) through
  POST /accounts/{id}/pages/projects/{name}/deployments (multipart field "manifest", plus the
  _headers file as a part), using an API token or the Cloudflare connector.

With Wrangler and an API token the whole thing is one command instead:
  npx wrangler pages deploy dist --project-name=quailstone-landscaping
"""
import base64, json, mimetypes, os, sys, urllib.request
from blake3 import blake3

DIST = 'dist'
API = 'https://api.cloudflare.com/client/v4/pages/assets'
JWT = os.environ.get('PAGES_UPLOAD_JWT', '')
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
