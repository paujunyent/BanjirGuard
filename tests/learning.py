"""Contoh sintetis khusus uji, tidak mewakili peserta."""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from analisis import calculate
def result(n):return dict(correct=[i<n for i in range(10)],score=n)
d=dict(version=1,topics=list('abcdefghij'),pairs=[dict(pre=result(5),post=result(8)),dict(pre=result(6),post=result(5))])
r=calculate(d)
assert r['rerata_perubahan']==1 and r['meningkat']==r['menurun']==1
assert r['topik_persen_benar'][7]['akhir']==50
d['pairs'][0]['post']['score']=10
try: calculate(d)
except ValueError: pass
else: raise AssertionError()
print('Uji rekap lulus')
