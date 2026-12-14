from PIL import Image, ImageDraw, ImageFont
import os
D=os.path.dirname(os.path.abspath(__file__))+'/'
FB='/usr/share/fonts/opentype/inter/Inter-Bold.otf'; FX='/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
CREAM=(250,244,232); GREEN=(38,86,24); RED=(196,58,45); W,H=1080,1350
def F(p,s): return ImageFont.truetype(p,s)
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
def dots(im,n,i,light=True):
    d=ImageDraw.Draw(im); r=7;gap=32; x0=W//2-(n-1)*gap//2
    for k in range(n):
        c=RED if k==i else ((190,190,180) if light else (230,230,230)); d.ellipse((x0+k*gap-r,1283-r,x0+k*gap+r,1283+r),fill=c)
    f=F(FB,24); t='@receitasdalaurarosa'; d.text(((W-d.textlength(t,font=f))//2,1308),t,font=f,fill=GREEN if light else (255,255,255))
def pill(d,x,y,t,f,fill=RED,px=26,py=14):
    w=d.textlength(t,font=f); d.rounded_rectangle((x,y,x+w+2*px,y+f.size+2*py),radius=(f.size+2*py)//2,fill=fill)
    d.text((x+px,y+py-2),t,font=f,fill='white'); return y+f.size+2*py
def foto(i): return Image.open(D+f'foto{i}.png').convert('RGB')
S=[];N=7
# 1 capa estilo referência: título branco com contorno preto
im=cover(foto(0),W,H,.5); d=ImageDraw.Draw(im); f=F(FX,96); y=170
for l in ['O que beliscar','no Natal sem','se perder']:
    w=d.textlength(l,font=f); d.text(((W-w)/2,y),l,font=f,fill='white',stroke_width=8,stroke_fill='black'); y+=112
f=F(FB,44); t='Guia prático da Laura →'; w=d.textlength(t,font=f); d.text(((W-w)/2,y+30),t,font=f,fill='white',stroke_width=5,stroke_fill='black')
dots(im,N,0,False); S.append(im)
# dicas com foto
dicas=[(1,'1 · Comece pelo que tem fibra','Palitos de pepino, cenoura e aipo e tomatinho com um molho de iogurte. Vá beliscando enquanto a ceia não chega.'),
(2,'2 · Escolha seus 2 favoritos','Em vez de provar tudo, pegue o que você mais gosta e aproveite sem pressa, de prato pequeno.'),
(3,'3 · Água entre uma taça e outra','Um copo de água com limão e hortelã ao lado ajuda a manter o ritmo da festa.'),
(4,'4 · Junte uma proteína','Queijo branco, ricota ou frango desfiado no prato deixam o petisco mais completo.')]
for k,(fi,tag,txt) in enumerate(dicas):
    im=Image.new('RGB',(W,H),CREAM); im.paste(cover(foto(fi),W,760,.5),(0,0)); d=ImageDraw.Draw(im)
    pill(d,0,730,tag,F(FX,44),px=40,py=20); y=900
    for l in wrap(d,txt,F(FB,46),960): d.text((60,y),l,font=F(FB,46),fill=GREEN); y+=64
    dots(im,N,k+1); S.append(im)
# receita
im=Image.new('RGB',(W,H),CREAM); d=ImageDraw.Draw(im)
pill(d,60,70,'RECEITA RÁPIDA',F(FB,30)); d.text((60,140),'Patê de ricota',font=F(FX,80),fill=GREEN); d.text((60,235),'com ervas',font=F(FX,80),fill=GREEN)
d.text((60,380),'Você vai precisar',font=F(FX,50),fill=RED); y=460
for l in wrap(d,'ricota fresca · iogurte grego natural · fio de azeite · suco de limão · orégano · cheiro-verde · sal e pimenta',F(FB,46),960): d.text((60,y),l,font=F(FB,46),fill=GREEN); y+=64
y+=30
for l in wrap(d,'Amasse a ricota, misture o restante até ficar homogêneo e sirva com pepino, tomatinho ou torradinhas.',F(FB,42),960): d.text((60,y),l,font=F(FB,42),fill=GREEN); y+=60
y+=30; d.text((60,y),'Medidas exatas eu mando no Direct',font=F(FB,36),fill=RED)
dots(im,N,5); S.append(im)
# CTA
im=cover(foto(4),W,H,.5); ov=Image.new('RGBA',(W,H),(18,28,14,170)); im=Image.alpha_composite(im.convert('RGBA'),ov).convert('RGB'); d=ImageDraw.Draw(im)
y=340
for l in ['Quer mais ideias','assim pro Natal?']:
    w=d.textlength(l,font=F(FX,84)); d.text(((W-w)/2,y),l,font=F(FX,84),fill='white'); y+=100
t='Comenta RECEITA'; f=F(FX,64); w=d.textlength(t,font=f); d.rounded_rectangle(((W-w)/2-50,y+50,(W+w)/2+50,y+160),55,fill=RED); d.text(((W-w)/2,y+68),t,font=f,fill='white')
for j,l in enumerate(['E conheça o app Receitas da Laura:','mais de 400 receitas · link na bio']):
    f=F(FB,40); w=d.textlength(l,font=f); d.text(((W-w)/2,y+215+j*56),l,font=f,fill='white')
dots(im,N,6,False); S.append(im)
for i,s in enumerate(S): s.save(D+f'slide{i+1}.jpg',quality=92)
