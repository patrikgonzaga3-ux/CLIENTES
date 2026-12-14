import os,sys
C='/home/user/CLIENTES/laura-receitas/carrosseis/'
src=open(C+'dicas-serie/_gerar.py').read()
head=src[:src.index('def foto(dia,i)')]
head=head.replace("D='/home/user/CLIENTES/laura-receitas/carrosseis/dicas-serie/'","D='/home/user/CLIENTES/laura-receitas/carrosseis/engajamento/'")
exec(head)
from PIL import Image,ImageDraw
def ph(p): return Image.open(C+p).convert('RGB')
def capa(foto,linhas,sub,n,N,fs=96):
    im=cover(ph(foto),W,H,.5); d=ImageDraw.Draw(im); f=F(FX,fs); y=150
    for l in linhas:
        w=d.textlength(l,font=f); d.text(((W-w)/2,y),l,font=f,fill='white',stroke_width=8,stroke_fill='black'); y+=fs+16
    f=F(FB,44); w=d.textlength(sub,font=f); d.text(((W-w)/2,y+30),sub,font=f,fill='white',stroke_width=5,stroke_fill='black')
    dots(im,N,0,False); return im
def cta(foto,linhas,peq,n,N):
    im=cover(ph(foto),W,H,.5); ov=Image.new('RGBA',(W,H),(18,28,14,185)); im=Image.alpha_composite(im.convert('RGBA'),ov).convert('RGB'); d=ImageDraw.Draw(im); y=300
    for l in linhas:
        f=F(FX,84); w=d.textlength(l,font=f); d.text(((W-w)/2,y),l,font=f,fill='white'); y+=100
    y+=40
    for j,l in enumerate(peq):
        f=F(FB,40); w=d.textlength(l,font=f); d.text(((W-w)/2,y+j*56),l,font=f,fill='white')
    dots(im,N,n,False); return im
def grid(titulo,itens,n,N):
    im=Image.new('RGB',(W,H),CREAM); d=ImageDraw.Draw(im); f=F(FX,60); w=d.textlength(titulo,font=f); d.text(((W-w)/2,50),titulo,font=f,fill=GREEN)
    cw,ch=500,360; xs=[30,550]; ys=[150,540,930]
    for k,(foto,nome) in enumerate(itens):
        x=xs[k%2]; y=ys[k//2]
        p=cover(ph(foto),cw,ch,.5); m=Image.new('L',(cw,ch),0); ImageDraw.Draw(m).rounded_rectangle((0,0,cw,ch),30,fill=255); im.paste(p,(x,y),m)
        d.ellipse((x+14,y+14,x+84,y+84),fill=RED); fn=F(FX,46); t=str(k+1); d.text((x+49-d.textlength(t,font=fn)/2,y+20),t,font=fn,fill='white')
        fn=F(FB,28); w=d.textlength(nome,font=fn); d.rounded_rectangle((x+10,y+ch-62,x+w+50,y+ch-12),25,fill=GREEN); d.text((x+30,y+ch-56),nome,font=fn,fill='white')
    dots(im,N,n,True); return im
def versus(titulo,a,b,n,N):
    im=Image.new('RGB',(W,H),CREAM); d=ImageDraw.Draw(im); f=F(FX,58); w=d.textlength(titulo,font=f); d.text(((W-w)/2,40),titulo,font=f,fill=GREEN)
    for k,(foto,nome,let) in enumerate((a,b)):
        y=130+k*580; p=cover(ph(foto),1000,520,.5); m=Image.new('L',(1000,520),0); ImageDraw.Draw(m).rounded_rectangle((0,0,1000,520),36,fill=255); im.paste(p,(40,y),m)
        d.ellipse((60,y+20,160,y+120),fill=RED); fn=F(FX,70); d.text((110-d.textlength(let,font=fn)/2,y+30),let,font=fn,fill='white')
        fn=F(FX,40); w=d.textlength(nome,font=fn); d.rounded_rectangle((60,y+520-84,60+w+60,y+520-20),32,fill=GREEN); d.text((90,y+520-76),nome,font=fn,fill='white')
    dots(im,N,n,True); return im
def lista(titulo,itens,n,N):
    im=Image.new('RGB',(W,H),CREAM); d=ImageDraw.Draw(im); f=F(FX,58); y=40
    for l in wrap(d,titulo,f,980): d.text((50,y),l,font=f,fill=GREEN); y+=72
    y+=15; rh=(1250-y)//len(itens)
    for k,(foto,nome) in enumerate(itens):
        p=cover(ph(foto),rh-14,rh-14,.5); m=Image.new('L',p.size,0); ImageDraw.Draw(m).rounded_rectangle((0,0,p.size[0],p.size[1]),24,fill=255); im.paste(p,(50,y),m)
        fn=F(FX,46); d.text((50+rh+20,y+(rh-14)//2-30),f'{k+1} · {nome}',font=fn,fill=GREEN); y+=rh
    dots(im,N,n,True); return im
def salvar(nome,S):
    os.makedirs(D+nome,exist_ok=True)
    for i,s in enumerate(S): s.save(D+f'{nome}/slide{i+1}.jpg',quality=92)
N=3
salvar('19',[capa('dicas-serie/17/foto0.png',['Qual receita','você quer que','eu faça?'],'Comenta o número 👇'.replace(' 👇',''),0,N),
 grid('Toca no número da sua favorita',[('dicas-serie/17/foto1.png','Taça de creme e frutas'),('dicas-serie/17/foto2.png','Mini copinhos'),('dicas-serie/17/foto4.png','Maçã assada com canela'),('dicas-gravyx/21/foto3.png','Creme de limão'),('dicas-serie/15/foto4.png','Panqueca de banana'),('dicas-serie/17/foto3.png','Salada de frutas')],1,N),
 cta('dicas-serie/17/foto0.png',['Comenta o NÚMERO','da receita que','você quer'],['As mais pedidas entram na fila.','No app Receitas da Laura: receitas fit, proteicas','e com a porção em kcal · link na bio'],2,N)])
salvar('20',[capa('dicas-serie/15/foto0.png',['Café da manhã:','qual time','você é?'],'Comenta A ou B',0,N),
 versus('Comenta A ou B',('dicas-serie/15/foto4.png','Panqueca de banana','A'),('dicas-serie/15/foto1.png','Overnight oats','B'),1,N),
 cta('dicas-serie/15/foto0.png',['Comenta A ou B','e conta o porquê'],['No app Receitas da Laura tem receitas fit,','proteicas e com a porção em kcal · link na bio'],2,N)])
salvar('21',[capa('dicas-serie/16/foto0.png',['5 ideias de','lanche','proteico'],'Salva pra não esquecer →',0,N),
 lista('5 ideias de lanche proteico',[('dicas-serie/16/foto2.png','Wrap de frango'),('dicas-gravyx/22/foto2.png','Omelete de espinafre'),('dicas-gravyx/23/foto3.png','Atum com feijão branco'),('dicas-serie/16/foto1.png','Iogurte com granola'),('dicas-serie/16/foto4.png','Homus com palitos')],1,N),
 cta('dicas-serie/16/foto0.png',['Salva e manda','pra quem','precisa'],['No app Receitas da Laura: receitas proteicas e fit,','com a porção em kcal · link na bio'],2,N)])
salvar('22',[capa('dicas-gravyx/23/foto0.png',['Qual receita','salgada você','quer ver?'],'Comenta o número',0,N),
 grid('Toca no número da sua favorita',[('dicas-gravyx/22/foto2.png','Omelete de espinafre'),('dicas-gravyx/23/foto2.png','Salada de frango'),('dicas-gravyx/23/foto3.png','Atum com feijão'),('dicas-gravyx/23/foto1.png','Grão de bico'),('dicas-gravyx/22/foto1.png','Frango e legumes'),('dicas-gravyx/22/foto3.png','Salmão na assadeira')],1,N),
 cta('dicas-gravyx/23/foto0.png',['Comenta o NÚMERO','da receita que','você quer'],['As mais pedidas entram na fila.','No app Receitas da Laura: receitas fit, proteicas','e com a porção em kcal · link na bio'],2,N)])
salvar('23',[capa('dicas-serie/18/foto0.png',['Marca quem','vai cozinhar','com você'],'na ceia de Natal',0,N),
 cta('dicas-serie/18/foto1.png',['Marca nos','comentários','quem faria a','receita com você'],['Salva pra montar o cardápio juntas(os).'],1,N),
 cta('dicas-serie/18/foto0.png',['Mais ideias no','app Receitas','da Laura'],['400 receitas · fit · proteicas','porção em kcal · link na bio'],2,N)])
salvar('24',[capa('dicas-gravyx/24/foto0.png',['Ceia fit:','qual prato','entra na sua?'],'Comenta A ou B',0,N),
 versus('Comenta A ou B',('dicas-gravyx/24/foto2.png','Purê de couve-flor','A'),('dicas-gravyx/24/foto3.png','Salada colorida','B'),1,N),
 cta('dicas-gravyx/24/foto0.png',['Comenta A ou B','e conta o porquê'],['No app Receitas da Laura tem receitas fit,','proteicas e com a porção em kcal · link na bio'],2,N)])
APP=['No app Receitas da Laura tem receitas fit,','proteicas e com a porção em kcal · link na bio']
salvar('25',[capa('dicas-gravyx/25/foto0.png',['5 ideias de','café da manhã','leve'],'Salva pra não esquecer →',0,N),
 lista('5 ideias de café da manhã leve',[('dicas-gravyx/25/foto1.png','Iogurte com granola'),('dicas-gravyx/25/foto2.png','Panqueca de banana'),('dicas-gravyx/25/foto3.png','Ovos mexidos'),('dicas-gravyx/25/foto4.png','Travessa de frutas'),('dicas-gravyx/26/foto3.png','Iogurte com chia')],1,N),
 cta('dicas-gravyx/25/foto0.png',['Salva e manda','pra quem','precisa'],APP,2,N)])
salvar('26',[capa('dicas-gravyx/26/foto0.png',['Proteica de','verdade:','qual time?'],'Comenta A ou B',0,N),
 versus('Comenta A ou B',('dicas-gravyx/26/foto1.png','Omelete de espinafre','A'),('dicas-gravyx/26/foto2.png','Wrap de frango','B'),1,N),
 cta('dicas-gravyx/26/foto0.png',['Comenta A ou B','e conta o porquê'],['No app Receitas da Laura: receitas proteicas e fit,','com a porção em kcal · link na bio'],2,N)])
salvar('27',[capa('dicas-gravyx/27/foto0.png',['Qual marmita','você quer que','eu faça?'],'Comenta o número',0,N),
 grid('Toca no número da sua favorita',[('dicas-gravyx/27/foto1.png','Frango com legumes'),('dicas-gravyx/27/foto2.png','Arroz, feijão e couve'),('dicas-gravyx/27/foto3.png','Salada no pote'),('dicas-gravyx/27/foto4.png','Muffin de ovos'),('dicas-gravyx/28/foto3.png','Homus com palitos'),('dicas-gravyx/26/foto4.png','Grão de bico assado')],1,N),
 cta('dicas-gravyx/27/foto0.png',['Comenta o NÚMERO','da receita que','você quer'],['As mais pedidas entram na fila.']+APP,2,N)])
salvar('28',[capa('dicas-gravyx/28/foto0.png',['Marca quem','vai com você','pra praia'],'no verão',0,N),
 cta('dicas-gravyx/28/foto1.png',['Marca nos','comentários','quem levaria','o lanche'],['Salva pra montar a cesta de praia.'],1,N),
 cta('dicas-gravyx/28/foto0.png',['Mais ideias no','app Receitas','da Laura'],['400 receitas · fit · proteicas','porção em kcal · link na bio'],2,N)])
salvar('29',[capa('dicas-gravyx/29/foto0.png',['Réveillon fit:','qual petisco','você leva?'],'Comenta A ou B',0,N),
 versus('Comenta A ou B',('dicas-gravyx/29/foto2.png','Espetinho caprese','A'),('dicas-gravyx/29/foto3.png','Ovinhos recheados','B'),1,N),
 cta('dicas-gravyx/29/foto0.png',['Comenta A ou B','e conta o porquê'],APP,2,N)])
salvar('30',[capa('dicas-gravyx/30/foto0.png',['Qual receita','você quer ver','em 2027?'],'Comenta o número',0,N),
 grid('Toca no número da sua favorita',[('dicas-gravyx/30/foto1.png','Banana assada'),('dicas-gravyx/30/foto3.png','Pudim de chia'),('dicas-gravyx/30/foto4.png','Sorvete de banana'),('dicas-gravyx/29/foto4.png','Pepino com cottage'),('dicas-gravyx/28/foto4.png','Picolé de frutas'),('dicas-gravyx/26/foto3.png','Iogurte com chia')],1,N),
 cta('dicas-gravyx/30/foto0.png',['Comenta o NÚMERO','da receita que','você quer'],['As mais pedidas entram na fila.']+APP,2,N)])
