"""Verifikasi ekspor portabel berdasarkan log Linux. Tidak menguji ulang data uji."""
import pandas as pd,numpy as np,zipfile,hashlib,sys,json,html
from pathlib import Path
out=Path("ai/evaluation")
def save(p,v):p.write_text(json.dumps(v,indent=2),encoding="utf8")
src=Path(sys.argv[1])
sha=hashlib.sha256(src.read_bytes()).hexdigest()
assert sha=="3f0363cb851039b89b0b4606a6372128575c1cff693198c98947d4dcb6d4ab6e"
z=zipfile.ZipFile(src)
df=pd.read_csv(z.open("flood.csv"))
y=df.pop("FloodProbability").to_numpy()
assert df.shape==(50000,20) and not df.duplicated().any() and not df.isna().any().any()
g=df.groupby(list(df)).ngroup().to_numpy()
order=np.random.default_rng(42).permutation(50000)
a,b,c=[np.flatnonzero(np.isin(g,i)) for i in np.split(order,[35000,42500])]
assert not set(a)&set(b) and not set(a)&set(c) and not set(b)&set(c)
x=df.to_numpy()
m=json.loads(Path('ai/models/model.json').read_text())
assert m['features']==list(df) and m['profile']==x[a[0]].tolist() and m['support']==[np.unique(v).tolist() for v in x[a].T]
assert m['sha256']==hashlib.sha256(z.read("flood.csv")).hexdigest()
s=x[a].sum(1)
fit=np.linalg.lstsq(np.column_stack((s,np.ones(len(s)))),y[a],rcond=None)[0]
assert np.allclose(fit,[m['slope'],m['intercept']],atol=1e-12,rtol=0)
def pred(X):return X.sum(1)*m['slope']+m['intercept']
v=x[b]
actual=y[b]
p=pred(v)
err=p-actual
assert abs(np.abs(err).mean()-m['metrics']['validation']['Regresi jumlah']['mae'])<1e-14
assert abs(pred(x[a[:1]])[0]-m['reference'])<1e-12
audit=dict(source="https://www.kaggle.com/datasets/naiyakhalid/flood-prediction-dataset",file="flood.csv",zip_sha256=sha,sha256=m["sha256"],members=z.namelist(),license="Belum terverifikasi",counts=list(map(len,[a,b,c])),seed=42,split="PCG64",group_overlap=0,duplicate=0,conflicting=0,missing=0,types="20 integer, 1 float",profile_overlap={},train_target=pd.Series(y[a]).describe().to_dict(),validation_target=pd.Series(actual).describe().to_dict(),windows=[np.__version__,pd.__version__],linux=["Python 3.12.16","pandas 2.2.3","numpy 2.3.5","scikit-learn 1.8.0","joblib 1.5.3","matplotlib 3.10.8"])
for name in ('train.csv','test.csv'):
 other=pd.read_csv(z.open(name),usecols=list(df))
 audit['profile_overlap'][name]=len(df.merge(other.drop_duplicates()))
auditfile=out/'audit.json'
if auditfile.exists():
 old=json.loads(auditfile.read_text(encoding='utf8'))
 if old.get('sha256')==m['sha256'] and 'target' in old:audit['target']=old['target']
save(auditfile,audit)
rng=np.random.default_rng(42)
values={}
for j,k in enumerate(df):
 scores=[]
 for rep in range(5):
  w=v.copy();rng.shuffle(w[:,j])
  scores.append(float(np.abs(pred(w)-actual).mean()-np.abs(err).mean()))
 values[k]=float(np.mean(scores))
save(out/'permutation.json',values)
def chart(title,body,h=430):
 return f'<svg xmlns="http://www.w3.org/2000/svg" width="840" height="{h}" viewBox="0 0 840 {h}"><rect width="100%" height="100%" fill="#f5f9fa"/><g font-family="Arial" font-size="15" fill="#183a50"><text x="32" y="38" font-size="22" font-weight="bold">{title}</text>{body}</g></svg>'
for label,yy,title in [('prediksi',p,'Prediksi'),('residu',err,'Prediksi − target')]:
 body=''
 for i in range(6):
  val=yy.min()+i*(yy.max()-yy.min())/5
  body+=f'<path d="M120 {350-i*55}h665" stroke="#ccdfea"/><text x="15" y="{355-i*55}">{val:.3g}</text><text x="{102+i*133}" y="375">{actual.min()+(actual.max()-actual.min())*i/5:.3f}</text>'
 for xx,zz in sorted(set(zip(actual,yy))):
  body+=f'<circle cx="{120+665*(xx-actual.min())/np.ptp(actual):.2f}" cy="{350-275*(zz-yy.min())/(np.ptp(yy) or 1):.2f}" r="3" fill="#007d82"/>'
 (out/(label+'.svg')).write_text(chart(title+' • 7.500 profil validasi',body+'<text x="240" y="410">Target tabel • titik yang sama bertumpuk</text>'),encoding="utf8")
body=''
for i,(key,val) in enumerate(sorted(values.items(),key=lambda t:-t[1])):
 body+=f'<text x="18" y="{80+26*i}">{key}</text><rect x="285" y="{67+26*i}" width="{450*val/max(values.values())}" height="15" fill="#007d82"/><text x="745" y="{80+26*i}">{val:.5f}</text>'
(out/'permutasi.svg').write_text(chart("Kenaikan MAE validasi • rerata 5 pengacakan",body,620),encoding="utf8")
manifest={'version':m['version'],'model_sha256':hashlib.sha256(Path('ai/models/model.json').read_bytes()).hexdigest()}
save(out/'manifest.json',manifest)
print('Parameter, profil, batas dan validasi sesuai',fit,audit['profile_overlap'])
