import hashlib,math,json,sqlite3,sys,os,threading,webbrowser,re
from contextlib import closing
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
root=Path(__file__).resolve().parents[1]
database=os.getenv('BG_DB',str(root/'riwayat.sqlite'))
def predict(m,p):
    keys=m['features']
    if not isinstance(p,dict) or set(p)!=set(keys):raise ValueError()
    for k,values in zip(keys,m['support'],strict=True):
        if type(p[k]) not in [float,int] or not math.isfinite(p[k]) or p[k] not in values:raise ValueError()
    return m['intercept']+m['slope']*sum(p[k] for k in keys)
try:
    model=json.loads((root/'ai/models/model.json').read_text(encoding='utf8'))
    score=predict(model,dict(zip(model['features'],model['profile'],strict=True)))
    if len(model['support'])!=20 or any(not values or any(not math.isfinite(v) for v in values) for values in model['support']):raise ValueError()
    if not all(math.isfinite(model[k]) for k in ['slope','intercept','reference']):raise ValueError()
    if len(set(model['features']))!=20 or not model['version'] or not abs(score-model['reference'])<1e-12:raise ValueError()
except Exception:
    model=None
def validate_state(v):
    required={'params','outputs','seed','version','ai','budget','moves','tick','mode','mi','reason','guess'}
    if not isinstance(v,dict) or not required<=v.keys():raise ValueError()
    if type(v['seed']) is not int or type(v['mi']) is not int or type(v['mode']) is not int:raise ValueError()
    if v['guess'] not in ('','0','1','2','3') or v['reason'] not in ('','0','1','2','3'):raise ValueError()
    if type(v['tick']) is not int or not 0<=v['tick']<=24:raise ValueError()
    if v['mode'] not in [-1,0,1,2,3] or v['mi'] not in range(5):raise ValueError()
    if not isinstance(v['moves'],list) or any(k not in ['p','d'] for k in v['moves']):raise ValueError()
    if v['budget']!=100-sum(40 if k=='p' else 60 for k in v['moves']) or v['budget']<0:raise ValueError()
    if len(v['params'])!=2 or len(v['outputs'])!=2:raise ValueError()
    for params,out in zip(v['params'],v['outputs']):
        for name,lo,hi in [('h',1,4),('r',0,80),('d',0,40),('g',0,100)]:
            if type(params[name]) is not int or not lo<=params[name]<=hi:raise ValueError()
        if len(out)!=4 or any(type(x) not in [float,int] or not math.isfinite(x) or x<0 for x in out):raise ValueError()
        if abs(out[0]-sum(out[1:]))>1e-6:raise ValueError()
    first,second=v['params']
    if first['r']!=second['r'] or first['h']!=second['h']:raise ValueError()
    if v['mode'] in (-1,0,1):
        if first!=dict(r=30,h=1,g=20,d=8):raise ValueError()
        if v['mode']==0 and (second['d']!=8 or second['g'] not in (20,50)):raise ValueError()
        if v['mode']==1 and (second['g']!=20 or second['d'] not in (8,14)):raise ValueError()
    a=v['ai']
    if a is not None:
        if not isinstance(a,dict) or not model or a['version']!=model['version'] or a['features']!=model['features']:raise ValueError()
        if a['feature'] not in range(20) or a['before']!=model['profile']:raise ValueError()
        if any(i!=a['feature'] and x!=y for i,(x,y) in enumerate(zip(a['before'],a['after'],strict=True))):raise ValueError()
        for key,field in [('before','a'),('after','b')]:
            expected=predict(model,dict(zip(a['features'],a[key],strict=True)))
            if not abs(expected-a[field])<=1e-12:raise ValueError()

def history(op,key,data):
    with closing(sqlite3.connect(database)) as db,db:
        db.execute('CREATE TABLE IF NOT EXISTS runs(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT,body TEXT)')
        if op=='GET':return [dict(id=i,name=n,state=json.loads(s)) for i,n,s in db.execute('SELECT * FROM runs ORDER BY id DESC')]
        if op=='DELETE' and key:row=db.execute('DELETE FROM runs WHERE id=?',(key,))
        else:
            name=data.get('name')
            if not isinstance(name,str) or not 1<=len(name.strip())<=60:raise ValueError()
            if op=='PATCH' and key:row=db.execute('UPDATE runs SET name=? WHERE id=?',(name,key))
            elif op=='POST' and not key:
                v=data['state']
                validate_state(v)
                row=db.execute('INSERT INTO runs(name,body) VALUES(?,?)',(name,json.dumps(v,allow_nan=False)))
                return dict(id=row.lastrowid)
            else:raise ValueError()
        if not row.rowcount:raise ValueError()
        return dict(ok=True)
class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        if not self.path.startswith('/api/'):
            self.send_header('Cache-Control','no-store')
        super().end_headers()

    extensions_map={**SimpleHTTPRequestHandler.extensions_map,'.mjs':'text/javascript'}
    def reply(self,obj,status=200):
        body=json.dumps(obj,allow_nan=False).encode()
        self.send_response(status)
        self.send_header('Content-Type','application/json')
        self.send_header('Cache-Control','no-store')
        self.send_header('Content-Length',str(len(body)))
        self.end_headers()
        self.wfile.write(body)
    def route(self):
        try:
            host=self.headers.get('Host','')
            if host not in ('localhost:'+str(self.server.server_port),'127.0.0.1:'+str(self.server.server_port)) or self.headers.get('Origin','http://'+host)!='http://'+host:
                return self.reply(dict(error='Akses lokal saja.'),403)
            if self.command=='GET' and not self.path.startswith('/api/'):
                if self.path.startswith(('/v4.5.1/','/v4.5.2/')):
                    self.path='/' + self.path.split('/', 2)[2]
                return super().do_GET()
            n=int(self.headers.get('Content-Length',0))
            if not 0<=n<=64000:raise ValueError()
            data=json.loads(self.rfile.read(n)) if n else {}
            if not isinstance(data,dict):raise ValueError()
            if self.command=='GET' and (self.path=='/api/evaluation' or self.path.startswith('/api/plot/')):
                folder=root/'ai/evaluation'
                manifest=json.loads((folder/'manifest.json').read_text())
                if not model or model['version']!=manifest['version'] or hashlib.sha256((root/'ai/models/model.json').read_bytes()).hexdigest()!=manifest['model_sha256']:
                    return self.reply(dict(error='Grafik berbeda versi.'),409)
                if self.path=='/api/evaluation':
                    return self.reply(dict(version=model['version'],counts=json.loads((folder/'audit.json').read_text())['counts'],importance=json.loads((folder/'permutation.json').read_text())))
                name=self.path.split('/')[-1]
                if name not in ['prediksi','residu','permutasi']:raise ValueError()
                body=(folder/(name+'.svg')).read_bytes()
                self.send_response(200)
                self.send_header('Content-Type','image/svg+xml')
                self.send_header('Content-Length',str(len(body)))
                self.send_header('Cache-Control','no-store')
                self.end_headers()
                return self.wfile.write(body)
            if self.path in ['/api/model','/api/predict']:
                if not model:return self.reply(dict(error='Model AI belum tersedia'),503)
                if self.path=='/api/model' and self.command=='GET':return self.reply(model)
                if self.path=='/api/predict' and self.command=='POST':
                    return self.reply(dict(score=predict(model,data),version=model['version']))
            match=re.fullmatch(r'/api/history(?:/([0-9]+))?',self.path)
            if match:return self.reply(history(self.command,match[1],data))
            return self.reply(dict(error='Alamat tidak ditemukan.'),404)
        except (ValueError,KeyError,TypeError,OverflowError):
            self.reply(dict(error='Periksa nama, fitur dan rentang nilai.'),400)
        except OSError:self.reply(dict(error='Berkas belum tersedia.'),503)
        except sqlite3.Error:self.reply(dict(error='Riwayat tidak tersedia.'),500)
    do_GET=do_POST=do_PATCH=do_DELETE=route
def make(port):
    return ThreadingHTTPServer(('127.0.0.1',port),partial(Handler,directory=str(root/'frontend')))
if __name__=='__main__':
    server=make(int(os.getenv('BG_PORT','8765')))
    url='http://127.0.0.1:%s/v4.5.2/'%server.server_port
    print('BanjirGuard aktif di',url,flush=True)
    if '--open' in sys.argv and not os.getenv('BG_NO_BROWSER'):threading.Timer(.5,webbrowser.open,args=[url]).start()
    if '--open' in sys.argv and os.getenv('BG_CHECK_START')=='1':
        print('Pemeriksaan awal selesai',flush=True)
        server.server_close()
    else:
        server.serve_forever()

