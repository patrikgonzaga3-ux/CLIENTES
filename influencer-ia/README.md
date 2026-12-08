# Influencer IA · notas de estudo

Resumo, em palavras próprias, do material da pasta "INFLUENCER IA" do Drive do Patrik
(curso "Influencer AI", módulos 02 a 06). Não é cópia do curso: são só os aprendizados e o fluxo de trabalho.

> Fonte lida em 08/12/2026: 6 arquivos (guia de início, links/prompts, 3 arquivos só com link de GPT/mapa mental e o PDF "Ferramentas").
> Os vídeos das aulas **não** estão na pasta. Só o material de apoio. O que está aqui cobre só isso.
> O PDF traz a marca "licenciado para" outra pessoa. Por isso não copiei texto, prompts completos nem dados pessoais do material.

## 1. Ideia central
Criar uma influencer digital é montar um negócio: aprender as ferramentas → criar o "produto" (a avatar)
→ otimizar e escalar → monetizar. **Defina como vai ganhar dinheiro antes de produzir conteúdo em massa**,
porque isso decide o tipo de conteúdo.

Formas de monetização citadas: produtos físicos (TikTok Shop, e-commerce), conteúdo exclusivo (assinatura,
comunidade privada), parcerias com marcas, conteúdo viral pago por visualização, venda de pacotes de fotos/vídeos.

## 2. Ferramentas e o papel de cada uma
| Ferramenta | Para quê |
|---|---|
| Pinokio | Instalador/gerenciador que roda as ferramentas abaixo no computador |
| Fooocus (Stable Diffusion) | Gerar a imagem-base da avatar |
| Wan 2.2, FramePack | Gerar vídeo a partir de imagem (local) |
| Civitai | Biblioteca de checkpoints, LoRAs e prompts de referência |
| Fal.ai | Rodar modelos treinados (LoRAs) na nuvem |
| Nano Banana | Variações e estilos a partir da imagem de referência |
| Higgsfield | Consistência do rosto e animações |
| ChatGPT (GPTs do curso) | Gerar prompts, biografia, ângulos/iluminação e prompts de vídeo (Veo 3) |

**Checkpoint × LoRA:** checkpoint é um modelo completo, treinado do zero com milhões de imagens, e define o
estilo base. LoRA é um microtreinamento aplicado por cima de um checkpoint, para fixar um rosto, estilo ou detalhe.

## 3. Fluxo de trabalho (ordem sugerida)
1. **Explorar** a plataforma por alguns dias, sem pressa por resultado.
2. **Testar cada ferramenta separada**: que resultado gera, como configurar o prompt, o que mais afeta a qualidade, como exportar e salvar.
3. **Praticar com testes simples**: trocar fundo, pose e roupa, e observar como cada ferramenta responde.
4. **Integrar**: imagem-base (Fooocus/SD) → variações (Nano Banana) → LoRA (Fal.ai) → consistência/animação (Higgsfield), com Civitai como fonte de recursos.
5. **Definir a persona**: aparência, estilo, biografia (documento próprio) e um GPT/agente treinado nela.
6. **Gerar o banco de imagens** com prompts secundários (ver seção 4).
7. **Realismo**: passar a imagem por um prompt de "pele realista" (ver seção 4).
8. **Transformar em vídeo** com um agente de prompts para Veo 3 (módulo 05).

## 4. Técnicas de prompt que o material ensina
- **Prompts secundários por ângulo × expressão.** Com a persona definida, pede-se à IA 15 prompts (3 enquadramentos × 5 expressões):
  - Enquadramentos: close-up (rosto), plano americano (meio corpo até acima dos joelhos), full body.
  - Expressões: frente neutra, perfil esquerdo, perfil direito, sorriso leve sem dentes, gargalhada.
  - Resultado: um banco de imagens da mesma avatar, com variedade e rosto consistente.
- **Persona descrita em uma linha**: inspiração de rosto + cabelo + estilo + roupa + acessórios + textura de pele (poros) + idade aparente.
  Exemplo do curso: jovem, cabelo pink, skatista, streetwear largo.
- **Anti "pele de plástico"**: com a foto de referência, pedir retrato muito realista **sem mudar traços nem proporções nem expressão**; fixar a idade;
  pedir poros, microsombras e pequenas imperfeições; roupa com tensão e dobras naturais; luz suave que realça a microtextura, mantendo cor e contraste reais.
- **Planilha de controle** de modelos e comandos: registrar qual modelo/comando gerou cada resultado bom, para repetir.
- **GPTs separados por tarefa**: um para a persona, um para ângulos e iluminação, um para prompts virais de vídeo (Veo 3).

## 5. Pendências / o que falta para virar prática
- Não tenho acesso às aulas em vídeo, só ao material de apoio. Para aprofundar (configuração do Fooocus, treino de LoRA, fluxo no Higgsfield), preciso das transcrições ou dos vídeos.
- Links do material que dependem de acesso externo (pasta de referências, planilha, biografia, os 3 GPTs, mapa mental) não foram abertos.
- O Higgsfield já está conectado aqui (ferramentas `ai_influencer_*`). Dá para testar o fluxo de criar uma persona nele quando o Patrik quiser.

## 6. Ideias de uso (sugestões, não decisões)
- Persona própria para conteúdo/anúncios de um cliente: só com o OK do Patrik, e sempre dizendo que é IA quando a plataforma exigir.
- Banco de 15 imagens por persona como pacote padrão de entrega.
