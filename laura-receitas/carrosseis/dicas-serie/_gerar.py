import sys,os
sys.argv=['x']
src=open('/home/user/CLIENTES/laura-receitas/carrosseis/dicas-natal/_gerar.py').read()
head=src[:src.index('S=[];N=7')]
head=head.replace("D=os.path.dirname(os.path.abspath(__file__))+'/'","D='/home/user/CLIENTES/laura-receitas/carrosseis/dicas-serie/'")
exec(head)
def foto(dia,i): return Image.open(D+f'{dia}/foto{i}.png').convert('RGB')
T={
15:dict(cover=['Café da manhã','prático pra','semana corrida'],dicas=[('1 · Overnight oats na noite anterior','Deixe aveia, iogurte e fruta no pote na véspera. De manhã é só pegar na geladeira.'),('2 · Ovos mexidos no pão integral','Ovo mexido com tomate em cima do pão integral fica pronto em poucos minutos.'),('3 · Frutas já cortadas','Deixe mamão, banana, morango e kiwi prontos na geladeira. Fica fácil montar o prato.'),('4 · Panqueca de banana pro fim de semana','Faça uma leva grande e guarde. Dá pra esquentar rapidinho nos dias corridos.')],
 rec=('Panqueca de banana','com aveia','banana madura · aveia · ovo · canela · fermento · mel e frutas para servir','Amasse a banana, misture os ingredientes e doure em frigideira antiaderente dos dois lados.'),
 titulo='Café da manhã prático pra semana corrida ☕',tema='café da manhã prático',lista=['Overnight oats na noite anterior.','Ovos mexidos no pão integral.','Frutas já cortadas na geladeira.','Panqueca de banana pro fim de semana.'],rname='panqueca de banana com aveia'),
16:dict(cover=['Lanche da tarde','sem','complicação'],dicas=[('1 · Iogurte com fruta e granola','Monte em camadas num copo. Fica bonito e leva menos de 5 minutos.'),('2 · Wrap integral com frango','Frango desfiado, folhas e tomate no wrap integral. Dá pra levar na bolsa.'),('3 · Fruta com castanhas','Maçã, kiwi e morango com um punhado de castanhas, e um copo de água ao lado.'),('4 · Homus com palitos de legumes','Cenoura e pepino em palitos com homus caseiro. Prático e cheio de sabor.')],
 rec=('Homus caseiro','','grão de bico cozido · pasta de gergelim · limão · alho · azeite · sal · páprica','Bata tudo no processador até ficar cremoso e finalize com um fio de azeite e páprica.'),
 titulo='Lanche da tarde sem complicação 🥪',tema='lanche da tarde sem complicação',lista=['Iogurte com fruta e granola.','Wrap integral com frango.','Fruta com castanhas.','Homus com palitos de legumes.'],rname='homus caseiro'),
17:dict(cover=['Sobremesas de','Natal sem','complicação'],dicas=[('1 · Taças individuais','Creme de iogurte e frutas vermelhas em copinhos. Prepare na véspera e guarde na geladeira.'),('2 · Porções pequenas','Mini copinhos e bombons em tamanho pequeno: dá pra provar mais de um sabor.'),('3 · Salada de frutas de festa','Laranja, uva, romã e hortelã deixam a mesa colorida e fresquinha.'),('4 · Maçã assada com canela','Vai ao forno enquanto a ceia é servida e acompanha uma colher de creme de iogurte.')],
 rec=('Maçã assada','com canela','maçãs · canela · mel · iogurte natural para servir','Retire o miolo, polvilhe canela, leve ao forno até ficar macia e sirva morna com o iogurte.'),
 titulo='Sobremesas de Natal sem complicação 🎄',tema='sobremesas de Natal sem complicação',lista=['Taças individuais com creme de iogurte.','Porções pequenas pra provar mais sabores.','Salada de frutas de festa.','Maçã assada com canela.'],rname='maçã assada com canela'),
18:dict(cover=['Como montar','o prato','da ceia'],dicas=[('1 · Monte o prato com cores','Salada, proteína, arroz e legumes no mesmo prato deixam a refeição variada.'),('2 · Comece pela salada','Folhas, tomate, romã e castanhas abrem o prato com sabor e crocância.'),('3 · Legumes assados','Cenoura, batata-doce e abobrinha assados com ervas combinam com tudo.'),('4 · Molho de azeite e limão','Um molho simples realça a salada sem esconder o sabor dos ingredientes.')],
 rec=('Molho de azeite','e limão','azeite · suco de limão · mostarda · sal · pimenta','Misture tudo num potinho, mexa bem e tempere a salada na hora de servir.'),
 titulo='Como montar o prato da ceia 🎄',tema='montar o prato da ceia',lista=['Monte o prato com cores.','Comece pela salada.','Legumes assados no prato.','Molho de azeite e limão.'],rname='molho de azeite e limão'),
19:dict(cover=['Sobras da ceia:','como','aproveitar'],dicas=[('1 · Guarde em potes e etiquete','Potes de vidro com a data na tampa ajudam a organizar a geladeira.'),('2 · Frango desfiado vira sanduíche','Recheie pão integral com frango desfiado, folhas e tomate.'),('3 · Legumes viram frittata','Misture os legumes que sobraram com ovos e leve à frigideira.'),('4 · Arroz vira bolinho','Com o arroz da ceia dá pra fazer bolinhos e assar na air fryer.')],
 rec=('Bolinho de arroz','na air fryer','arroz cozido · ovo · queijo ralado · cheiro-verde · farinha de aveia · sal','Misture, modele os bolinhos e leve à air fryer até dourar.'),
 titulo='Sobras da ceia: como aproveitar ♻️',tema='sobras da ceia',lista=['Guarde em potes e etiquete.','Frango desfiado vira sanduíche.','Legumes viram frittata.','Arroz vira bolinho na air fryer.'],rname='bolinho de arroz na air fryer'),
20:dict(cover=['Marmitas da','semana','pós-festas'],dicas=[('1 · Lista antes do mercado','Anote o que vai cozinhar na semana. Você compra só o necessário.'),('2 · Pique tudo de uma vez','Legumes cortados e guardados em potes ganham tempo nos dias corridos.'),('3 · Congele porções','Porções individuais com etiqueta facilitam o dia a dia.'),('4 · Monte com variedade','Proteína, arroz, feijão e salada: marmita completa e colorida.')],
 rec=('Frango grelhado','da semana','peito de frango · alho · limão · azeite · ervas · sal','Tempere, deixe uns minutos e grelhe. Fatie e guarde nas marmitas.'),
 titulo='Marmitas da semana pós-festas 🍱',tema='marmitas da semana',lista=['Lista antes do mercado.','Pique tudo de uma vez.','Congele porções com etiqueta.','Monte com variedade.'],rname='frango grelhado da semana'),
}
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
