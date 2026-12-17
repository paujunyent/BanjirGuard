"""Ringkasan deskriptif untuk satu ekspor kuis BanjirGuard."""
from pathlib import Path
from statistics import mean
import sys,json

def calculate(data):
    if not isinstance(data,dict) or data.get('version')!=1: raise ValueError()
    topics,pairs=data['topics'],data['pairs']
    if not isinstance(topics,list) or len(topics)!=10 or not all(isinstance(x,str) for x in topics) or not isinstance(pairs,list) or not pairs: raise ValueError()
    changes=[]
    for pair in pairs:
        for phase in ['pre','post']:
            items=pair[phase]['correct']
            if len(items)!=10 or not all(type(x) is bool for x in items) or sum(items)!=pair[phase]['score']: raise ValueError()
        changes.append(pair['post']['score']-pair['pre']['score'])
    report=dict(pasangan=len(pairs),rerata_perubahan=round(mean(changes),3),
        meningkat=sum(x>0 for x in changes),tetap=changes.count(0),menurun=sum(x<0 for x in changes))
    report['topik_persen_benar']=[dict(topik=name,awal=round(100*mean(p['pre']['correct'][i] for p in pairs),2),
        akhir=round(100*mean(p['post']['correct'][i] for p in pairs),2)) for i,name in enumerate(topics)]
    return report

if __name__=='__main__':
    try: print(json.dumps(calculate(json.loads(Path(sys.argv[1]).read_text(encoding='utf8'))),indent=2,ensure_ascii=False))
    except (ValueError,KeyError,TypeError,IndexError,OSError):
        sys.exit('Gunakan satu ekspor hasil-belajar.json berisi pasangan lengkap dan valid.')
