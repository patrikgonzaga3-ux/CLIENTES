from PIL import Image, ImageDraw, ImageFont
import os
R='/home/user/CLIENTES/laura-receitas/'
O=R+'stories/semana-14-18-dez/'
B='/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
BG=(234,244,223); GREEN=(37,92,20); RED=(214,64,48)
def f(s): return ImageFont.truetype(B,s)
def wrap(d,t,fn,w):
    out=[];cur=''
    for p in t.split():
        x=(cur+' '+p).strip()
        if d.textlength(x,font=fn)<=w: cur=x
        else: out.append(cur);cur=p
    out.append(cur);return out
def capa(slide,topo,cta,nome):
    im=Image.new('RGB',(1080,1920),BG); d=ImageDraw.Draw(im)
    y=270
    for l in wrap(d,topo,f(60),960):
        w=d.textlength(l,font=f(60)); d.text(((1080-w)/2,y),l,font=f(60),fill=GREEN); y+=76
    c=Image.open(R+'carrosseis/'+slide).convert('RGB').resize((918,1148))
    m=Image.new('L',c.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,c.size[0],c.size[1]),40,fill=255)
    im.paste(c,(81,y+25),m); y=y+25+1148+35
    fn=f(46); ls=wrap(d,cta,fn,860); h=len(ls)*58+40
    d.rounded_rectangle((90,y,990,y+h),50,fill=RED)
    yy=y+20
    for l in ls:
        w=d.textlength(l,font=fn); d.text(((1080-w)/2,yy),l,font=fn,fill='white'); yy+=58
    im.save(O+nome)
def app(n,nome):
    im=Image.open(R+f'stories/app-por-dentro/app_story_{n}.png').convert('RGB'); d=ImageDraw.Draw(im)
    d.rectangle((0,1590,1080,1700),fill=BG)
    t='400 receitas · R$ 37 · link na bio'; fn=f(48)
    w=d.textlength(t,font=fn); d.rounded_rectangle(((1080-w)/2-40,1595,(1080+w)/2+40,1690),48,fill=(240,138,30))
    d.text(((1080-w)/2,1617),t,font=fn,fill='white'); im.save(O+nome)
capa('bombons/slide1.jpg','Hoje às 18h tem vídeo novo no feed','Responde RECEITA que eu te mando mais','2026-12-18_07h00.png')
capa('pudim/slide1.jpg','Pudim de maçã já está no feed','Responde SIM que eu te mando mais receitas','2026-12-18_13h00.png')
capa('bombons/slide1.jpg','Bombom de avelã e tâmara já está no feed','Link na bio · Responde RECEITA','2026-12-18_19h00.png')
for dia,n in zip(range(14,19),[2,3,4,5,6]): app(n,f'app_2026-12-{dia}_16h00.png')
