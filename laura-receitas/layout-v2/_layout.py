"""Layout v2 (food porn): foto cheia, texto serifado mínimo, caixa creme, pílula CLICA AQUI."""
from PIL import Image,ImageDraw,ImageFont,ImageFilter
import os
H=os.path.dirname(os.path.abspath(__file__))
INTER='/usr/share/fonts/opentype/inter/Inter-SemiBold.otf'
def serif(size,w=600,italic=False):
    f=ImageFont.truetype(os.path.join(H,'PFI.ttf' if italic else 'PF.ttf'),size)
    try: f.set_variation_by_axes([w])
    except Exception: pass
    return f
CREAM=(252,247,238); INK=(38,30,24)
def fit(img,W,Hh,focus=0.5):
    img=img.convert('RGB'); s=max(W/img.width,Hh/img.height); img=img.resize((int(img.width*s)+1,int(img.height*s)+1),Image.LANCZOS)
    x=int((img.width-W)*focus); y=int((img.height-Hh)*0.5); return img.crop((x,y,x+W,y+Hh))
def grad(im,top=0,bottom=0,h_top=0.38,h_bot=0.34):
    W,Hh=im.size; g=Image.new('L',(1,Hh),0); px=g.load()
    for y in range(Hh):
        a=0
        if y<Hh*h_top: a=max(a,int(top*(1-y/(Hh*h_top))**1.6))
        if y>Hh*(1-h_bot): a=max(a,int(bottom*((y-Hh*(1-h_bot))/(Hh*h_bot))**1.4))
        px[0,y]=a
    m=g.resize((W,Hh)); return Image.composite(Image.new('RGB',(W,Hh),(12,8,4)),im,m)
def shadow_text(im,xy,t,f,fill=(255,255,255),sh=140,blur=9):
    l=Image.new('RGBA',im.size,(0,0,0,0)); ImageDraw.Draw(l).text((xy[0]+2,xy[1]+4),t,font=f,fill=(0,0,0,sh))
    l=l.filter(ImageFilter.GaussianBlur(blur)); im.paste(l,(0,0),l); ImageDraw.Draw(im).text(xy,t,font=f,fill=fill)
def centered(im,y,t,f,fill=(255,255,255),x0=0,x1=None):
    x1=x1 or im.width; w=ImageDraw.Draw(im).textlength(t,font=f); shadow_text(im,((x0+x1-w)/2,y),t,f,fill)
def wrap(d,t,f,maxw):
    out=[];cur=''
    for w in t.split():
        c=(cur+' '+w).strip()
        if d.textlength(c,font=f)<=maxw: cur=c
        else: out.append(cur);cur=w
    out.append(cur);return out
def cream_box(im,t,y,size=40,margin=70,align='left',x=None):
    d=ImageDraw.Draw(im); f=serif(size,500); lines=wrap(d,t,f,im.width-2*margin-70)
    lh=int(size*1.28); bw=max(d.textlength(l,font=f) for l in lines)+70; bh=lh*len(lines)+44
    x0=x if x is not None else (im.width-bw)/2
    d.rectangle((x0,y,x0+bw,y+bh),fill=CREAM)
    for i,l in enumerate(lines): d.text((x0+35,y+22+i*lh),l,font=f,fill=INK)
    return y+bh
def pill(im,t,y,size=44,icon=True):
    d=ImageDraw.Draw(im); f=ImageFont.truetype(INTER,size); w=d.textlength(t,font=f)+(80 if icon else 0)+90; x0=(im.width-w)/2
    d.rounded_rectangle((x0,y,x0+w,y+size+60),(size+60)//2,fill=CREAM)
    tx=x0+45
    if icon:
        cy=y+(size+60)/2; d.arc((tx,cy-17,tx+34,cy+17),90,270,fill=(40,120,200),width=7); d.arc((tx+22,cy-17,tx+56,cy+17),-90,90,fill=(40,120,200),width=7); d.line((tx+17,cy,tx+39,cy),fill=(40,120,200),width=7); tx+=80
    d.text((tx,y+24),t,font=f,fill=INK)
def story(foto,titulo,linhas,caixa,cta='CLICA AQUI',focus=0.5):
    im=grad(fit(Image.open(foto),1080,1920,focus),top=215,bottom=150,h_top=0.42)
    f=serif(112,500); lines=wrap(ImageDraw.Draw(im),titulo,f,900); y=170
    for l in lines: shadow_text(im,(80,y),l,f); y+=128
    y+=20; f2=serif(58,500)
    for l in linhas: shadow_text(im,(86,y),l,f2); y+=76
    cream_box(im,caixa,1500,40,margin=80)
    pill(im,cta,1730)
    return im
def capa(foto,titulo,sub=None,focus=0.5,tag='@receitasdalaurarosa'):
    im=grad(fit(Image.open(foto),1080,1350,focus),top=60,bottom=200,h_bot=0.5)
    f=serif(104,500); lines=wrap(ImageDraw.Draw(im),titulo,f,940); y=1350-60-len(lines)*118-(80 if sub else 0)
    for l in lines: shadow_text(im,(70,y),l,f); y+=118
    if sub: shadow_text(im,(74,y+6),sub,serif(44,500,True))
    shadow_text(im,(70,70),tag,ImageFont.truetype(INTER,30),sh=170)
    return im
def slide(foto,titulo,txt,n,total,focus=0.5):
    im=grad(fit(Image.open(foto),1080,1350,focus),top=0,bottom=190,h_bot=0.55)
    shadow_text(im,(70,70),f'{n:02d}/{total:02d}',ImageFont.truetype(INTER,30),sh=170)
    d=ImageDraw.Draw(im); f=serif(76,500); y=1350-70-len(wrap(d,txt,serif(38,500),900))*50-90
    sz=76
    while ImageDraw.Draw(im).textlength(titulo,font=serif(sz,500))>940: sz-=3
    shadow_text(im,(70,y),titulo,serif(sz,500)); y+=104
    f2=serif(38,500)
    for l in wrap(d,txt,f2,920): shadow_text(im,(72,y),l,f2); y+=50
    return im
def cta_slide(foto,titulo,caixa,cta='CLICA AQUI',focus=0.5):
    im=grad(fit(Image.open(foto),1080,1350,focus),top=200,bottom=150,h_top=0.4,h_bot=0.5)
    f=serif(96,500); lines=wrap(ImageDraw.Draw(im),titulo,f,940); y=90
    for l in lines: shadow_text(im,(70,y),l,f); y+=108
    yb=cream_box(im,caixa,1010,38,margin=70); pill(im,cta,1170,40)
    return im
