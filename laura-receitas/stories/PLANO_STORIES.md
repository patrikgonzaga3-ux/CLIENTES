# Plano de stories (3 por dia) · @receitasdalaurarosa

Objetivo: fazer a pessoa (1) assistir o vídeo do feed, (2) responder/comentar a palavra e (3) clicar no link da bio.

## Limites da ferramenta (Upload-Post)
- Só Instagram (`media_type=STORIES`). Facebook não está conectado.
- Story não leva legenda: o texto da chamada vai escrito DENTRO da imagem/vídeo.
- Sem sticker de link, enquete ou "compartilhar post" pela API. Por isso o CTA é sempre: "Link na bio" + "Responde RECEITA".
- Vídeo 9:16, até 60 s (usar trechos de 8 a 15 s). Dura 24 h.
- Responder o story dispara a automação UMCLIQUE de story (oferta + 3 follow-ups).

## 3 stories por dia
| Hora | Tipo | O que mostra | CTA escrito no story |
|---|---|---|---|
| 09:00 | Teaser | Trecho de 8-12 s do vídeo que sai às 12h (o prato pronto, o "antes do forno") | "Receita nova hoje 12h 🍞 Ativa o lembrete" |
| 15:00 | Prova | Imagem do prato ou trecho do vídeo já no ar | "Já viu o vídeo de hoje? Está no feed 👆 Responde RECEITA que eu te mando mais" |
| 20:30 | Dor + oferta | Frase de dor ("Passa o dia certinha e desanda depois do jantar?") sobre foto de doce/receita | "Link na bio 👆 200 receitas · responde RECEITA" |

Rodízio da semana: seg a dom trocam as receitas (do calendário de vídeos), a dor da noite alterna entre 3 frases.

## Frases de dor (da página de vendas, sem promessa de corpo/saúde)
1. "Passa o dia certinha e desanda depois do jantar?"
2. "Já que comi, começo de novo na segunda."
3. "Doce certo, pronto na hora que a vontade bate."

## Produção
1. Trecho: `ffmpeg` corta 8-12 s do vídeo original (já 1080x1920) e queima o texto do CTA (fonte grande, dentro da área segura: sem texto nos 250 px de cima e de baixo).
2. Imagem: quadro do próprio vídeo ou imagem de comida do Gravyx, 1080x1920, com o texto por cima (PIL).
3. Arquivos em `stories/AAAA-MM-DD/`. Nome: `HHh-tipo-receita.mp4|png`.
4. Agendar no Upload-Post com `media_type=STORIES`, fuso America/Fortaleza. Vídeo: `POST /api/upload`; imagem: `POST /api/upload_photos`.

## Rotina diária (skill laura-receitas-social)
- Noite anterior ou manhã: gera os 3 stories do dia a partir do calendário e mostra ao Patrik; com o OK, agenda os 3.
- Combinado: depois do OK da 1ª semana, a skill agenda a semana toda e o Patrik só olha.
- Fila: conferir duplicata antes e limite de agendados do plano do Upload-Post.

## Métricas (semana)
- Respostas ao story (UMCLIQUE: contagem da automação de story) · visualizações e saídas dos stories (Gravyx/Upload-Post, quando existir) · comentários nos Reels · vendas com `sck=receitas-secam-ig`.
- Critério do melhor story: mais respostas por visualização. Vendas só atribuídas com evidência.

## Antes de começar (Patrik)
1. Aprovar o modelo visual (fonte, cor, posição do texto) com 3 stories de teste.
2. Confirmar que a automação de story continua mandando a oferta direto (hoje sem portão "Já segui").
3. Dizer se quer Facebook stories (precisa conectar a página).

## Primeiros stories (10/12), imagens do Higgsfield + texto por cima (PIL)
| Quando (Fortaleza) | Arquivo | Job |
|---|---|---|
| 10/12 18:30 | banana_story.png (prova, bananas) | 83ab8b62bbc94b76aff749033cdc7863 |
| 10/12 20:30 | cookie_story.png (dor + cookies) | cb5b1cafbb654e11bbc32290d57e5207 |
| 11/12 09:00 | choco_story.png (oferta, 200 receitas) | b225dacc85e24a8b8b93cc57179bd486 |
Layout: título e CTA empilhados no meio-baixo (rosto livre; nada nos 250 px de cima nem nos 340 de baixo). Fonte Inter ExtraBold.

## Semana 11 a 17/12 (3 por dia, 09:00 / 15:00 / 20:30 Fortaleza)
Arquivos em `stories/semana-11-17-dez/`. Teaser às 09h (vídeo das 19h), prova às 15h (vídeo das 12h), dor + link na bio às 20h30. Dia 11 às 09:00 é o choco_story já agendado.

| Dia | Hora | job_id |
|---|---|---|
| 11/12 | 15:00 | e8a589eb676942daa33d3e1f7a47c684 |
| 11/12 | 20:30 | d4a3ddbfe37b4a9fb7f6f5a869f10804 |
| 12/12 | 09:00 | 0718dcea8bdb49c5b13a46d876c44e30 |
| 12/12 | 15:00 | f9f3e025401f42c881af1ef410910c82 |
| 12/12 | 20:30 | e7bf8d985c96436a9295093ebea9de1c |
| 13/12 | 09:00 | d1bc9fb7d47a4d6ba240d9b36e754ea8 |
| 13/12 | 15:00 | dd6923b946fd482f9bc5a46fb864f947 |
| 13/12 | 20:30 | fc5dafee4004477fbfcdc389e7f7d989 |
| 14/12 | 09:00 | bccaeb0ae90f43d19b3ac3ff1f0ed25f |
| 14/12 | 15:00 | 3ffff4ba8e2e4910b8eb5c9573efc43f |
| 14/12 | 20:30 | 205bf2bd28284f68b2a94270c6659cee |
| 15/12 | 09:00 | ca01474ed75a4c3e94bd873c542cd999 |
| 15/12 | 15:00 | 42380fe214114c04859d6984b9fd3321 |
| 15/12 | 20:30 | 4155e74993d24ccbbfb9b78c64fa0be4 |
| 16/12 | 09:00 | 249b0aec5f6d409482f28c94030e6a2f |
| 16/12 | 15:00 | 50efcf8ec2324b6f8cf7b4d803bfbe8b |
| 16/12 | 20:30 | 7598982d9553442ab3295ccfea01519b |
| 17/12 | 09:00 | c4f14e04364a492fb92bd810a26c92fb |
| 17/12 | 15:00 | 736f9e99fe6f4c5aae5a99a335953588 |
| 17/12 | 20:30 | b4dbd6a03f484339a053199504ad8122 |

## Horários atuais (11/12): story 1 h depois de cada vídeo
Vídeos 06:00 / 12:00 / 18:00 → stories 07:00 / 13:00 / 19:00 (Fortaleza), 11 a 17/12. 11 a 13/12: story 07h e 13h = "já está no feed" do vídeo anterior; 19h = dor + link na bio. 14 a 17/12 seguem o rodízio sem vídeo novo.
