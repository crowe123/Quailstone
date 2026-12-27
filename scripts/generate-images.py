import json,urllib.request,time,os,re,sys,concurrent.futures as cf
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'assets'))
from shots import S,STYLE
H={"Authorization":"Bearer placeholder","Content-Type":"application/json"}
OUT=os.environ.get('IMAGE_OUT',os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','.image-cache'))
os.makedirs(OUT,exist_ok=True)
def call(method,url,body=None):
    r=urllib.request.Request(url,data=json.dumps(body).encode() if body else None,headers=H,method=method)
    return json.load(urllib.request.urlopen(r,timeout=120))
def slug(s): return re.sub(r'-+','-',re.sub(r'[^a-z0-9]+','-',s.lower())).strip('-')
jobs=[]
for page,shots in S.items():
    for n,(role,scene) in enumerate(shots):
        jobs.append((page,n,role,scene))
def run(job):
    page,n,role,scene=job
    key=f"{page.replace('/','__')}__{n:02d}__{role}"
    png=os.path.join(OUT,key+'.png')
    if os.path.exists(png) and os.path.getsize(png)>100000: return key,'cached'
    for attempt in range(3):
        try:
            r=call("POST","https://api.kie.ai/api/v1/jobs/createTask",{"model":"gpt-image-2-text-to-image","input":{"prompt":scene+'.'+STYLE,"aspect_ratio":"3:2","resolution":"1K"}})
            tid=r["data"]["taskId"]
            for i in range(80):
                time.sleep(6)
                d=call("GET",f"https://api.kie.ai/api/v1/jobs/recordInfo?taskId={tid}")["data"]
                if d.get("state")=="success":
                    url=json.loads(d["resultJson"])["resultUrls"][0]
                    urllib.request.urlretrieve(url,png); return key,'ok'
                if d.get("state")=="fail": raise RuntimeError(str(d.get("failMsg")))
            raise RuntimeError('timeout')
        except Exception as e:
            err=str(e); time.sleep(8)
    return key,'FAILED '+err
with cf.ThreadPoolExecutor(6) as ex:
    for key,st in ex.map(run,jobs):
        print(key,st,flush=True)
print('DONE',len(jobs))
