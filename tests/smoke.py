import threading,sys,os,json,tempfile
from urllib.request import Request,urlopen
from urllib.error import HTTPError
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
with tempfile.TemporaryDirectory() as folder:
    os.environ['BG_DB']=folder+'/uji.sqlite'
    from backend import server
    srv=server.make(0)
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    def send(path,body=None,method=None,code=200):
        try:
            r=urlopen(Request('http://127.0.0.1:%d/'%srv.server_port+path,None if body is None else json.dumps(body).encode(),method=method),timeout=4)
        except HTTPError as e:r=e
        assert r.status==code,(r.status,code)
        return json.load(r) if path.startswith('api/') else r.read()
    assert b'BanjirGuard' in send('')
    m=send('api/model')
    p=dict(zip(m['features'],m['profile']))
    assert abs(send('api/predict',p)['score']-m['reference'])<1e-12
    for bad in [{},dict(p,id=2),dict(p,DrainageSystems=999),dict(p,DrainageSystems=float('nan'))]:
        send('api/predict',bad,code=400)
    path='api/history'
    state=dict(params=[dict(h=1,r=30,g=20,d=8)]*2,outputs=[[30,4,8,18]]*2,seed=7,version='air-1',modelVersion='lama',ai=None,budget=100,moves=[],mode=2,mi=0,tick=24,reason='',guess='')
    send(path,dict(name='Rusak',state=dict(state,tick=999)),code=400)
    send(path,dict(name='Rusak',state=dict(state,budget=-1)),code=400)
    assert send('api/evaluation')['version']==m['version']
    for name in ['prediksi','residu','permutasi']:
        assert b'<svg' in urlopen('http://127.0.0.1:%d/api/plot/'%srv.server_port+name).read()
    i=send(path,dict(name='A',state=state))['id']
    row=path+'/'+str(i)
    send(row,dict(name='B'),'PATCH')
    assert send(path)==[dict(name='B',id=i,state=state)]
    send(row,method='DELETE')
    assert not send(path)
    server.model=None
    send('api/model',code=503)
    assert send('water.mjs')
    srv.shutdown()
    srv.server_close()
print('Uji API dan riwayat lulus.')

