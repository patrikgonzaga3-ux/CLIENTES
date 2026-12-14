import sys,os
sys.argv=['x']
src=open('/home/user/CLIENTES/laura-receitas/carrosseis/dicas-natal/_gerar.py').read()
head=src[:src.index('S=[];N=7')]
head=head.replace("D=os.path.dirname(os.path.abspath(__file__))+'/'","D='/home/user/CLIENTES/laura-receitas/carrosseis/dicas-gravyx/'")
exec(head)
def foto(dia,i): return Image.open(D+f'{dia}/foto{i}.png').convert('RGB')
T={21:dict(cover=['Mesa de Ano Novo','sem','complicação'],dicas=[('1 · Salada de lentilha','Lentilha com tomate, cebola roxa, salsinha e queijo branco. Prepare na véspera.'),('2 · Travessa de frutas','Uva, romã, laranja e abacaxi deixam a mesa colorida e fresquinha.'),('3 · Sobremesa em copinhos','Creme de limão em porções pequenas, gelado, pronto pra servir na hora.'),('4 · Água com limão e hortelã','Deixe uma jarra na mesa pra acompanhar o brinde e a conversa.')],
 rec=('Creme de limão','em copinhos','creme de leite · iogurte natural · suco e raspas de limão · mel · biscoito triturado para a base','Bata o creme com o iogurte e o limão, distribua nos copinhos sobre a base e leve à geladeira.'),
 titulo='Mesa de Ano Novo sem complicação 🥂',tema='mesa de Ano Novo',lista=['Salada de lentilha.','Travessa de frutas.','Sobremesa em copinhos.','Água com limão e hortelã.'],rname='creme de limão em copinhos'),
24:dict(cover=['Ceia de Natal fit','trocas simples','que funcionam'],dicas=[('1 · Maionese de iogurte','Troque parte da maionese por iogurte natural na salada de batata: fica cremosa e mais leve.'),('2 · Purê de couve-flor','Couve-flor amassada com azeite e ervas é um acompanhamento fit e cheio de sabor.'),('3 · Salada colorida','Folhas, romã, tangerina e nozes deixam a ceia bonita e fresquinha.'),('4 · Mousse de frutas','Sobremesa em copinhos com frutas vermelhas: leve e linda na mesa.')],
 rec=('Purê de','couve-flor','couve-flor · azeite · alho · sal · pimenta · salsinha','Cozinhe a couve-flor no vapor, amasse ainda quente com azeite e alho e finalize com salsinha.'),
 titulo='Ceia de Natal fit: trocas simples 🎄',tema='ceia de Natal fit',lista=['Maionese de iogurte.','Purê de couve-flor.','Salada colorida.','Mousse de frutas.'],rname='purê de couve-flor'),
22:dict(cover=['Jantares rápidos','pra dia de','semana'],dicas=[('1 · Tudo numa frigideira','Frango e legumes na mesma panela: menos louça e jantar pronto rápido.'),('2 · Omelete recheado','Ovos com espinafre e queijo ficam prontos em poucos minutos.'),('3 · Assadeira única','Peixe e legumes na mesma assadeira vão ao forno enquanto você descansa.'),('4 · Sopa de legumes','Faça uma panela grande e guarde porções pra outros dias.')],
 rec=('Omelete de espinafre','e queijo','ovos · espinafre · queijo branco · sal · pimenta · fio de azeite','Bata os ovos, junte o espinafre e o queijo e doure em frigideira antiaderente dos dois lados.'),
 titulo='Jantares rápidos pra dia de semana 🍽️',tema='jantares rápidos de dia de semana',lista=['Tudo numa frigideira.','Omelete recheado.','Assadeira única.','Sopa de legumes.'],rname='omelete de espinafre e queijo'),
23:dict(cover=['Saladas que','viram','refeição'],dicas=[('1 · Base de grão de bico','Grão de bico com pepino, cebola roxa e salsinha: simples e cheio de sabor.'),('2 · Frango desfiado','Folhas, milho e tomatinho com frango desfiado do dia anterior.'),('3 · Atum com feijão branco','Lata de atum, feijão branco e cebola roxa: pronto em minutos.'),('4 · Quinoa com legumes assados','Sobras de legumes assados viram uma salada bonita com quinoa e abacate.')],
 rec=('Salada de','grão de bico','grão de bico cozido · pepino · cebola roxa · salsinha · limão · azeite · sal','Misture tudo numa tigela e deixe uns minutos para pegar sabor antes de servir.'),
 titulo='Saladas que viram refeição 🥗',tema='saladas que viram refeição',lista=['Base de grão de bico.','Frango desfiado.','Atum com feijão branco.','Quinoa com legumes assados.'],rname='salada de grão de bico')}
def build(dia,t):
    S=[]; N=7
    im=cover(foto(dia,0),W,H,.5); d=ImageDraw.Draw(im); f=F(FX,96); y=170
    for l in t['cover']:
        w=d.textlength(l,font=f); d.text(((W-w)/2,y),l,font=f,fill='white',stroke_width=8,stroke_fill='black'); y+=112
    f=F(FB,44); s='Guia prático da Laura →'; w=d.textlength(s,font=f); d.text(((W-w)/2,y+30),s,font=f,fill='white',stroke_width=5,stroke_fill='black')
    dots(im,N,0,False); S.append(im)
    for k,(tag,txt) in enumerate(t['dicas']):
        im=Image.new('RGB',(W,H),CREAM); im.paste(cover(foto(dia,k+1),W,760,.5),(0,0)); d=ImageDraw.Draw(im)
        pill(d,0,730,tag,F(FX,44),px=40,py=20); y=900
        for l in wrap(d,txt,F(FB,46),960): d.text((60,y),l,font=F(FB,46),fill=GREEN); y+=64
        dots(im,N,k+1); S.append(im)
    a,b,ing,prep=t['rec']
    im=Image.new('RGB',(W,H),CREAM); d=ImageDraw.Draw(im)
    pill(d,60,70,'RECEITA RÁPIDA',F(FB,30)); d.text((60,140),a,font=F(FX,80),fill=GREEN)
    if b: d.text((60,235),b,font=F(FX,80),fill=GREEN)
    d.text((60,380),'Você vai precisar',font=F(FX,50),fill=RED); y=460
    for l in wrap(d,ing,F(FB,46),960): d.text((60,y),l,font=F(FB,46),fill=GREEN); y+=64
    y+=30
    for l in wrap(d,prep,F(FB,42),960): d.text((60,y),l,font=F(FB,42),fill=GREEN); y+=60
    y+=30; d.text((60,y),'Medidas exatas eu mando no Direct',font=F(FB,36),fill=RED)
    dots(im,N,5); S.append(im)
    im=cover(foto(dia,0),W,H,.5); ov=Image.new('RGBA',(W,H),(18,28,14,170)); im=Image.alpha_composite(im.convert('RGBA'),ov).convert('RGB'); d=ImageDraw.Draw(im)
    y=340
    for l in ['Quer mais ideias','assim todo dia?']:
        w=d.textlength(l,font=F(FX,84)); d.text(((W-w)/2,y),l,font=F(FX,84),fill='white'); y+=100
    s='Comenta RECEITA'; f=F(FX,64); w=d.textlength(s,font=f); d.rounded_rectangle(((W-w)/2-50,y+50,(W+w)/2+50,y+160),55,fill=RED); d.text(((W-w)/2,y+68),s,font=f,fill='white')
    for j,l in enumerate(['E conheça o app Receitas da Laura:','mais de 400 receitas · link na bio']):
        f=F(FB,40); w=d.textlength(l,font=f); d.text(((W-w)/2,y+215+j*56),l,font=f,fill='white')
    dots(im,N,6,False); S.append(im)
    for i,s_ in enumerate(S): s_.save(D+f'{dia}/slide{i+1}.jpg',quality=92)
for dia,t in T.items(): build(dia,t)
import json; json.dump({str(k):{kk:vv for kk,vv in v.items() if kk in('titulo','tema','lista','rname')} for k,v in T.items()},open(D+'legendas.json','w'),ensure_ascii=False)
