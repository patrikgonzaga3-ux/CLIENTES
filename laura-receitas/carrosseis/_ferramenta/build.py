import json,re,os,sys,urllib.request
from PIL import Image,ImageDraw,ImageFont
SP='/tmp/claude-0/s/672698567892/scratchpad/'
FB='/usr/share/fonts/opentype/inter/Inter-Bold.otf'; FX='/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
CREAM=(250,244,232); GREEN=(38,86,24); RED=(196,58,45); W,H=1080,1350
def F(p,s): return ImageFont.truetype(p,s)
items=json.load(open(SP+'cs/items.json')); new=json.load(open(SP+'new1.json'))
def raw(src):
    k,i=src
    if k=='g': return Image.open(SP+f'car3/g_{i}.png').convert('RGB')
    r=items[i][0] if k=='a' else new[i][0]
    fn=SP+'car3/raw_'+re.search(r'([0-9a-f]{8})-',r).group(1)+'.png'
    if not os.path.exists(fn): urllib.request.urlretrieve(r,fn)
    return Image.open(fn).convert('RGB')
def cover(im,w,h,cy=.5):
    s=max(w/im.width,h/im.height); im=im.resize((int(im.width*s)+1,int(im.height*s)+1),Image.LANCZOS)
    x=(im.width-w)//2; y=int((im.height-h)*cy); return im.crop((x,y,x+w,y+h))
def wrap(d,t,f,mw):
    out=[];cur=''
    for w in t.split():
        z=(cur+' '+w).strip()
        if d.textlength(z,font=f)<=mw: cur=z
        else: out.append(cur);cur=w
    if cur: out.append(cur)
    return out
def dots(img,n,i,light=True):
    d=ImageDraw.Draw(img); r=7;gap=32; x0=W//2-(n-1)*gap//2; y=1283
    for k in range(n):
        c=RED if k==i else ((190,190,180) if light else (230,230,230))
        d.ellipse((x0+k*gap-r,y-r,x0+k*gap+r,y+r),fill=c)
    f=F(FB,24); t='@receitasdalaurarosa'; d.text(((W-d.textlength(t,font=f))//2,1308),t,font=f,fill=GREEN if light else (255,255,255))
def grad(img,y0,alpha=215):
    ov=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(ov)
    for y in range(y0,H):
        a=int(alpha*((y-y0)/(H-y0))**.8); d.line((0,y,W,y),fill=(18,28,14,a))
    return Image.alpha_composite(img.convert('RGBA'),ov).convert('RGB')
def pill(d,x,y,t,f,fill=RED,col=(255,255,255),px=26,py=14):
    w=d.textlength(t,font=f); d.rounded_rectangle((x,y,x+w+2*px,y+f.size+2*py),radius=(f.size+2*py)//2,fill=fill)
    d.text((x+px,y+py-2),t,font=f,fill=col); return y+f.size+2*py
def make(rc,out):
    os.makedirs(out,exist_ok=True)
    n=2+len(rc['steps'])+1; slides=[]
    # cover
    im=cover(raw(rc['cover']),W,H,rc.get('cover_cy',.5)); im=grad(im,700); d=ImageDraw.Draw(im)
    pill(d,54,800,rc['tag'],F(FB,30))
    f=F(FX,86); y=870
    for l in rc['title']: d.text((54,y),l,font=f,fill=(255,255,255)); y+=98
    d.text((54,y+14),rc['sub']+'  →',font=F(FB,38),fill=(255,255,255)); dots(im,n,0,False); slides.append(im)
    # ingredients
    im=Image.new('RGB',(W,H),CREAM); d=ImageDraw.Draw(im); d.text((60,70),'Você vai precisar',font=F(FX,70),fill=GREEN); y=190
    for lab,txt in rc['ing']:
        if lab: y=pill(d,60,y,lab,F(FB,34))+18
        for l in wrap(d,txt,F(FB,48),960): d.text((60,y),l,font=F(FB,48),fill=GREEN); y+=66
        y+=34
    if rc.get('ing_note'):
        for l in wrap(d,rc['ing_note'],F(FB,34),960): d.text((60,y),l,font=F(FB,34),fill=RED); y+=48
    dots(im,n,1); slides.append(im)
    for k,(src,tag,txt,cy) in enumerate(rc['steps']):
        im=Image.new('RGB',(W,H),CREAM); im.paste(cover(raw(src),W,760,cy),(0,0)); d=ImageDraw.Draw(im)
        pill(d,0,730,f'{k+1} · {tag}',F(FX,44),px=40,py=20)
        # square left edge: overdraw rectangle
        y=900
        for l in wrap(d,txt,F(FB,50),960): d.text((60,y),l,font=F(FB,50),fill=GREEN); y+=70
        dots(im,n,2+k); slides.append(im)
    im=cover(raw(rc['cta']),W,H,rc.get('cta_cy',.3)); im=grad(im,620,235); d=ImageDraw.Draw(im)
    f=F(FX,92); y=720
    for l in ['Quer a receita','completa?']: d.text((54,y),l,font=f,fill=(255,255,255)); y+=104
    y=pill(d,54,y+16,'Comenta RECEITA que eu te mando',F(FX,46),px=40,py=24)
    for l in wrap(d,rc['cta_foot'],F(FB,36),960): d.text((54,y+30),l,font=F(FB,36),fill=(255,255,255)); y+=48
    dots(im,n,n-1,False); slides.append(im)
    for i,s in enumerate(slides): s.save(f'{out}/slide{i+1}.jpg',quality=92)
    return n
