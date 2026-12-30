---
name: modelar-criativo
description: Modela um criativo de anúncio a partir de um vídeo de referência, copiando só a estrutura, e entrega o vídeo vertical animado com voz. Use quando pedirem "modela esse criativo", "faz igual a esse vídeo com o meu produto" ou mandarem um vídeo de referência.
---

# Modelar criativo

## Regras
- Copie estrutura (gancho, ritmo, ordem, tipo de plano, legenda, CTA). Nunca copie fala, arte, personagem ou marca da referência.
- Não invente preço, "de graça", resultado, depoimento ou tela de produto. O que não foi confirmado vai marcado e é perguntado.
- Nada pago sem o "sim" para o valor mostrado. Padrão: grátis (animação em código + voz local).
- Não publique, não suba anúncio, não mande nada para ninguém.

**Estilo padrão: desenhos e cartões (seção 10).** Só use personagem falando se pedirem.

Siga na ordem. A copy nova vem do usuário; o que se modela é estilo, design, ritmo, gancho, estrutura e CTA.

## 1. Analisar o modelo
- `ffprobe` para duração e formato. Separe os quadros: `ffmpeg -i ref.mp4 -vf "fps=2,scale=240:-1,tile=6x6" q%02d.jpg`
  e um quadro em cada corte. Olhe todas as folhas com calma.

## 2. Transcrever
- faster-whisper local, entregando o áudio como array (`soundfile.read`), não como caminho (o PyAV pode falhar).
  Compare com as legendas dos quadros. Se não der, avise.

## 3. Entregar a ficha do modelo e PARAR
Separado e nesta ordem: HEADLINE · GANCHO · CONTEÚDO · TROCAS (cada virada de cena, com o segundo) · CTA ·
DESIGN (cores com código, fontes, posição de cada bloco, legenda, ângulo/plano, movimentos, som).
Depois pergunte qual é a nova copy e o nicho. Não recrie antes da resposta.

## Adaptar (depois da copy e do nicho)
- Encaixe a copy do usuário em cada bloco, sem reescrever. Se não couber, mostre o trecho e pergunte.
- Troque a paleta para o nicho e mude os ângulos (câmera, enquadramento), mantendo o esqueleto.
- Gancho e fala só são criados (`hook-writing`, `ugc-scriptwriter`) se o usuário pedir.

## 4. Direção (skill `diretor`)
Plano curto antes de codar: movimento, luz, câmera, som. Prompt para gerador pago: skill `criacao-cinematografica`.

## 5. Produção grátis
- Voz primeiro (Kokoro ONNX local: `pf_dora` pt-br, `af_heart` e `am_michael` en-us). Uma fala por arquivo; a linha do tempo
  sai da duração real de cada fala, e a animação lê essa linha do tempo.
- Animação: canvas 1080x1920 no Playwright, 30 fps, quadros por pipe para o `ffmpeg`, com o áudio junto.
- Deixe livre o topo (legenda) e a faixa fixa do meio; nada importante atrás delas.

## 6. Lado a lado, sempre
- Vídeo: modelo à esquerda e criado à direita (`hstack`). Folhas de pares no mesmo ponto de cada cena.
- Olhe os pares um a um: headline, gancho, posição dos blocos, legenda, ritmo das trocas, CTA, texto cortado ou coberto.
- Corrija, gere de novo e compare outra vez. Só então entregue o vídeo e o lado a lado.
- Diga quantos quadros olhou e o que não deu para conferir (ex.: ouvir o áudio).

## 7. Imagem grátis com cara de anúncio bom
- Rode local: diffusers + torch CPU, `Lykon/dreamshaper-8` (OpenRAIL-M) + `latent-consistency/lcm-lora-sdv1-5`,
  8 passos, guidance 1.8, 512x896. Cerca de 70 s por imagem em 4 núcleos.
- Personagem igual entre cenas: mesma descrição detalhada, mudando só o cenário. "Mais perto" = recorte da mesma imagem.
- Confira cada imagem: idade aparente, roupa, mãos, objetos errados. Adulto em desenho de "alma gêmea" tem que parecer adulto.
- Desenho a lápis "sendo feito": revele a imagem com uma máscara de traços e um lápis desenhado na ponta.

## 8. Vários vídeos com a mesma copy
Um motor de animação, um layout por modelo (natureza + texto, painel dividido, cartas, história em cenas).
Confira um quadro por segundo do MP4 final: sobreposição de legenda com celular, rosto, título e botão.

## 9. Personagem que fala, de graça
Nunca entregue personagem parada. Melhor opção testada: SadTalker (256 px), que mexe cabeça, olhos e boca a partir da voz.
Sem placa de vídeo leva de 4 a 5 s por quadro (25 qps): gere só os trechos em que a personagem aparece, pule quadros prontos
para poder retomar, e avise o tempo antes. Cole o rosto direto sobre a foto, com leve nitidez (misturar por diferença cria contorno duplo).
Depois da troca, confira se celular ou legenda não passaram a cobrir o rosto.
Plano B, rápido: MediaPipe FaceLandmarker (CPU; precisa de libegl1 e libgles2), 4 aberturas de boca e olhos fechados
conduzidos pelo volume da voz. Avise que não é sincronia por sílaba.

## 10. Estilo padrão: desenhos e cartões
Aprovado em 30/12. Sem rosto artificial e pronto em minutos.
- Título grande em 2 linhas no topo (branco + cor de destaque), trecho curto da própria copy.
- Meio: cartões com borda colorida e desenhos de linha que se formam; celular com a tela do produto; desenho a lápis se revelando.
- Embaixo: legenda de 3 palavras com a palavra falada em destaque. Flash curto em cada troca de cena (a cada 2 a 4 s).
- Fim: botão, seta e aviso legal da copy. Cores do nicho.
- Peça prints reais do produto; sem eles, marque a tela como ilustrativa.
- Modelo de código: `scripts/desenhos.js` (canvas + Playwright + ffmpeg).
