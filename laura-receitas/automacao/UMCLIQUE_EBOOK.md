# Automação UMCLIQUE · ebook (passo 9)

Canal: @receitasdalaurarosa (557577e6-9ba1-463b-a9c2-e33466724713)
Link do ebook: https://teamlaurarosa.com.br/receitas-que-secam/
Palavras: RECEITAS, SECAR, EU QUERO, SECAM
Sem a palavra "grátis" nas mensagens (pedido do Patrik, 10/12). Mapa visual: automacao/mapa-automacao.html

| Automação | ID | Gatilho | Estado |
|---|---|---|---|
| Ebook · comentário nos posts | e8e77f15-aa0f-4511-9833-4abadd397c24 | comentário em qualquer post | ATIVA |
| Ebook · mensagem no Direct | 901b2807-4d22-4876-8b31-97c2a5bb65cf | DM com a palavra | ATIVA |
| Ebook · resposta ao story | d8eefd1f-cf11-4efe-8bb2-b7e14bd47b7e | qualquer resposta a story | ATIVA |
| Boas-vindas · primeira mensagem no Direct | 63932f0b-fbfc-41c2-a4fe-e9da873d1cbc | qualquer DM | PAUSADA (dispara antes da keyword e bloquearia o ebook) |

Sequência (comentário e DM): link na hora, +45 s pergunta DOCE/LANCHE/SOBREMESA, +1 h follow-up "conseguiu abrir?".
Story: link na hora, +1 h follow-up.
Novo seguidor: o Instagram não envia evento de seguidor novo, então não há automação para isso.
Follow-up de dias (regras da UMCLIQUE) só existe para WhatsApp, não para Instagram.

## 10/12 · Funil de venda (pedido do Patrik)
As 3 automações ativas (comentário, DM, story) agora vendem "Receitas que Secam" (200 receitas, R$ 19,90 à vista, 7 dias de garantia, preço conferido na página).
Checkout: https://payfast.greenn.com.br/123059/offer/riJmPB?sck=receitas-secam-ig&utm_source=receitas-secam-ig (o da página, com sck próprio do Instagram).
Sequência: oferta imediata · +1 h pergunta (doce ou jantar?) · +5 h dor "desanda depois do jantar" + garantia · +14 a 15 h última chamada. Tudo dentro da janela de 24 h do Instagram (máx. 20 blocos por automação).
Sem "grátis" e sem prazo falso. Boas-vindas segue pausada.

- 10/12: palavra RECEITA (singular) adicionada às automações de comentário e DM (OK do Patrik). Palavras agora: RECEITAS, RECEITA, SECAR, EU QUERO, SECAM.

## 10/12 · Portão "Já segui" (comentário e DM)
Comentário e DM agora entram no editor avançado: 1ª mensagem pede para seguir o perfil e traz o botão "Já segui ✅". Só no clique vem a oferta (R$ 19,90, link Greenn) e os 3 follow-ups (+1 h, +5 h, +14 h, esperas de 3600, 14400 e 32400 s).
O botão não verifica o seguir de verdade (a Meta não deixa); confia no clique. Quem não clica não recebe a oferta. Story segue direto (sem portão).
IDs de ramo: comentário `btn_1`; DM `ig_btn_0` (confirmado no get_flow).

- 10/12: palavra QUERO adicionada (comentário e DM), por causa do vídeo do pão de arroz. Palavras: RECEITAS, RECEITA, SECAR, EU QUERO, QUERO, SECAM.

- 10/12: palavra SIM adicionada (comentário e DM), por causa do vídeo dos cookies. Palavras: RECEITAS, RECEITA, SECAR, EU QUERO, QUERO, SECAM, SIM.
