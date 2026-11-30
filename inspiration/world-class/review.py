import sys,glob,os
from PIL import Image
D='/workspace/claude-kenya-ui/inspiration/world-class'
for sid in sys.argv[1:]:
    ds=sorted(glob.glob(f'{D}/{sid}-d-0[1-5]*.png')); ms=sorted(glob.glob(f'{D}/{sid}-m-0[1-5]*.png'))
    W=480; th=[Image.open(f).convert('RGB').resize((W,300)) for f in ds]
    mh=[Image.open(f).convert('RGB').resize((180,390)) for f in ms]
    cols=3; rows=(len(th)+cols-1)//cols
    sheet=Image.new('RGB',(W*cols, rows*300+390),'white')
    for i,t in enumerate(th): sheet.paste(t,((i%cols)*W,(i//cols)*300))
    for i,t in enumerate(mh): sheet.paste(t,(i*190, rows*300))
    os.makedirs(f'{D}/review',exist_ok=True); sheet.save(f'{D}/review/{sid}.jpg',quality=80)
    print(sid,len(ds),len(ms))
