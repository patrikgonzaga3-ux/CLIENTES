import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from _layout import *
CT='O app Receitas da Laura tem receitas fit, proteicas e mostra a porção em kcal.'
A=[('Ceia de réveillon','petiscos e doces para a virada'),
 ('Batata-doce com abacate','Rodelas assadas, cottage por cima, creme de abacate e cebolinha. Um petisco colorido para a mesa.'),
 ('Salada festiva','Frango desfiado, manga, romã, folhas e castanhas. Fresca e cheia de cor.'),
 ('Mousse de chocolate','Copinhos cremosos com framboesa, morango e hortelã para fechar a ceia.'),
 ('Rabanada assada','Dourada, com canela, mel e morango. A clássica do fim de ano.')]
B=[('Primeiro café de 2027','ideias para começar o ano'),
 ('Panqueca de aveia','Empilhadinha, com banana, mirtilo e fio de mel. Um café da manhã que pede calma.'),
 ('Tapioca recheada','Queijo derretido e ovos mexidos com salsinha, quentinha na hora.'),
 ('Iogurte com granola','Iogurte natural, granola crocante, frutas e mel. Rápido de montar.'),
 ('Torrada com abacate e ovo','Pão integral, abacate, tomate-cereja e ovo com gema mole.')]
def run(tag,data,out,cta_foto):
    os.makedirs(out,exist_ok=True)
    capa(f'fotos/{tag}/1.png',data[0][0],data[0][1]).save(f'{out}/slide1.jpg',quality=92)
    for i in range(1,5): slide(f'fotos/{tag}/{i+1}.png',data[i][0],data[i][1],i+1,6).save(f'{out}/slide{i+1}.jpg',quality=92)
    cta_slide(f'fotos/{tag}/{cta_foto}.png','Quer mais receitas assim?',CT).save(f'{out}/slide6.jpg',quality=92)
if __name__=='__main__':
    run('31a',A,'31/a',3); run('31b',B,'31/b',2)
    from PIL import Image
    for k in 'ab':
        c=Image.new('RGB',(6*270,338))
        for i in range(6): c.paste(Image.open(f'31/{k}/slide{i+1}.jpg').resize((270,338)),(i*270,0))
        c.save(f'/tmp/claude-0/s/672698567892/scratchpad/c31{k}.jpg')
