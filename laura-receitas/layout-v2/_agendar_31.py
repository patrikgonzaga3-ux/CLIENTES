import subprocess,os
G='/home/user/CLIENTES/laura-receitas/layout-v2/31/'
APP="No app Receitas da Laura tem receitas fit, receitas proteicas e a porção em kcal: teamlaurarosa.com.br/receitas-que-secam"
def post(plats,files,title,cap,date,key):
    a=['curl','-s','-X','POST','https://api.upload-post.com/api/upload_photos','-F','user=ReceitasLaurarosa']
    for p in plats: a+=['-F','platform[]='+p]
    for f in files: a+=['-F','photos[]=@'+f]
    a+=['--form-string','title='+title]
    for k in ('instagram_description','tiktok_description','facebook_description'): a+=['--form-string',f'{k}={cap}']
    a+=['--form-string','tiktok_title='+title,'-F','scheduled_date='+date,'-F','timezone=America/Fortaleza','-F','async_upload=true']
    print(key,subprocess.run(a,capture_output=True,text=True).stdout[:140])
J=[('a','Ceia de réveillon: 4 ideias de petiscos e doces para a virada. Salva pra montar a sua! 🥂\n\n1. Batata-doce com cottage e creme de abacate\n2. Salada festiva de frango, manga e romã\n3. Mousse de chocolate com frutas vermelhas\n4. Rabanada assada com canela e mel','Ceia de réveillon 🥂','2026-12-31T09:00:00','#receitasfit #receitasdalaura #ceia #receitasfaceis'),
('b','Primeiro café de 2027: 4 ideias para começar o ano. Salva pra amanhã! ☕\n\n1. Panqueca de aveia com banana e mirtilo\n2. Tapioca recheada com queijo e ovos\n3. Iogurte com granola e frutas\n4. Torrada com abacate e ovo','Primeiro café de 2027 ☕','2026-12-31T12:00:00','#receitasfit #receitasdalaura #cafedamanha #receitasfaceis')]
for k,t,title,d,tags in J:
    fs=[f'{G}{k}/slide{i}.jpg' for i in range(1,7)]
    post(['instagram','tiktok'],fs,title,f"{t}\n\nComenta RECEITA que eu te mando as medidas no Direct.\n\nQuer mais ideias assim? {APP}\n\n{tags}",d,k+'-igtt')
    post(['facebook'],fs,title,f"{t}\n\nQuer mais ideias assim? {APP}\n\n{tags}",d,k+'-fb')
