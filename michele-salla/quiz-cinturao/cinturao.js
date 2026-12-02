/* Quiz da Michele Salla · "Cinturão" (02/12/2026, pedido do Patrik): versão nova do Protocolo Corpo Diva, no formato de um quiz de referência
   de outro nicho (só a ESTRUTURA: capa, perguntas curtas de um toque, uma única ramificação, oferta no fim). Textos, fotos e identidade são da Michele.
   Motor em ../quiz/motor.js (o mesmo dos outros quizzes). Produto: Protocolo Corpo Diva (CORPO DE DIVA, R$ 47, mesmo checkout e mesma oferta
   v4 já aprovada do Quiz Corpo Diva). Sem número de quilos na capa; a promessa da oferta segue a "barriga durinha e a calça de antes" (promessa 2).
   Fluxo: capa → 4 perguntas → ÚNICA RAMIFICAÇÃO (tela 5, "como a barriga fica ao longo do dia") → resultado em 3 versões (que voltam à mesma tela)
   → prova → 7 perguntas → compromisso → medo → nome → análise → oferta. Painel: slug cinturao-p2o. Tudo entre [[ ]] ainda falta e aparece em amarelo. */

const IMG = '../desafio-7em7/assets/img/'
const AD = 'img/' // antes e depois de alunas da Michele (cópias das já usadas no Quiz Corpo Diva), nesta pasta
const CHECKOUT = 'https://payfast.greenn.com.br/206594/offer/Zq5HyF' // produto CORPO DE DIVA (206594), R$ 47, igual ao Quiz Corpo Diva

const PROMESSAS = {
  2: {
    nome: 'Cinturão · barriga e roupa de antes',
    etiqueta: 'Quiz gratuito',
    // Ladeira M03-02/03: a 1ª frase é premissa (sem promessa, sem imperativo, sem pergunta). Coerência com a oferta (M02-13): a oferta fala da barriga durinha e da calça de antes.
    titulo: 'Quem passou dos 35 e vê a barriga voltar, mesmo se cuidando, <mark>costuma ter algo em comum</mark>',
    sub: 'Responda ao quiz da Michele Salla e descubra o seu perfil de barriga.',
    botao: 'Começar o quiz',
  },
}

const TELAS = [
  { id: 'capa', tipo: 'capa' },
  { id: 'idade', tipo: 'uma', cols: 2, titulo: 'Qual é a sua idade?', sub: 'Para montar o seu perfil.',
    op: [['-35', 'Menos de 35'], ['35-44', '35 a 44'], ['45-54', '45 a 54'], ['55-64', '55 a 64'], ['65+', '65 ou mais']] },
  { id: 'espelho', tipo: 'uma', titulo: 'O que mais incomoda quando você se olha no espelho?', sub: 'Escolha o que pesa mais hoje.',
    op: [['barriga', 'A barriga que não sai'], ['flacidez', 'A flacidez'], ['roupa', 'A roupa que não fecha como antes'], ['firmeza', 'A falta de firmeza no corpo todo']] },
  { id: 'onde-mudar', tipo: 'uma', cols: 2, titulo: 'Onde você gostaria de ver mudança primeiro?', sub: 'O seu plano começa por aí.',
    op: [['barriga', 'Barriga'], ['cintura', 'Cintura'], ['pernas', 'Pernas e glúteos'], ['todo', 'O corpo todo']] },
  // ÚNICA RAMIFICAÇÃO: a resposta daqui decide qual das 3 versões do resultado aparece na tela seguinte; as 3 voltam para a mesma pergunta.
  { id: 'barriga-dia', tipo: 'uma', titulo: 'Como a sua barriga costuma ficar ao longo do dia?', sub: 'Observe o seu dia de hoje.',
    op: [['estufa-noite', 'Acordo com ela lisinha e à noite está estufada'], ['sempre', 'Fica grande o dia inteiro'], ['flacida', 'Sinto a barriga flácida, sem firmeza', 'Depois de gestação ou com o tempo']] },
  { id: 'perfil-barriga', tipo: 'ramo', de: 'barriga-dia', rot: 'O seu perfil', botao: 'Continuar',
    ramos: {
      'estufa-noite': { titulo: 'Seu perfil: a barriga que estufa no fim do dia',
        texto: 'A sua barriga muda ao longo do dia: de manhã está melhor e à noite está estufada. Fazer cada vez mais abdominais não resolve. É preciso trabalhar o seu cinturão natural, com postura e respiração.' },
      'sempre': { titulo: 'Seu perfil: a barriga que não baixa',
        texto: 'A sua barriga fica grande o dia inteiro, e isso pesa na roupa e no espelho. O Método Cinturão Diva trabalha o abdômen profundo, com respiração e postura, em aulas de 15 minutos por dia, em casa.' },
      'flacida': { titulo: 'Seu perfil: a barriga sem firmeza',
        texto: 'Você sente a barriga flácida, depois de uma gestação ou com o passar do tempo. Não é falta de esforço: o seu corpo pede outro cuidado, fortalecer o abdômen profundo, de dentro para fora, com postura e respiração.' },
    } },
  { id: 'prova', tipo: 'prova' },
  { id: 'tentou', tipo: 'uma', titulo: 'O que você já tentou para emagrecer ou firmar a barriga?', sub: 'A maioria das mulheres que chegam até mim já tentou algo.',
    op: [['voltou', 'Perdi peso, mas voltou tudo'], ['barriga', 'Fiz dieta, mas a barriga não saiu'], ['abdominal', 'Fiz muito abdominal e nada mudou'],
         ['canetinha', 'Usei canetinha e voltei a engordar'], ['comecando', 'Ainda nem comecei']] },
  { id: 'tempo-dia', tipo: 'uma', titulo: 'Quanto tempo por dia você consegue para você?', sub: 'Até o menor tempo serve para começar.',
    op: [['5', '5 minutinhos'], ['15', 'Uns 15 minutos'], ['30', 'Até 30 minutos'], ['30+', 'Mais de 30 minutos']] },
  { id: 'rotina', tipo: 'uma', titulo: 'Como é a sua rotina hoje?', sub: 'O plano precisa caber na vida real.',
    op: [['corrida', 'Corrida, mal sobra tempo para mim', 'Trabalho, casa, filhos…'], ['todos', 'Cuido de todo mundo, menos de mim', 'Todo mundo virou prioridade'],
         ['equilibrada', 'Equilibrada, mas sem sobra', 'Consigo me organizar'], ['tempo', 'Tenho tempo para me dedicar', 'Posso investir em mim']] },
  { id: 'sabotador', tipo: 'uma', titulo: 'O que mais te tira do caminho?', sub: 'Todo mundo tem um. Saber o seu é o primeiro passo.',
    op: [['ansiedade', 'Ansiedade e estresse', '“Quando estresso, desconto na comida”'], ['doce', 'Doce e besteira', '“Não resisto a um docinho”'], ['noite', 'Belisco à noite', '“Depois do jantar não paro mais”'],
         ['cansaco', 'Cansaço', '“Chego exausta e não tenho energia”'], ['tempo', 'Falta de tempo', '“O dia acaba antes de eu lembrar de mim”']] },
  { id: 'fase', tipo: 'uma', titulo: 'Você está em alguma destas fases?', sub: 'O corpo muda em cada fase, e o cuidado também.',
    op: [['pos-parto', 'Tive bebê nos últimos 2 anos'], ['maes', 'Já sou mãe há mais tempo'], ['menopausa', 'Pré-menopausa ou menopausa'], ['nenhuma', 'Nenhuma delas']] },
  { id: 'corpo-futuro', tipo: 'uma', titulo: 'Imagine o seu corpo daqui a algumas semanas. O que você mais quer ver?', sub: 'Escolha uma.',
    op: [['cintura', 'A cintura mais fina'], ['barriga', 'A barriga mais firme'], ['roupa', 'A roupa fechando de novo'], ['disposicao', 'Mais disposição no dia a dia']] },
  { id: 'prazo', tipo: 'uma', titulo: 'Em quanto tempo você gostaria de sentir a diferença?', sub: 'Seja sincera. Isso ajuda a montar o seu plano.',
    op: [['semana', 'Já na primeira semana'], ['duas', 'Em 2 semanas'], ['mes', 'Em um mês'], ['tanto-faz', 'O tempo que for preciso']] },
  { id: 'roupa', tipo: 'uma', titulo: 'Qual roupa você quer voltar a usar sem pensar?', sub: 'Imagine a primeira vez.',
    op: [['calca', 'A calça de antes'], ['vestido', 'Um vestido justo'], ['biquini', 'Um biquíni'], ['guardada', 'Uma roupa que eu guardei']] },
  { id: 'compromisso', tipo: 'uma', titulo: 'Você está disposta a se dar 15 minutos por dia para mudar isso?', sub: 'É o tempo da aula do Protocolo.',
    op: [['sim', 'Sim, eu preciso mudar!'], ['tentar', 'Estou disposta a pelo menos tentar']],
    dica: '✅ As aulas do Método Cinturão Diva são de 15 minutos, em casa, e nos dias corridos tem uma rotina express de 5 minutos.' },
  { id: 'medo', tipo: 'uma', titulo: 'Qual é o seu maior medo agora?', sub: 'Seus medos são válidos. Vou responder no final.',
    op: [['fracasso', 'Não conseguir de novo', 'Já tentei tanto que perdi a confiança'], ['tempo', 'Não ter tempo', 'Minha rotina não deixa espaço'], ['dinheiro', 'Gastar e não ter resultado', 'Já investi em coisas que não funcionaram'],
         ['dor', 'Sentir dor ou me machucar', 'Tenho medo de exercício com impacto'], ['rebote', 'Voltar tudo depois', 'Melhoro e depois volto ao mesmo']] },
  { id: 'nome', tipo: 'nome', titulo: 'Falta pouco! Qual é o seu primeiro nome?', sub: 'Para o seu plano sair no seu nome.', placeholder: 'Seu primeiro nome',
    privacidade: '🔒 Não pedimos e-mail nem telefone. O nome serve só para personalizar o seu plano.', botao: 'Ver o meu plano' },
  { id: 'carregando', tipo: 'carregando', titulo: 'Montando o seu plano do Método Cinturão Diva…', linhas: ['Separando o seu primeiro passo…', 'Encaixando no tempo que você tem…', 'Escolhendo por onde você começa…'] },
  { id: 'oferta', tipo: 'oferta' },
]

// Perfis (os mesmos do quiz Diva, com a regra adaptada): confere de cima para baixo e para no primeiro que bater.
const PERFIS = {
  'nova-fase': {
    nome: 'A Diva da Nova Fase',
    retrato: 'O seu corpo mudou: gestação, os anos ou a menopausa. O que funcionava antes parou de funcionar, e a barriga não responde como antes.',
    trava: 'Não é falta de esforço. O seu corpo pede outro cuidado: fortalecer o abdômen profundo, de dentro para fora, com postura e respiração, e cuidar dos pensamentos e hábitos que fazem você desistir de si mesma.',
    comeca: 'Você começa pela aula “Conheça Sua Barriga: Avaliação Inicial” e segue para as aulas de 15 minutos do Método Cinturão Diva, com respiração e hipopressivos.',
  },
  'estufada': {
    nome: 'A Diva da Barriga Estufada',
    retrato: 'A sua barriga muda ao longo do dia: de manhã está melhor e à noite está estufada. Isso mexe com a roupa, com o humor e com a autoestima.',
    trava: 'Fazer cada vez mais abdominais não resolve. É preciso trabalhar o seu cinturão natural com postura e respiração e cuidar dos hábitos que fazem você desistir de si mesma.',
    comeca: 'Você começa pelas aulas do Método Cinturão Diva (“15 Minutos por Dia: Barriga e Cintura em Ação”), com respiração e hipopressivos, e pelo Cardápio de Emergência Diva.',
  },
  'efeito-sanfona': {
    nome: 'A Diva do Efeito Sanfona',
    retrato: 'Você já emagreceu antes, com dieta, academia ou canetinha. Mas o peso voltou, e a barriga voltou junto.',
    trava: 'O que faz o peso voltar não é falta de força: é parar tudo de uma vez e voltar aos velhos hábitos. O corpo segura o resultado quando a cabeça muda junto.',
    comeca: 'Você começa pelo áudio “Ative Sua Mente Magra e Diva” e pelo Planner Diva, junto com as aulas de 15 minutos do Método Cinturão Diva, para o resultado ficar.',
  },
  'recomeco': {
    nome: 'A Diva que Recomeça Toda Segunda',
    retrato: 'Você começa com tudo, a semana aperta, um deslize vira “já estraguei” e a segunda-feira vira a data do recomeço.',
    trava: 'O que te tira do caminho não é preguiça, é a cabeça: ansiedade, cansaço e o “tudo ou nada”. O corpo responde quando a mente para de desistir de si mesma.',
    comeca: 'Você começa pelo áudio “Ative Sua Mente Magra e Diva” e pelo “Planner Diva”, para saber o que fazer em cada dia, junto com as aulas do Método Cinturão Diva.',
  },
  'depois': {
    nome: 'A Diva que se Deixou pra Depois',
    retrato: 'Rotina corrida, casa, filhos, trabalho. Todo mundo virou prioridade, menos você. E um dia você se olhou e não se reconheceu.',
    trava: 'Você não precisa de horas livres. Precisa de 15 minutos por dia que sejam só seus, para o corpo e para a cabeça.',
    comeca: 'Você começa pelo “Comece Aqui: Sua Jornada Começa Agora” e encaixa os primeiros 15 minutos do Método Cinturão Diva no seu dia, sem esperar segunda-feira.',
  },
}

function perfilDe(r) {
  if (['pos-parto', 'menopausa'].includes(r.fase)) return 'nova-fase'
  if (['voltou', 'canetinha'].includes(r.tentou)) return 'efeito-sanfona'
  if (r['barriga-dia'] === 'estufa-noite' || (r.objetivo || []).includes('desinchar')) return 'estufada'
  if (['varias', 'perdi-conta'].includes(r.recomecos) || ['ansiedade', 'noite', 'doce'].includes(r.sabotador)) return 'recomeco'
  return 'depois'
}

const MEDO = {
  fracasso: 'um passo a passo diário, com o Planner Diva, para você saber exatamente o que fazer em cada dia.',
  tempo: 'as aulas do Método Cinturão Diva têm 15 minutos, em casa, e tem uma rotina express de 5 minutos para os dias corridos.',
  dinheiro: 'o Protocolo custa R$ 47, uma vez só (menos de 1/10 de um mês de canetinha), e tem garantia de 7 dias: se não fizer sentido para você, pede o reembolso.',
  dor: 'os hipopressivos são feitos com respiração e postura, sem impacto. Se você teve bebê há pouco tempo ou tem hérnia, precisa de liberação médica antes de começar.',
  rebote: 'o áudio Mente Magra e Diva e o Planner ajudam a transformar o Protocolo em hábito, para o resultado ficar.',
}

const EXEMPLO = {
  'nova-fase': { fase: 'menopausa', 'barriga-dia': 'flacida', tentou: 'barriga', objetivo: ['barriga'], impacto: ['autoestima'], medo: 'dor', altura: 162, peso: 78, 'peso-meta': 68 },
  'efeito-sanfona': { fase: 'nenhuma', tentou: 'canetinha', canetinha: 'usei', 'se-nada-mudar': 'esconder', rotina: 'todos', objetivo: ['perder', 'manter'], impacto: ['roupas'], medo: 'rebote', altura: 160, peso: 84, 'peso-meta': 70 },
  'estufada': { fase: 'nenhuma', tentou: 'abdominal', 'barriga-dia': 'estufa-noite', objetivo: ['desinchar'], impacto: ['roupas'], medo: 'tempo', altura: 165, peso: 70, 'peso-meta': 63 },
  'recomeco': { fase: 'maes', tentou: 'barriga', 'barriga-dia': 'sempre', recomecos: 'perdi-conta', sabotador: 'ansiedade', objetivo: ['perder'], medo: 'fracasso', altura: 158, peso: 80, 'peso-meta': 66 },
  'depois': { fase: 'maes', tentou: 'comecando', 'barriga-dia': 'sempre', recomecos: '1-2', sabotador: 'tempo', objetivo: ['barriga'], medo: 'dinheiro', altura: 163, peso: 74, 'peso-meta': 66 },
}

const resultadoFoto = n => ({ src: IMG + 'resultado-' + n + '.webp', alt: 'Antes e depois de aluna do Desafio 7 em 7', w: 800, h: 800 })
const adFoto = (n, w, h) => ({ src: AD + 'ad-' + n + '.webp', alt: 'Antes e depois de aluna da Michele', w, h })
// 19/11 (Patrik mandou pela pasta do Drive): antes e depois novos de alunas da Michele, rosto e foto de perfil desfocados.
// ad-n1 ("2020/2024", resultado de anos) fica fora até o Patrik decidir, para não ficar ao lado de "em até 30 dias".
const adNovo = (n, w, h) => ({ src: AD + 'ad-n' + n + '.webp', alt: 'Antes e depois de aluna da Michele', w, h })
const QUIZ = {
  slug: 'cinturao-p', // painel: cinturao-p2o (promessa 2 + VSL na oferta)
  mostraPct: true,
  vsl: {
    teste: ['oferta'], // sempre na oferta (a capa não tem vídeo)
    vturbConta: '9406f62d-bd68-44a6-971a-c0a91bdff3c8',
    src: { oferta: 'vturb:6aff43919dd4ab1ca5cc7b29' }, // VSL OFERTA 2 v2 (sem 1,57 por dia), a mesma da promessa 2 do Quiz Corpo Diva
    poster: { oferta: '' },
    vazio: { oferta: 'VSL da Michele · versão oferta' },
    pendencia: 'Vídeo ainda não gravado',
  },
  assinatura: 'Por Michele Salla, educadora física e especialista em emagrecimento comportamental',
  // sem logo na capa (o logo antigo do Desafio 7 em 7 promete "7cm em 7 dias" e não é deste produto)
  capa: { src: IMG + 'michele-recorte.webp', alt: 'Michele Salla', w: 802, h: 1292,
    banner: {
      beneficios: [['⏱️', 'Aulas de 15 minutos por dia, em casa'], ['📝', 'Teste rápido (3 minutos)'], ['✨', 'Resultado personalizado']],
      // Estrelas com o número que já foi confirmado (5 mil alunas, Patrik 24/11). Não é nota de avaliação: se houver uma nota real (ex.: avaliações da plataforma), trocar o texto.
      estrelas: 'Mais de 5 mil alunas já treinaram com a Michele',
      tempo: 'Leva cerca de 3 minutos. Não pede cadastro.',
    } },
  bio: [
    'Educadora Física desde 2005, especialista em emagrecimento comportamental, licenciada na técnica da Barriga Negativa e autora do livro Vida Diva (2025).',
    'Há mais de 20 anos eu ajudo mulheres a perderem a barriga sem viver de dietas: primeiro a mente, depois o corpo.',
    'Nas próximas perguntas, vou entender o seu corpo, a sua rotina e a sua meta para montar o seu plano do Método Cinturão Diva.',
  ],
  prova: { titulo: 'Você não é a única: mais de 5 mil alunas já treinaram com a Michele', fotos: [1, 2, 3, 4].map(resultadoFoto) },
  insight: { ciclo: [], destaque: '', texto: '' },
  resultado: {
    v2: true,
    mente: 'É aí que entra a Mente Magra e Diva: sair do “tudo ou nada” e fazer escolhas que sustentem a sua transformação.',
    diaADia: 'Quinze minutinhos para cuidar do corpo. Uma tarefa por dia para transformar a forma como você se cuida. 💜',
    botao: 'Ver o meu Protocolo Corpo Diva',
    imc: {
      textos: {
        abaixo: 'O foco do seu plano é firmar a barriga e a cintura, com postura e respiração, sem dieta radical.',
        normal: 'Bom ponto de partida. O foco do seu plano é secar a barriga, afinar a cintura e deixar o corpo mais durinho.',
        sobrepeso: 'O seu plano começa pelo que mais pesa: a barriga, os hábitos e a cabeça. 15 minutos por dia, em casa, sem dieta radical.',
        obesidade: 'O seu plano começa pelo que mais pesa: a barriga, os hábitos e a cabeça, sem impacto. Se você tem alguma condição de saúde, converse com o seu médico antes de começar.',
      },
      aviso: 'O IMC (peso ÷ altura²) é uma referência geral da OMS. Não é diagnóstico.',
    },
    caminhos: {
      adiar: 'O verão chega, a barriga continua no mesmo lugar e a roupa larga volta para a mala. E a segunda-feira vira, de novo, a data do recomeço.',
      comecar: 'O Método Cinturão Diva, 15 minutos por dia em casa: religa o seu cinturão natural, sem dieta radical, e a Mente Magra e Diva para não desistir no meio.',
      eixo: 'Constância até o verão',
      aviso: 'Gráfico ilustrativo de hábito. Não é previsão nem garantia de resultado; os resultados variam de pessoa para pessoa.',
    },
  },
  oferta: {
    produto: 'Protocolo Corpo Diva', valor: '47', checkout: CHECKOUT,
    titulo: 'O seu caminho começa no <mark>Protocolo Corpo Diva</mark>',
    intro: '', modulos: [], bonus: [],
    parcela: 'à vista · ou 12x de R$ 4,83',
    botao: 'Quero o meu Protocolo Corpo Diva',
    v2: {
      botao: 'Quero perder a barriga até o verão',
      garantia: { titulo: 'Garantia de 7 dias', texto: 'Comece hoje. Se em 7 dias você sentir que não é para você, pede o reembolso pela própria plataforma, sem precisar explicar.' },
      faq: [
        ['Preciso de academia ou equipamento?', 'Não. As aulas são em casa, com o peso do próprio corpo, em 15 minutos por dia.'],
        ['Tenho mais de 50. Serve para mim?', 'Sim. Os hipopressivos são feitos com respiração e postura, sem impacto, no seu ritmo.'],
        ['Tive bebê ou tenho hérnia. Posso fazer?', 'Você precisa de liberação médica antes de começar. A aula “Conheça Sua Barriga” ensina a observar sinais como a diástase.'],
        ['É mensalidade?', 'Não. É pagamento único de R$ 47 (ou 12x de R$ 4,83).'],
        ['Como funciona a garantia?', 'Você tem 7 dias. Se não fizer sentido para você, pede o reembolso pela própria plataforma.'],
      ],
    },
    // 17/11 (Patrik: "na última tela não gostei, tá ruim, pode ser mais agressivo"): página final v4. A v3 abaixo fica guardada
    // (desligar a v4: v4: null volta para a v3). Mesmo preço e mesmo link. Só fatos do produto e a âncora da canetinha (dado do Patrik).
    v4: {
      // 19/11 (Ladeira, aprovado): título segue a promessa da capa (coerência, M02-13) e mostra o "como" (QFD, M04-01).
      // Antes, igual para as duas: "Perca a barriga indesejada e até 18 kg de gordura em até 30 dias com o Método Cinturão Diva".
      get titulo() { return P === 2
        ? 'O seu plano do <b>Método Cinturão Diva</b>: 15 minutos por dia, em casa, para ficar com a <b>barriga durinha</b> e a <b>calça de antes fechando de novo</b> antes do verão' // 24/11 (B1)
        : 'O seu plano do <b>Método Cinturão Diva</b>: 15 minutos por dia, em casa, para perder a <b>barriga indesejada</b> e até <b>18 kg de gordura</b> em até 30 dias' },
      heroAD: adNovo(4, 800, 644),
      // 24/11 · Hard Copy (HC-05), aprovado pelo Patrik ("aplica 1, 2, 3, 4, 5 e 6, mais de 5 mil alunas"):
      prova: 'Mais de 5 mil alunas já treinaram com a Michele', // 6 · prova social em escala no topo (número do Patrik)
      objecao: 'Se eu estivesse no seu lugar, ia pensar: <b>“mais uma promessa da internet”</b>. Por isso, antes de decidir, veja o que as alunas da Michele mostraram.', // 1 · objeção antecipada (HC-05 item 4, M02-07)
      ponte: '<b>Mas atenção:</b> não basta prender a respiração e encolher a barriga. O hipopressivo tem o jeito certo de fazer, e é isso que as aulas mostram, passo a passo, em 15 minutos por dia.', // 3 · "não basta só X" (HC-05 item 8)
      bonusDestaque: ['⭐ Bônus especial', 'Cintura Ativa', 'A rotina express de <b>5 minutos</b> para os dias corridos. Nos dias em que não sobra tempo, você não pula o dia.'], // 5 · bônus incrível (HC-03)
      filtro: ['Não é para qualquer uma', 'É para quem topa se dar <b>15 minutos por dia</b>. Se você procura um resultado sem fazer nada, não é para você.'], // 4 · filtro (HC-05 item 9)
      adTitulo: 'Parece a mesma pessoa?', // 2 · HC-05 item 7. Antes: "Elas começaram. Agora é a sua vez." 
      adLegenda: 'Alunas da Michele. Os resultados variam de pessoa para pessoa.',
      antesDepois: [adNovo(2, 800, 809), adNovo(5, 800, 628), adNovo('3g', 800, 630), adFoto(4, 900, 764), adFoto(1, 682, 900), adFoto(3, 720, 720)],
      ancora: 'Menos de 1/10 de 1 mês de canetinha (R$ 500+)', // 19/11 (M02-16, aprovado): sem riscado
      vez: 'à vista · ou 12x de R$ 4,83 · pagamento único, sem mensalidade',
      vezCurta: 'pagamento único',
      naoTitulo: 'Para perder a barriga até o verão, você NÃO precisa de:',
      nao: ['<b>Academia</b> nem equipamento', '<b>Dieta radical</b> nem passar fome', '<b>Canetinha</b> de R$ 500 por mês', '<b>Mil abdominais</b> que não tiram a barriga', '<b>Horas</b> livres no dia'],
      so: 'Só do Método Cinturão Diva: 15 minutos por dia, em casa.',
      dorTitulo: 'Seja sincera com você',
      dorFecho: 'O verão vai chegar de qualquer jeito. A diferença é como você vai estar quando ele chegar.',
      compTitulo: 'Faça as contas',
      comp: [
        { nome: 'Canetinha', preco: 'R$ 500+ por mês', itens: ['Paga <b>todo mês</b>', 'Precisa de receita', 'Não ensina o hábito'] },
        { nome: 'Protocolo Corpo Diva', preco: 'R$ 47 uma vez', itens: ['Paga <b>uma vez só</b>', 'Em casa, 15 min por dia', 'Cuida do corpo <b>e da cabeça</b>'] },
      ],
      conta: 'A canetinha cobra <b>todo mês</b>. O Protocolo, <b>uma vez só</b>.', // 19/11 (M02-16, aprovado): sai "R$ 1,57 por dia. Menos que um cafezinho"
      sabTitulo: 'Os 3 sabotadores da sua barriga, e como o Método Cinturão Diva ataca cada um',
      sab: [
        ['Cinturão desligado', 'O músculo que segura a barriga por dentro, como uma cinta, enfraquece e a barriga vai pra frente. Abdominal nenhum resolve.', '→ Religa o cinturão: 15 minutos de respiração e hipopressivos (o vácuo abdominal).'],
        ['Dieta radical', 'Você corta tudo, perde uns quilinhos e volta tudo.', '→ Fim da dieta radical, com o Cardápio de Emergência Diva.'],
        ['A cabeça', 'Estresse, docinho, beliscar à noite, “já estraguei, começo segunda”.', '→ Desliga a sabotagem: áudio Mente Magra e Diva e o Planner Diva.'],
      ],
      feitoTitulo: 'Montado a partir do que você respondeu',
      tem: r => ({ canetinha: ['usei', 'uso', 'penso'].includes(r.canetinha), sanfona: ['voltou', 'canetinha'].includes(r.tentou),
        abdominal: r.tentou === 'abdominal', estufada: r['barriga-dia'] === 'estufa-noite', fase: ['pos-parto', 'menopausa'].includes(r.fase),
        pouco: ['5', '15'].includes(r['tempo-dia']) || ['corrida', 'todos'].includes(r.rotina), cabeca: ['ansiedade', 'doce', 'noite'].includes(r.sabotador) }),
      feitoLista: [
        ['canetinha', 'Você marcou a <b>canetinha</b>: aqui o trabalho é com <b>hábito, postura e respiração</b>, sem gastar R$ 500 por mês.'],
        ['sanfona', 'O peso <b>já voltou</b> antes: o áudio <b>Mente Magra e Diva</b> e o <b>Planner</b> cuidam da cabeça para o resultado ficar.'],
        ['abdominal', 'Você fez <b>muito abdominal</b> sem resultado: aqui é a <b>técnica certa</b>, com hipopressivos.'],
        ['estufada', 'Sua barriga <b>estufa à noite</b>: as aulas trabalham o seu cinturão natural, e tem o <b>Cardápio de Emergência Diva</b>.'],
        ['fase', 'Você marcou <b>menopausa ou pós-parto</b>: começa pela <b>Avaliação Inicial</b> da barriga.'],
        ['pouco', 'Você tem <b>pouco tempo</b>: aulas de <b>15 minutos</b> e uma rotina express de <b>5 minutos</b>.'],
        ['cabeca', 'O que te tira do caminho é a <b>cabeça</b>: a Mente Magra e Diva ajuda a sair do “tudo ou nada”.'],
      ],
      recebeTitulo: 'Tudo o que você recebe hoje',
      mockupImg: { src: IMG + 'mockup-kit.webp', alt: 'Aulas, áudio, planner e bônus do Protocolo Corpo Diva', w: 1200, h: 851 },
      recebe: [
        '<b>Método Cinturão Diva</b>: aulas de 15 minutos por dia, com respiração e hipopressivos',
        '<b>Conheça Sua Barriga</b>: avaliação inicial, fotos e medidas',
        '<b>Ative Sua Mente Magra e Diva</b>: áudio para a cabeça não sabotar o corpo',
        '<b>Planner Diva</b>: o que fazer em cada dia',
        '<b>Comece Aqui</b>: como funciona e por onde começar',
        'Bônus: <b>Cardápio de Emergência Diva</b>',
        'Bônus: <b>Projeto Minha Calça Favorita</b>',
      ], // o Cintura Ativa saiu da lista e virou o bônus especial (bonusDestaque), logo abaixo
      professora: {
        titulo: 'Michele Salla',
        foto: { src: IMG + 'michele-recorte.webp', alt: 'Michele Salla', w: 802, h: 1292 },
        textos: ['Educadora física <b>desde 2005</b>, especialista em emagrecimento comportamental, licenciada na técnica da <b>Barriga Negativa</b> e autora do livro <b>Vida Diva</b>.',
          'Há mais de 20 anos ela ajuda mulheres a perderem a barriga sem viver de dietas: <b>primeiro a mente, depois o corpo</b>.'],
      },
      garantia: { titulo: 'Risco zero: 7 dias de garantia', texto: 'Entre hoje, faça as aulas e ouça o áudio. Se em 7 dias você achar que não é pra você, pede o reembolso e recebe <b>100% do valor de volta</b>, sem precisar explicar.' },
      faq: [
        ['Preciso de academia ou equipamento?', 'Não. As aulas são em casa, com o peso do próprio corpo, em 15 minutos por dia.'],
        ['Tenho mais de 50. Serve para mim?', 'Sim. Os hipopressivos são feitos com respiração e postura, sem impacto, no seu ritmo.'],
        ['Tive bebê ou tenho hérnia. Posso fazer?', 'Você precisa de liberação médica antes de começar. A aula “Conheça Sua Barriga” ensina a observar sinais como a diástase.'],
        ['É mensalidade?', 'Não. É pagamento único de R$ 47 (ou 12x de R$ 4,83).'],
        ['Com que nome chega o acesso?', 'O acesso chega por e-mail com o nome CORPO DE DIVA.'],
        ['Como funciona a garantia?', 'Você tem 7 dias. Se não fizer sentido para você, pede o reembolso pela própria plataforma.'],
      ],
      duas: { titulo: 'Agora você tem duas opções',
        a: ['Fechar esta página', 'E chegar no verão do mesmo jeito: a roupa larga, a barriga escondida na foto e a segunda-feira como data do recomeço.'],
        get d() { return ['Começar hoje, por R$ 47', P === 2 // 19/11 (aprovado): coerente com a promessa da capa (M02-13)
          ? 'Seguir o Método Cinturão Diva 15 minutos por dia e chegar no verão com a <b>barriga durinha</b> e a <b>calça de antes fechando de novo</b>.' // 24/11 (B1)
          : 'Seguir o Método Cinturão Diva 15 minutos por dia e, em até 30 dias, perder até <b>18 kg de gordura</b> e chegar no verão <b>sem a barriga indesejada</b>.'] } },
    },
    v3: {
      selo: 'Seu plano está pronto · acesso imediato',
      precoSub: 'pagamento único',
      precoVez: 'à vista · ou 12x de R$ 4,83',
      garantiaCurta: 'Garantia de 7 dias: se não for pra você, pede o reembolso.',
      titulo: 'Perca a barriga indesejada até o verão com <b>15 minutos por dia</b>, em casa',
      sub: 'O Protocolo Corpo Diva junta aulas de 15 minutos de respiração e hipopressivos com a Mente Magra e Diva, para o corpo e a cabeça mudarem juntos.',
      foto: { src: IMG + 'hero-antes-depois-avatar.webp', alt: 'Antes e depois (ilustração)', w: 1080, h: 1200 },
      heroAD: adFoto(2, 715, 900),
      adTitulo: 'Resultados de alunas da Michele',
      adLegenda: 'Alunas do Desafio 7 em 7 da Michele. Os resultados variam de pessoa para pessoa.',
      antesDepois: [adFoto(1, 682, 900), adFoto(3, 720, 720), adFoto(4, 900, 764)],
      feitoTitulo: 'Feito a partir do que você respondeu',
      tem: r => ({ canetinha: ['usei', 'uso', 'penso'].includes(r.canetinha), sanfona: ['voltou', 'canetinha'].includes(r.tentou),
        abdominal: r.tentou === 'abdominal', estufada: r['barriga-dia'] === 'estufa-noite', fase: ['pos-parto', 'menopausa'].includes(r.fase),
        pouco: ['5', '15'].includes(r['tempo-dia']) || ['corrida', 'todos'].includes(r.rotina), cabeca: ['ansiedade', 'doce', 'noite'].includes(r.sabotador) }),
      feitoLista: [
        ['canetinha', 'Você marcou a <b>canetinha</b>: aqui o trabalho é com <b>hábito, postura e respiração</b>, sem gastar R$ 500 por mês.'],
        ['sanfona', 'O peso <b>já voltou</b> antes: o áudio <b>Mente Magra e Diva</b> e o <b>Planner</b> cuidam da cabeça para o resultado ficar.'],
        ['abdominal', 'Você fez <b>muito abdominal</b> sem resultado: aqui é a <b>técnica certa</b>, com hipopressivos.'],
        ['estufada', 'Sua barriga <b>estufa à noite</b>: as aulas trabalham o seu cinturão natural, e tem o <b>Cardápio de Emergência Diva</b>.'],
        ['fase', 'Você marcou <b>menopausa ou pós-parto</b>: começa pela <b>Avaliação Inicial</b> da barriga.'],
        ['pouco', 'Você tem <b>pouco tempo</b>: aulas de <b>15 minutos</b> e uma rotina express de <b>5 minutos</b>.'],
        ['cabeca', 'O que te tira do caminho é a <b>cabeça</b>: a Mente Magra e Diva ajuda a sair do “tudo ou nada”.'],
      ],
      feito: { perfil: '' },
      depoTitulo: 'O que as alunas dizem',
      depoimentos: [], // (ESCREVER AQUI: 3 depoimentos reais de alunas do Desafio, a Michele manda)
      recebeTitulo: 'Veja tudo que você vai receber',
      mockupImg: { src: IMG + 'mockup-kit.webp', alt: 'Aulas, áudio, planner e bônus do Protocolo Corpo Diva', w: 1200, h: 851 },
      recebe: [
        '<b>Comece Aqui</b>: como funciona e o que fazer em cada dia',
        '<b>Conheça Sua Barriga</b>: avaliação inicial, fotos e medidas',
        '<b>15 Minutos por Dia</b>: barriga e cintura em ação, com respiração e hipopressivos',
        '<b>Ative Sua Mente Magra e Diva</b>: áudio para a cabeça não sabotar o corpo',
        '<b>Planner Diva</b>: o roteiro de cada dia',
        'Bônus: <b>Projeto Minha Calça Favorita</b>, <b>Cardápio de Emergência Diva</b> e <b>Cintura Ativa</b> (rotina express de 5 minutos)',
      ],
      praQuem: {
        titulo: 'O Protocolo Corpo Diva é pra quem…',
        itens: [['sanfona', 'Já emagreceu e o peso voltou'], ['canetinha', 'Pensa em canetinha, mas não quer gastar R$ 500 por mês'],
          ['abdominal', 'Faz abdominal e a barriga não sai'], ['estufada', 'Acorda com a barriga lisinha e à noite está estufada'],
          ['pouco', 'Tem pouco tempo e cuida de todo mundo, menos de si'], ['fase', 'Está na menopausa ou teve bebê'], ['cabeca', 'Desconta na comida quando estressa']],
        nota: 'Teve bebê há pouco tempo, tem hérnia ou outra condição de saúde? Converse com o seu médico antes de começar.',
      },
      professora: {
        titulo: 'Quem vai te guiar',
        foto: { src: IMG + 'michele-recorte.webp', alt: 'Michele Salla', w: 802, h: 1292 },
        textos: [
          'Eu sou a <b>Michele Salla</b>, educadora física <b>desde 2005</b>, especialista em emagrecimento comportamental e licenciada na técnica da <b>Barriga Negativa</b>.',
          'Autora do livro <b>Vida Diva</b> (2025). Há mais de 20 anos eu ajudo mulheres a perderem a barriga sem viver de dietas: <b>primeiro a mente, depois o corpo</b>.',
        ],
      },
      faq: [0, 1, 3, 4],
    },
    rodape: 'O Protocolo Corpo Diva é um conteúdo da Michele Salla e não é tratamento médico. Os resultados variam de pessoa para pessoa e a compra deste material não garante nenhum resultado específico. Este site não é afiliado ao Facebook.',
  },
}
