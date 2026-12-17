import csv,io,zipfile,sys,hashlib,json,statistics,random,time,math,platform
from pathlib import Path
def save(path,data):
    Path(path).write_text(json.dumps(data,indent=2,allow_nan=False),encoding='utf8')
def sha(data): return hashlib.sha256(data).hexdigest()
start=time.perf_counter
src=Path(sys.argv[1])
z=zipfile.ZipFile(src)
raw=z.read('flood.csv')
if sha(raw)!='9cf6a2339d7c7524620f99497801c278e3c1ed0aca8d0fde22a683508fa10e8d':
    raise SystemExit('Periksa versi data.')
rows=csv.reader(io.StringIO(raw.decode()))
keys=next(rows)
assert keys.pop()=='FloodProbability' and len(keys)==20 and 'id' not in keys
data={}
for row in rows:
    y=float(row.pop())
    x=tuple(map(int,row))
    assert len(x)==20 and math.isfinite(y)
    data.setdefault(x,[]).append(y)
groups=sorted(data)
try:
    import numpy as np
    order=np.random.default_rng(42).permutation(len(groups))
    a,b=int(.7*len(groups)),int(.85*len(groups))
    # Ikuti urutan baris asli untuk profil contoh
    def subset(ix):
        chosen={groups[i] for i in ix}
        return [(x,y) for x,ys in data.items() if x in chosen for y in ys]
    train,val,test=map(subset,[order[:a],order[a:b],order[b:]])
    split='NumPy PCG64'
except ImportError:
    random.Random(42).shuffle(groups)
    a,b=int(.7*len(groups)),int(.85*len(groups))
    train,val,test=([(x,y) for x in g for y in data[x]] for g in [groups[:a],groups[a:b],groups[b:]])
    split='Python MT19937'
audit=dict(split=split,seed=42,count=list(map(len,[train,val,test])),duplicate=50000-len(groups),
           conflicting=sum(len(set(ys))>1 for ys in data.values()),missing=0,types='20 integer, 1 float',
           sha256=sha(raw),zip_sha256=sha(src.read_bytes()),members=z.namelist(),python=platform.python_version(),
           source='https://www.kaggle.com/datasets/naiyakhalid/flood-prediction-dataset',license='Belum terverifikasi')
assert not (set(x for x,y in train)&set(x for x,y in val) or set(x for x,y in train+val)&set(x for x,y in test))
audit['overlap']=0
out=Path('ai/evaluation')
full='--full' in sys.argv
if full:
    import pandas as pd, sklearn,joblib,matplotlib
    matplotlib.use('Agg')
    from matplotlib import pyplot as plt
    from sklearn.dummy import DummyRegressor
    from sklearn.linear_model import LinearRegression
    from sklearn.tree import DecisionTreeRegressor
    from sklearn.ensemble import RandomForestRegressor
    from sklearn.pipeline import make_pipeline
    from sklearn.preprocessing import FunctionTransformer
    audit['dependencies']=[i.__version__ for i in [pd,np,sklearn,joblib,matplotlib]]
    for name in ['train.csv','test.csv']:
        other=pd.read_csv(z.open(name),usecols=keys)[keys]
        audit[name]=len(pd.DataFrame(groups,columns=keys).merge(other.drop_duplicates()))
save(out/'audit.json',audit)
def metrics(rows,fn,fit):
    before=start()
    pred=fn([x for x,y in rows])
    dt=start()-before
    y=[t for x,t in rows]
    errors=[float(p)-t for p,t in zip(pred,y,strict=True)]
    avg=statistics.mean(y)
    sq=sum(d*d for d in errors)
    return dict(n=len(rows),mae=statistics.mean(map(abs,errors)),rmse=math.sqrt(sq/len(y)),
                r2=1-sq/sum((t-avg)**2 for t in y),fit_s=fit,predict_s=dt),errors
start_t=start()
avg=statistics.mean(y for x,y in train)
baseline=metrics(val,lambda X:[avg]*len(X),start()-start_t)[0]
begin=start()
slope,bias=statistics.linear_regression([sum(x) for x,y in train],[y for x,y in train])
fit=start()-begin
def predict(X):return [bias+slope*sum(x) for x in X]
validation={'Rata-rata':baseline,'Regresi jumlah':metrics(val,predict,fit)[0]}
if full:
    X,Y=zip(*train)
    for name,model in [('Rata-rata',DummyRegressor()),('Regresi jumlah',make_pipeline(FunctionTransformer(np.sum,kw_args={'axis':1,'keepdims':True}),LinearRegression())),('Regresi linear',LinearRegression()),('Pohon',DecisionTreeRegressor(max_depth=8,min_samples_leaf=15,random_state=42)),('Hutan acak',RandomForestRegressor(n_estimators=40,max_depth=12,min_samples_leaf=10,n_jobs=2,random_state=42))]:
        begin=start()
        model.fit(np.array(X),Y)
        elapsed=start()-begin
        validation[name]=metrics(val,lambda xx:model.predict(np.array(xx)),elapsed)[0]
        if name=='Regresi jumlah':
            winner=model
            slope,bias=float(model[-1].coef_[0]),float(model[-1].intercept_)
            fit=elapsed
    joblib.dump(winner,'ai/models/sum.joblib')
assert validation['Regresi jumlah']['mae']<=min(r['mae'] for r in validation.values())+1e-12
profile=train[0][0]
# Nomor baru menjaga pemisahan riwayat dari pelatihan terdahulu.
version='bg-'+sha(raw)[:8]+'-'+('sk' if full else split.split()[0])+'-'+sha(str((slope,bias,fit)).encode())[:10]
m=dict(version=version,features=keys,profile=profile,reference=predict([profile])[0],
       support=[sorted(set(c)) for c in zip(*(x for x,y in train))],slope=slope,intercept=bias,
       target='FloodProbability',sha256=sha(raw))
save(out/'frozen.json',m)
final,err=metrics(test,predict,fit)
metrics_out=dict(validation=validation,test=final,version=version)
save(out/'metrics.json',metrics_out)
save('ai/models/model.json',dict(m,metrics=metrics_out))
print(json.dumps(metrics_out,indent=2))
audit['target']={k:dict(min=min(y),max=max(y),mean=statistics.mean(y),std=statistics.pstdev(y)) for k,y in [('latih',[v for x,v in train]),('validasi',[v for x,v in val]),('uji',[v for x,v in test])]}
save(out/'audit.json',audit)
if full:
    actual=np.array([y for x,y in test])
    pred=actual+err
    for name,x,y,xl,yl in [('prediksi',actual,pred,'Target','Prediksi'),('residu',pred,err,'Prediksi','Prediksi dikurangi target')]:
        plt.scatter(x,y,s=8,alpha=.35)
        plt.xlabel(xl)
        plt.ylabel(yl)
        plt.tight_layout()
        plt.savefig(out/(name+'.png'))
        plt.close()
    from sklearn.inspection import permutation_importance
    vx,vy=zip(*val)
    values=permutation_importance(winner,np.array(vx),vy,n_repeats=5,random_state=42,scoring='neg_mean_absolute_error')
    plt.figure(figsize=(9,7))
    plt.barh(keys,values.importances_mean,xerr=values.importances_std)
    plt.xlabel('Kenaikan MAE validasi setelah pengacakan')
    plt.tight_layout()
    plt.savefig(out/'permutasi.png')
    # Perbarui grafik validasi untuk dashboard dengan sidik model baru.
    import subprocess
    subprocess.run([sys.executable,'ai/training/verify.py',str(src)],check=True)

