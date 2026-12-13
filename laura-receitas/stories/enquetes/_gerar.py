from PIL import Image, ImageDraw, ImageFont
R='/home/user/CLIENTES/laura-receitas/'
O=R+'stories/enquetes/'
FB='/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
BG=(234,244,223); GREEN=(37,92,20); RED=(214,64,48); OR=(240,138,30)
def f(s): return ImageFont.truetype(FB,s)
I={'brownie':('brownie','Brownie de iogurte grego'),'cookies':('cookies','Cookies de grão de bico'),
'sorvete':('sorvete','Sorvete de banana com cacau'),'pudim':('pudim','Pudim de maçã'),
'paes':('paezinhos','Pãezinhos de cenoura'),'bombons':('bombons','Bombom de avelã e tâmara'),'natal':('natal','Taça de Natal')}
OV={'cookies':(3,160,660),'sorvete':(3,60,660)}
def foto(k,w=960,h=440):
    sl,y0,y1=OV.get(k,(1,0,945))
    im=Image.open(R+f'carrosseis/{I[k][0]}/slide{sl}.jpg').convert('RGB')
    im=im.crop((0,y0,1080,y1)); im=im.resize((w,int(im.height*w/1080)))
    y=(im.height-h)//2; return im.crop((0,y,w,y+h))
def painel(im,k,letra,y):
    d=ImageDraw.Draw(im); p=foto(k)
    m=Image.new('L',p.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,p.size[0],p.size[1]),36,fill=255)
    im.paste(p,(60,y),m)
    t=f'{I[k][1]}'; fn=f(42); w=d.textlength(t,font=fn)
    d.rounded_rectangle((80,y+p.size[1]-92,80+w+150,y+p.size[1]-20),36,fill=GREEN)
    d.ellipse((90,y+p.size[1]-88,90+64,y+p.size[1]-24),fill=OR)
    lf=f(40); lw=d.textlength(letra,font=lf); d.text((90+32-lw/2,y+p.size[1]-84),letra,font=lf,fill='white')
    d.text((172,y+p.size[1]-82),t,font=fn,fill='white')
def story(a,b,nome):
    im=Image.new('RGB',(1080,1920),BG); d=ImageDraw.Draw(im)
    for i,l in enumerate(['Se pudesse escolher','UM hoje, qual seria?']):
        w=d.textlength(l,font=f(68)); d.text(((1080-w)/2,260+i*84),l,font=f(68),fill=GREEN)
    painel(im,a,'A',440)
    t='Responde A ou B'; w=d.textlength(t,font=f(54))
    d.rounded_rectangle(((1080-w)/2-40,905,(1080+w)/2+40,995),45,fill=OR); d.text(((1080-w)/2,918),t,font=f(54),fill='white')
    painel(im,b,'B',1030)
    t='Link na bio · 400 receitas no app'; w=d.textlength(t,font=f(40))
    d.text(((1080-w)/2,1500),t,font=f(40),fill=GREEN)
    im.save(O+nome)
P=[('brownie','cookies'),('sorvete','pudim'),('paes','bombons'),('natal','brownie'),('cookies','sorvete'),('pudim','paes'),('bombons','natal')]
for d,(a,b) in zip(range(14,21),P): story(a,b,f'enquete_2026-12-{d}_10h30.png')
