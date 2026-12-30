from PIL import Image,ImageDraw,ImageFont,ImageFilter
FX='/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf'
GREEN=(150,214,70); DG=(34,64,30); CREAM=(250,244,232)
def F(s): return ImageFont.truetype(FX,s)
def label(im,txt,y,size=54):
    d=ImageDraw.Draw(im); f=F(size); w=d.textlength(txt,font=f)
    x0=(1080-w)/2-44; x1=(1080+w)/2+44
    d.rounded_rectangle((x0,y,x1,y+size+56),30,fill=CREAM); d.text(((1080-w)/2,y+22),txt,font=f,fill=DG)
def big(im,lines,y,size=118):
    # lines: list of list of (text,color)
    sh=Image.new('RGBA',im.size,(0,0,0,0)); sd=ImageDraw.Draw(sh); f=F(size); d=ImageDraw.Draw(im)
    for row in lines:
        w=sum(d.textlength(t,font=f) for t,_ in row); x=(1080-w)/2
        for t,c in row:
            sd.text((x+4,y+6),t,font=f,fill=(0,0,0,200)); x+=d.textlength(t,font=f)
        y+=size+10
    sh=sh.filter(ImageFilter.GaussianBlur(7)); im.paste(sh,(0,0),sh); d=ImageDraw.Draw(im)
    y-= (size+10)*len(lines)
    for row in lines:
        w=sum(d.textlength(t,font=f) for t,_ in row); x=(1080-w)/2
        for t,c in row:
            d.text((x,y),t,font=f,fill=c,stroke_width=3,stroke_fill=(0,0,0)); x+=d.textlength(t,font=f)
        y+=size+10
def dark(im,y0,a=150):
    g=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(g)
    for i in range(im.size[1]-y0):
        d.line((0,y0+i,1080,y0+i),fill=(0,0,0,int(a*i/(im.size[1]-y0))))
    return Image.alpha_composite(im.convert('RGBA'),g).convert('RGB')
W=(255,255,255)
# v3
im=Image.open('f3.png').convert('RGB').resize((1080,1920)); im=dark(im,1000)
label(im,'COM IOGURTE GREGO',1015,56)
big(im,[[('PÃOZINHO',W)],[('DE ',W),('BATATA-DOCE',GREEN)]],1180,104)
im.save('capa_pao_batata_doce.jpg',quality=93)
# v4
im=Image.open('f4.png').convert('RGB').resize((1080,1920)); im=dark(im,1050,170)
label(im,'EM 20 MINUTOS',1180,56)
big(im,[[('BOWL DE ',W),('SALMÃO',GREEN)]],1370,110)
big(im,[[('COM MEL E GERGELIM',W)]],1500,70)
im.save('capa_salmon_bowl.jpg',quality=93)
a=Image.open('capa_pao_batata_doce.jpg').resize((405,720)); b=Image.open('capa_salmon_bowl.jpg').resize((405,720))
c=Image.new('RGB',(810,720)); c.paste(a,(0,0)); c.paste(b,(405,0)); c.save('prev.jpg')
