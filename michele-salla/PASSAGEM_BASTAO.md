# Michele Salla · cérebro do projeto (Desafio 7 em 7)

**Leia isto inteiro antes de responder qualquer coisa sobre a Michele.** Junto com o `CLAUDE.md` da raiz
(regras e padrão de campanha) e o `michele-salla/painel/CLAUDE.md`.

**Mantenha atualizado:**
- ao fim de cada conversa, ou quando algo mudar, edite este arquivo e dê commit/push;
- seção 7 (pendências) e seção 8 (diário).

Nada de senha, token ou dado de cliente aqui.

Última atualização: 02/12/2026.

---

## 1. Quem é quem
- **Patrik:** dono da agência; decide tudo. Desde 23/10 o Claude da nuvem cuida de tudo sozinho.
  - O "Claude do PC" (Windows) faz só a última rodada de pendências (seção 7) e depois **não mexe mais**.
- **Cliente:** Michele Salla (CNPJ 32.983.139/0001-99, Veranópolis/RS).
  - Produto: **Desafio 7 em 7**, R$ 67 ou 12x de R$ 6,89.
- **Repositório:** `patrikgonzaga3-ux/CLIENTES`, branch main. Commit com
  `git -c user.name=Claude -c user.email=noreply@anthropic.com commit`, depois `git push origin main`.

## 2. Mapa de contas e IDs
| O quê | Valor |
|---|---|
| Página de vendas (no ar) | https://michelesalla.com.br/desafio7em7-a/ · WordPress página 10264 · Elementor, versão F |
| Checkout (Greenn) | produto **199167**, oferta **1qsr9k** · `https://payfast.greenn.com.br/199167/offer/1qsr9k` |
| Portfólio do Meta (Business) | "MM Seca Barriga Mãe" · business_id **658778173061454** |
| Conta de anúncio | `[CA] Michele Salla Seca Barriga Mãe` · **act_1619523595475963** |
| **Pixel / conjunto de dados** | **991344998762063** "Pixel - Michele Salla" (único da conta; cookie primário ligado) |
| **Evento de conversão das campanhas** | **Compra (PURCHASE)** nesse pixel. Vem da Greenn (navegador + API de conversões) |
| Página do Facebook | "Michele Salla PAB" · **262689970269678** (final 9678) |
| Instagram | **@michelesalla** · **17841465706978287** (ligado à conta de anúncio em 23/10) |
| Usuário do sistema (token do painel) | "Paineldelucro" · 61595833678500 · só "Ver desempenho" na conta · fica na BM **"MM Seca Barriga Mãe" (1343252016358384)** |
| App do token | **PAINEL DE LUCRO MICHELE** · 1662092225703327 · BM "MM Seca Barriga Mãe" (criado pela Michele em 23/10) |
| Outra BM da Michele | "BM 01 Matriz - Michele Seca Barriga" · 658778173061454 (sem apps) |
| Painel de Lucro | https://painel.michelesalla.com.br/painel · código em `michele-salla/painel/` |
| Banco do painel | Supabase "patrikgonzaga3-ux's Project" · ref **jratrlmlvguxtwevgzfc** (conector Supabase_Clientes) |
| Hospedagem do painel | Vercel, time **"Ptk midias"** (o conector Vercel desta sessão ainda NÃO vê esse time) |
| Domínio | TurboCloud (cPanel pelo botão "Logar no cPanel"). DNS só com o Patrik |
| Webhook da Greenn | `https://painel.michelesalla.com.br/api/webhook/greenn?token=<WEBHOOK_TOKEN da Vercel>` |

## 3. Como o rastreio funciona (fluxo)
```
Anúncio (UTM: utm_source=FB, utm_medium={{placement}}, utm_campaign={{campaign.name}},
         utm_content={{ad.name}}, utm_term={{adset.id}})
  → Página michelesalla.com.br/desafio7em7-a
      · PixelYourSite: PageView (navegador + API de conversões)
      · widget do rodapé: CliqueComprar (1x por visita, 67 BRL) — michele-salla/desafio-7em7/rastreio/initiate-checkout.js
      · rastreio.js do painel (instalado 23/10, data-checkout="sim"): tempo por bloco, rolagem, cliques, tempo até comprar → pl_comportamento
  → Checkout Greenn (payfast.greenn.com.br)
      · pixel da Greenn: ViewContent, AddToCart, InitiateCheckout, AddPaymentInfo, **Purchase** (navegador + API de conversões)
      · webhook da Greenn → painel (/api/webhook/greenn) → pl_eventos → pl_compras
```
- A página **não** manda InitiateCheckout (decisão do Patrik em 23/10: o oficial é o da Greenn).
- **GTM não resolve a compra:** a compra acontece no domínio da Greenn, então quem manda o Purchase é a Greenn.
  GTM só mudaria como a página manda PageView/CliqueComprar, que já funcionam.
- Um produto da **Hotmart** da Michele também manda eventos para esse pixel (pay.hotmart.com).

## 4. O que o painel mostra e de onde vem
| Aba / dado | Fonte | Situação em 23/10 |
|---|---|---|
| Lucro, meta do mês, dia a dia, por gateway, por produto, mês a mês | webhook Greenn (`pl_compras`) − custos (`pl_gastos_painel`) − gasto Meta | vendas OK; gasto Meta **vazio** (sem token) |
| Anúncios · funil 3x | Meta (`pl_meta_conjuntos`, `pl_meta_anuncios`): gasto, cliques, IC, compras | **vazio até ter META_ACCESS_TOKEN** |
| Página (tempo de bloco, rolagem, cliques, tempo até comprar) | `rastreio.js` → `pl_comportamento` | **vazio: linha não instalada na página** |
| Recuperar vendas | PIX/boleto gerado, recusada e abandono do webhook (`pl_abandonos`) | depende do webhook mandar esses eventos |
| Ajustes | `pl_ajustes` + `pl_gastos_painel` (tudo editável) | 10 custos lançados |
| Acessos | `pl_usuarios`, `pl_convites` | admin + 1 convidada OK |
| Fontes | `pl_fontes` | mostra a última leitura de cada fonte |

- **Funil 3x** (ticket R$ 67): custo por clique ≤ 4% (R$ 2,68), por checkout ≤ 23% (R$ 15,41), por compra ≤ 45% (R$ 30,15).
- **Atualização:**
  - robô Supabase `painel-robos-hora` (pg_cron, minuto 7 de cada hora), criado em 23/10.
    Lê a senha `cron_secret` do Vault. **Sem a senha ele recebe 401.**
  - reserva: cron da Vercel 1x/dia às 09:00 UTC, mais o botão "Atualizar".
- **Status da Greenn que o painel entende:**
  - aprovada (paid);
  - aguardando (waiting_payment, pix_created, billet…);
  - recusada (refused);
  - reembolsada (refunded);
  - chargeback;
  - abandono (lead/checkout abandonado).
- **Compra de teste:** cadastrar o e-mail em `pl_emails_teste` antes, para não contar como venda.

## 5. Receita: subir uma campanha (padrão do Patrik)
Ferramentas Meta Ads (MCP), conta 1619523595475963.

**Campanha:**
- `ads_create_campaign`: objetivo OUTCOME_SALES; ABO (sem orçamento na campanha); nome `PTK - <dd/mm do início> - <NOME>`.

**Conjunto, um por criativo** (`ads_create_ad_set`):
- billing_event IMPRESSIONS; optimization_goal OFFSITE_CONVERSIONS; destination_type WEBSITE;
- promoted_object `{"pixel_id":"991344998762063","custom_event_type":"PURCHASE"}`;
- daily_budget = 45% da oferta em centavos (R$ 67 → 3015); bid_strategy LOWEST_COST_WITHOUT_CAP;
- start_time com -03:00;
- targeting `{"geo_locations":{"countries":["BR"]},"age_min":30,"age_max":55,"genders":[2]}`
  (o Meta grava Advantage+ com idade 30–55 como sugestão);
- nome `CONJ - ADV+ - <criativo>`.

**Criativo** (`ads_create_creative`):
- page_id 262689970269678; instagram_user_id 17841465706978287; video_id + miniatura (image_url = `picture` do vídeo);
- **sem message e sem headline**; call_to_action LEARN_MORE;
- link_url `https://michelesalla.com.br/desafio7em7-a/?utm_source=FB&utm_medium={{placement}}&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_term={{adset.id}}`.

**Anúncio** (`ads_create_ad`): nome = nome do criativo.

**Ligar:**
- tudo criado PAUSADO;
- mostrar a estrutura inteira ao Patrik (nomes, verba, público, criativos);
- só ativar com o OK dele.

Os vídeos precisam estar **na conta de anúncio** (`ads_get_ad_videos`). A biblioteca do portfólio
("Business creatives") não aparece para a ferramenta. Para subir por URL, o link precisa ser público e direto.

## 6. Campanha atual
`PTK - 26/10 - ABO TESTE DE CRIATIVO` (120252298837110047), tudo **PAUSADO**. Início 26/10 às 00:03.
Criada por completo em 23/10. **Ligar só com o OK do Patrik** (`ads_activate_entity` na campanha, nos conjuntos e nos anúncios).

| Conjunto | ID conjunto | Anúncio (ID) | Criativo | Vídeo (ID) | Original no Drive |
|---|---|---|---|---|---|
| CONJ - ADV+ - M 1 | 120252298841550047 | M 1 (120252299554780047) | 996185936071196 | 1004045772726853 | Katy (1:21) |
| CONJ - ADV+ - M 2 | 120252298848880047 | M 2 (120252299555350047) | 1152046750598417 | 2631542297279859 | Óculos |
| CONJ - ADV+ - M 3 | 120252298849850047 | M 3 (120252299558480047) | 1864492678303572 | 1636535638121939 | Vestido |
| CONJ - ADV+ - M 4 | 120252298850690047 | M 4 (120252299560310047) | 4738161556508362 | 1584415789578266 | Conversa |
| CONJ - ADV+ - M 5 | 120252298852060047 | M 5 (120252299561400047) | 1549012913914500 | 1639483727920671 | Piscina |

Em todos os anúncios:
- página 262689970269678 e Instagram 17841465706978287;
- sem texto, botão "Saiba mais";
- link da página com os UTM do padrão.

**Capas:** `https://painel.michelesalla.com.br/capas/mN.jpg` (pasta `michele-salla/painel/public/capas/`, 1º quadro de cada vídeo).

**Como os vídeos foram subidos:** pela URL direta do Drive da Michele, pasta "Criativos" 1Q8X3HZl8SAP7EiSQLyussp2FCDXI4fmL,
que já tem link público: `https://drive.usercontent.google.com/download?id=<ID>&export=download&confirm=t`.
Os M da pasta "MICHELE LOW" são esses mesmos vídeos. Mapa conferido pelos quadros e pelas durações.

**Painel publica sozinho:** todo push na main do CLIENTES gera deploy na Vercel ("Ptk midias") em ~1 min.

## 7. Pendências (na ordem)
00000000. **(02/12 tarde) Decisões do Patrik para o Quiz Cinturão:** (a) qual capa testar contra a atual (C, B ou D); (b) se monto a variante "promessa 1 completa"
   (capa + tela 6 + prova + canetinha + oferta com número) em teste 50/50 (slug `cinturao-p1o` × `cinturao-p2o`); (c) garantia: fica em 7 dias?; (d) estrelas:
   manter com "5 mil alunas" ou existe nota real?; (e) **capa igual à da Millena**: quer o visual escuro em pôster? Então preciso de arte (foto de academia da Michele
   ou pôster) e de 5 fotos de alunas autorizadas para os avatares; (f) a Michele mandar uma história real de aluna e depoimentos.
0000000. **(02/12) Quiz Cinturão:** (a) Michele revisar os 2 textos de perfil novos; (b) decidir a tela de contato (onde guardar, privacidade); (c) quando
   o Patrik quiser anunciar, montar a campanha no padrão e mostrar a estrutura para o OK (nada foi criado); (d) comparar com o Quiz Corpo Diva no painel
   depois de ter volume (30 cliques por criativo).
000000. **(30/11) Teste PTK - 25/11 (Corpo Diva) analisado; falta decidir o próximo passo (Patrik):**
   (a) quebra por posicionamento e público no Meta (não feita: o CPM de R$ 187 a R$ 207 é o ponto a explicar);
   (b) conferir se a página/quiz perde gente entre o clique e o carregamento (44 cliques, 29 páginas carregadas);
   (c) se relançar: concentrar a verba nos criativos 03 e 04 e na capa p1, com volume para pelo menos 30 cliques por criativo;
   (d) a venda de 24/11 no painel (R$ 47, cartão, utm_campaign e sck aleatórios) parece o teste de exemplo da Greenn: ainda **não**
   foi marcada como teste em `pl_emails_teste`. Conferir antes de contar como venda real.
00000. **(24/11) Checkout CORPO DE DIVA (206594/offer/Zq5HyF, R$ 47, 12x R$ 4,83) NO AR** nos quizzes Corpo Diva e /desafio7/
   (PR #2 mesclado, commit 740a69d). Junto foram: copy do Corpo Diva pelo Hard Copy (HC-05: prova "mais de 5 mil alunas",
   CONFIRMADO pelo Patrik; objeção; "Parece a mesma pessoa?"; ponte; bônus especial Cintura Ativa; filtro), capa 3 com promessa direta
   (sorteio de 6 variantes, painel corpodiva-p3i/-p3o) e P2 "barriga durinha e a calça de antes fechando de novo".
   **Falta:** (a) Patrik configurar no produto 206594 da Greenn o pixel 991344998762063 + API de conversões e o webhook do painel
   (o checkout veio sem pixel; ele vai ajustar); depois, conferir um Purchase no pixel. (b) Página 10264 do Desafio (WordPress)
   ficou com o link antigo E1YMM7 de propósito: não vai ser usada agora (Patrik, 24/11). Se voltar, trocar os 3 botões
   (os arquivos A–F já têm o link novo). A VSL da P2 ainda fala "corpo durinho".
   **Webhook (24/11):** token novo gerado no banco (Vault `webhook_token`, sha256 em `pl_segredos` chave 'webhook'); o webhook aceita
   ele OU o WEBHOOK_TOKEN da Vercel. A aba **Fontes** do painel mostra o endereço pronto para colar na Greenn (produto 206594).
0000. **(19/11) Universo Diva (página 8926, michelesalla.com.br/universo-diva/) · preço novo ESPERANDO OK do Patrik:** trocar os 5 botões
   de `pay.hotmart.com/T104321502Q` para `pay.hotmart.com/E107866373U?off=w5xxm4uy` (produto "UNIVERSO DIVA 3.0", conferido no checkout
   em reais: R$ 497 à vista ou 12x de R$ 41,42, total R$ 497,04) e a caixa de preço (widgets aac737d "12x de R$ 103,11" → "12x de R$ 41,42"
   e cd8e483 "ou R$ 997,00 à vista" → "ou R$ 497,00 à vista"). Botões: 37785db, ae29b79, 6e32419, 06535bb, 581c767. Ancoragem "TOTAL =
   3.482,00" fica; decidir se o bônus "Ritual Diário da Diva R$ 497,00" muda. Erros de digitação vistos: "Ao logo do ano teremos inumenros"
   e "primeiros resultado"; carrossel de alunas apareceu vazio no celular. Cópia de segurança do Elementor da página feita antes de mexer
   (scratchpad da sessão de 19/11, não versionada: fazer outra antes de gravar).
   **Acesso ao WordPress na nuvem (19/11):** senha de aplicativo do usuário michelesalla (administrador) salva como segredo de rede do
   ambiente "Fábrica de Conteúdo IA" para michelesalla.com.br; o proxy injeta. Rodar o script com valores de mentira:
   `WP_URL=https://michelesalla.com.br WP_USUARIO=proxy-injected WP_SENHA_APP=proxy-injected python3 tools/wp_michele.py teste`.
000. **(17/11) Quiz Protocolo Corpo Diva NO AR (Patrik: "pode subir, mantém os 18 kg") em https://quiz.michelesalla.com.br/corpodiva/:** `michele-salla/quiz-corpo-diva/`
   (textos em `corpodiva.js`, motor compartilhado `quiz/motor.js`), endereço depois de subir `quiz.michelesalla.com.br/corpodiva/`.
   É o Desafio 7 em 7 com outro nome (Patrik: "mantém o checkout": E1YMM7, R$ 47). Capa 1 "Perca de uma vez por todas a barriga
   indesejada até o verão" + "até 18 kg nos próximos 30 dias"; capa 2 "Emagreça e fique com o corpo durinho antes do verão chegar".
   Teste da VSL: `?v=i` vídeo na capa (modelo Dr. Márcio), `?v=o` vídeo no topo da oferta, sem `?v=` sorteia 50/50; painel na aba
   **Quiz Corpo Diva** (corpodiva-p1i/-p1o/-p2i/-p2o). Roteiro da VSL (blocos 1–5 + final A capa / final B oferta):
   `quiz-corpo-diva/VSL_CORPO_DIVA.md`. **Falta:** Michele gravar os 2 finais e confirmar o bloco 4; links dos MP4 em `QUIZ.vsl.src`;
   3 depoimentos; Patrik montar o conjunto de teste
   **19/11:** a Michele gravou os blocos (12 vídeos no Drive) e as 4 VSLs ficaram prontas (capa p1/p2 ~1 min 30, oferta p1/p2 ~3 min 40,
   ordem do Ladeira/VVV, p2 sem os 18 kg). **Falta o OK do Patrik:** hospedar (VTurb?), `QUIZ.vsl.src` por promessa e as propostas de copy
   (R$ 1,57/dia e "menos que um cafezinho", título da oferta p2, riscado da canetinha, "meta de 14 kg", ordem dos 3 sabotadores, capa ?p=3).
   Antes e depois novos da Michele (pasta do Drive de 19/11) já no ar; ficaram de fora a foto "2020/2024" (resultado de anos) e a do espelho; (links ?p=1|2&v=i|o). Página final = `oferta.v4` (agressiva: faixa "faltam N dias
   para o verão", meta em kg no topo, "você NÃO precisa de", canetinha × Protocolo, 3 sabotadores, duas opções, botão fixo); `v4: null` volta à v3.
00. **(13/11) Quiz pilates modelado no NovaMente, na branch `claude/wizardly-mayer-043j6t` (NÃO está no ar):** capa com a foto real da
   Michele, selos e idade em botões de texto (45 a 54 primeiro); "% concluído"; altura, peso e peso desejado (telas 12–14); compromisso
   (18); nome (21); resultado com o nome, o IMC e os "dois caminhos". Painel: telas 01–24, oferta = 24. **Falta:** OK do Patrik para
   mesclar na main (vai ao ar sozinho) e a Michele revisar os textos novos (IMC, dois caminhos, compromisso). Cupom/preço riscado:
   esperando o Patrik escolher a proposta (regra de pagamento). A página de revisão (`quiz-pilates/revisao/`) ainda não tem as telas novas.
   09/11–12/11 da campanha PTK - 09/11: R$ 483,77, 2 vendas pelo anúncio (R$ 62,44 líquidos); a venda de 08/11 foi teste.
   12/11: conjunto MS 09 · Tempo por dia pausado a pedido do Patrik (R$ 50,31 sem clique em comprar).
   13/11: capa 6 "Acabe com as dores e emagreça depois dos 45…" (modelada na Lays Trancoso, pilates 50+) na branch, fora do sorteio
   (`QUIZ.sorteio = ['5']`, abre só com ?p=6). Falta: Michele confirmar a promessa e o Patrik decidir o conjunto de teste.
   Lado a lado da oferta da Lays × a nossa: https://claude.ai/artifact/48La865xMwcnZkhEGZHKHW (preço antes do 1º botão,
   depoimentos em texto, mockup das aulas, "feito para quem tem…", professora em destaque).
   13/11 06h11: conjuntos MS 01 e MS 08 pausados (não pelo Claude). Ativos: MS 02 e MS 05.
   13/11 (tarde): na branch, a oferta nova `oferta.v3` (modelo Lays: título de resultado, preço antes do 1º botão, caixa de preço
   5x, "tudo que você recebe" com mockup, "é pra você que…" marcando as respostas, professora grande, garantia e 4 perguntas)
   e a capa ajustada (foto 150 px, faixa amarela de público, "no final, você recebe o seu plano grátis", idade cabe em 360×640).
   Mesmo preço e mesmo link da Hotmart. Desligar: `oferta.v3: null` volta para a v2. Depoimentos: vazio até a Michele mandar.
   Tela 1 (capa 5, 11→13/11): 46 visitas, 39% passam; das 28 que saem, 12 saem em até 3 s e 18 sem rolar; feed 48%, stories 29%.
0. **(08/11) Campanha do pilates LIGADA** pelo Patrik ("ativa"): campanha, 8 conjuntos e 8 anúncios ACTIVE, entrega a partir
   de 09/11 00:03. Acompanhar no painel (aba Quiz Pilates e Anúncios) e conferir o CliqueComprar no pixel no 1º dia.
   09/11 05h: Patrik decidiu mandar os 8 anúncios para o link único com sorteio (20% por promessa, sem ?p=) e vai trocar
   ele mesmo no Gerenciador. Criados 8 criativos "MS NN - ... - SORTEIO" com esse link (não usados em anúncio; podem servir
   se for preciso trocar por API: criar anúncio novo no conjunto e pausar o antigo, porque anúncio no ar não troca criativo).
   Em aberto (decisão do Patrik): tela de contato no quiz (e-mail/WhatsApp de quem não compra) e 1–2 conjuntos com o link
   sem `?p=` para comparar só as capas (a capa 3 "Sem estúdio" não tem anúncio).
1. **Compra não chegou nem no Meta nem no painel.**
   - A compra de teste de 23/10 chegou até o AddPaymentInfo (~11h); depois disso não veio nada:
     nem Purchase no pixel, nem aviso no webhook (nem "aguardando").
   - Os dois mudos ao mesmo tempo indicam: compra não aprovada, OU webhook/pixel da Greenn sem o produto 199167
     ou sem os eventos certos.
   - Até 23/10 o webhook só recebeu o teste de exemplo da Greenn (transação "100", R$ 397, oferta "FiBR18"),
     marcado como teste.
   - **Para fechar:** uma compra aprovada (PIX pago) com e-mail em `pl_emails_teste`, e conferir as duas pontas.
2. ~~Vídeos e anúncios~~ FEITO em 23/10 (seção 6). Falta só o OK do Patrik para ligar.
3. **Instalar o rastreio do painel na página** — Patrik escolheu **COM data-checkout** (23/10).
   - Já está no gerador (`gerar_elementor.py`, widget do rodapé junto do CliqueComprar) e nos JSONs A–F.
   - **Falta só gravar na página 10264:** `python tools/wp_michele.py atualizar-pagina --id 10264 --versao F`
     (a gravação pelo PC foi barrada pela permissão automática do Claude Code). Depois: `conferir` tem que dar 9 OK.
   - A última gravação manual da página (23/10 11:28) veio deste gerador; regravar a F não perde nada.
4. **Token do Meta no painel:** (23/10: app JÁ CRIADO — PAINEL DE LUCRO MICHELE 1662092225703327, na BM 1343252016358384.
   Falta: Configurações > Apps > o app > Atribuir pessoas > marcar "Paineldelucro (System user)" > Controle total >
   Atribuir; depois Usuários do sistema > Paineldelucro > Gerar token (app PAINEL DE LUCRO MICHELE, ads_read, Nunca expira).
   O Claude do PC foi barrado na atribuição pela permissão automática.)
   - 23/10 noite: Patrik ligou o app ao Paineldelucro (Controle total). Na Vercel já existem META_AD_ACCOUNT_ID e
     CRON_SECRET, mas **ainda não existe META_ACCESS_TOKEN** (pl_fontes "meta": falta META_ACCESS_TOKEN).
   - Conferido de novo às 18:10 de 23/10: Vault já tem `cron_secret`; Vercel segue SEM META_ACCESS_TOKEN (6 variáveis,
     nenhuma compartilhada); página ainda SEM rastreio.js (conferir: 8 OK, falta 1); webhook sem evento novo.
   - **18:27 de 23/10: META_ACCESS_TOKEN na Vercel + redeploy → pl_fontes "meta" OK** (conta 1619523595475963 lida;
     0 linhas porque a campanha está pausada). Item 4 FEITO.
   - **18:35 de 23/10: página 10264 regravada pelo Patrik (versão F com rastreio.js COM data-checkout).
     `conferir` = 9 OK; 1 visita de teste (utm_source=teste-claude, logada como admin) chegou em pl_comportamento.** Item 3 FEITO.
   - Ainda falta: um aviso novo da Greenn no webhook (teste pelo ícone de raio do evento de venda paga).
   - Michele cria o app "Painel de Lucro Michele" no portfólio.
   - O app entra no usuário do sistema "Paineldelucro" e gera um token ads_read sem validade.
   - O token vai para META_ACCESS_TOKEN na Vercel; também META_AD_ACCOUNT_ID=1619523595475963. Depois, redeploy.
5. ~~Senha do robô~~ FEITO em 23/10:
   - a senha foi gerada dentro do Supabase e está só no Vault (`cron_secret`); o sha256 dela está em `pl_segredos` (chave 'cron');
   - `/api/cron` aceita o CRON_SECRET da Vercel OU essa senha;
   - teste: 200 (Meta "não configurado" até ter o token; planilha não é usada, os custos vêm de Ajustes).
6. **Acesso do Claude da nuvem a tudo** (para não depender mais do PC):
   - variáveis do ambiente `WP_URL`, `WP_USUARIO`, `WP_SENHA_APP` (o `tools/wp_michele.py` já lê do ambiente);
   - conector Vercel com o time "Ptk midias";
   - (opcional) token da Greenn da Michele.
7. Confirmar na Greenn: oferta 1qsr9k aprovada (não "Em análise") e conta bancária da Michele cadastrada.
8. Depois:
   - webhook da Hotmart;
   - importar vendas antigas;
   - aba Fontes mostrar que os custos vêm de Ajustes;
   - verificação do domínio michelesalla.com.br no Meta.

9. **Quiz Diva (03/11):** Michele dizer a idade (capa 1 e gancho 2), aprovar promessas e perfis e gravar os ganchos;
   Patrik dar OK no quiz e na oferta, escolher onde o quiz fica (WordPress em rascunho ou endereço próprio) e na campanha.
   Rastreio LIGADO (03/11): aba **Quiz Diva** em https://painel.michelesalla.com.br/painel/quiz (telas 01–22 = blocos; quiz-p1..p5 = páginas).

## 8. Diário
- **02/12 (tarde) · Capa nova do Quiz Cinturão, relatório e análise do Hard Copy** (PR #10, commit 9bfad28):
  - **Capa com foto, benefícios e estrelas** no ar (`QUIZ.capa.banner` no `quiz/motor.js`, só liga no Cinturão): foto da Michele em cartão roxo ao lado de 3
    benefícios, 5 estrelas com "Mais de 5 mil alunas já treinaram com a Michele" (número confirmado; **não é nota de avaliação**) e botão. Sem avatares de alunas
    (faltam fotos autorizadas). **Ainda não é igual à da Millena**: a dela é fundo preto, pôster único com o nome do produto e "+77.814 avaliações" com 5 rostos;
    a nossa segue o visual claro e roxo da Michele. O Patrik pediu "igual"; falta ele dizer se quer o visual escuro e em pôster (precisa de arte nova e de fotos de alunas).
  - **Relatório das 20 telas até o checkout + análise pelo Hard Copy** entregues no chat (arquivo no scratchpad da sessão, não versionado). Conclusão: a oferta já
    segue quase toda a página-modelo HC-05; o fraco são as telas 1 a 7 (sem número, prazo, quebra de crença, inimigo em comum; o mecanismo só entra na oferta).
    Propostas só com texto já aprovado: capas **C** (recomendada: "o problema não é você" + 18 kg em 30 dias), **B** (5 mil alunas + 18 kg) e **D** (abdominal nenhum);
    mecanismo na tela 6; prova "Parece a mesma pessoa?"; pergunta da canetinha de volta; oferta na versão com número (promessa 1 + VSL OFERTA 1 v2).
    **Nada disso foi aplicado.** Teste sempre 50/50, uma mudança por vez (lição do 21D, 25/11).
  - **Regra de trabalho (Patrik, 02/12): sempre que ele pedir para "ver" algo, mandar IMAGEM** (captura em celular 390 × 844), não só texto.
- **02/12 · Quiz Cinturão NO AR** (Patrik: "Usa o Corpo Diva e pode implementar o quiz"; PR #8, commit ecf19b7): `https://quiz.michelesalla.com.br/cinturao/`.
  Estrutura copiada de um quiz de referência de outro nicho (só a ordem e a lógica; textos, fotos e identidade são da Michele): 20 telas, uma
  ramificação (tela 5, "como a barriga fica ao longo do dia" → resultado em 3 versões que voltam à mesma pergunta), oferta do Protocolo Corpo Diva
  (a mesma v4 aprovada, R$ 47, checkout 206594, garantia de 7 dias, VSL OFERTA 2 v2). Pasta `michele-salla/quiz-cinturao/`; novo tipo de tela `ramo`
  no `quiz/motor.js` (aditivo); rewrites no `vercel.json`; aba **Quiz Cinturão** no painel (slug `cinturao-p2o`). Testado nos 3 caminhos no celular
  (local e no ar), sem erro; o link de compra sai com `sck=cinturao-p2o`. **Não está ligado a nenhum anúncio.** Deixei de fora a tela de contato
  (nome e WhatsApp): precisa de destino para guardar o dado e texto de privacidade; entrou só a tela de nome, que fica no aparelho.
  Os textos dos perfis "a barriga que não baixa" e "a barriga sem firmeza" são meus, a partir de frases já aprovadas: a Michele precisa revisar.
  Estudo e roteiro do quiz de referência (relatório tela a tela, fluxo, campanhas da Millena que usam o quiz de referência) foram entregues no chat.
  **Observação (02/12, a pedido do Patrik):** o relatório tela a tela do Quiz Cinturão e a análise pelo Hard Copy (HC-03 a HC-05) para deixar a
  promessa mais agressiva foram entregues no chat. **Nada foi alterado no quiz por causa disso: aguardando o OK do Patrik.** Lição do 21D (25/11): o modelo
  Hard Copy não ganhou do anterior no teste 50/50 (2 × 4 vendas), então promessa mais forte entra como teste 50/50, uma mudança por vez, e o anúncio continua seguro.
- **30/11 · Análise do teste PTK - 25/11 - ABO TESTE DE CRIATIVO (Corpo Diva)** (campanha 120252843348870047, PAUSADA; só os
  criativos 01 a 05 gastaram, 06 a 10 ficaram em R$ 0). Dados do Meta (25 a 30/11) e do painel, sem mexer em nada:
  - Total: R$ 326,02, 44 cliques no link, 29 páginas carregadas, 3 inícios de checkout, 1 compra (R$ 47, líquido R$ 43,65) = R$ 326 por
    compra (teto do funil 3x em R$ 47: cerca de R$ 21). A compra veio do CRIATIVO 01 pela capa corpodiva-p1i; painel e Meta batem.
  - Por criativo (gasto, cliques, custo por clique): 03 (R$ 68,90, 12, R$ 5,74), 04 (R$ 61,97, 11, R$ 5,63), 05 (R$ 67,09, 8, R$ 8,39),
    01 (R$ 61,66, 7, R$ 8,81), 02 (R$ 66,40, 6, R$ 11,07). CPM de R$ 187 a R$ 207; teto de clique do funil, cerca de R$ 1,88.
  - Amostra pequena (6 a 12 cliques por criativo): a única compra não prova que o 01 é o melhor; o sinal mais firme é o custo por clique.
  - Painel (visitas desde 25/11): 1 a 4 visitas por combinação de capa e criativo; p1 ficou 60 a 200 s ativo e rolou 50 a 75%;
    saídas em menos de 5 s aparecem mais nas capas p2 e p3.
  - Vendas Greenn no painel: 24/11 parece teste de exemplo da Greenn; 26/11 (R$ 47, PIX) veio sem UTM nem sck, ou seja, de fora do anúncio.
  - Não analisado: posicionamento, público e velocidade da página.
- **30/11 · Painel da Michele: aba "Links Corpo Diva"** (`/painel/links`, pedido do Patrik: "preciso que no painel esteja os links das
  páginas dela" e "separa só do corpo diva"). Lista escrita à mão em `GRUPOS` (`app/painel/links/page.tsx`): link do sorteio, as 6
  versões (?p=1..3 e ?v=i|o) e o checkout CORPO DE DIVA (só consulta). PR #5 mesclado (bb9e3b2), deploy da Vercel OK. Links montados a
  partir deste arquivo e do `vercel.json`; não abri cada um nem entrei logada para ver a aba.
- **24/11 · Checkout CORPO DE DIVA em tudo:** mesmo preço e garantia de 7 dias do E1YMM7, outro produto (206594, "CORPO DE DIVA — 30 DIAS").
  Nenhuma campanha ativa na conta 1619523595475963 no dia da troca. FAQ do Corpo Diva: "O acesso chega por e-mail com o nome CORPO DE DIVA";
  rodapé sem "conteúdo do Desafio 7 em 7". Patrik confirmou que a área de membros tem o mesmo material do Desafio.
  Depois: Hard Copy (itens 1 a 6), capa 3 e P2 nova aprovados e no ar. Daqui, o push direto na main é barrado pela trava do modo
  automático: o caminho é mesclar o PR pelo GitHub depois do OK do Patrik.
- **19/11 (noite) · Corpo Diva pronto para o teste** (Patrik: "pode executar todos os 3"):
  - VSLs no ar pelo VTurb (conta 9406f62d…): capa p1 6aff3a8e607bd33518f1f5a6, capa p2 6aff3a871750c92b3ebec505, oferta p1 v2
    6aff42eac60b8cda78ebcccc, oferta p2 v2 6aff43919dd4ab1ca5cc7b29 (ofertas sem "1,57 por dia"). `motor.js` monta o player quando
    `src = 'vturb:<id>'`; `QUIZ.vsl.src` é por promessa. Retenção da VSL agora fica no VTurb (o Clarity só via o `<video>` antigo).
  - Copy pelo Ladeira (itens A a H): capas com premissa na 1ª frase, meta sem número, título da oferta e "duas opções" por promessa,
    âncora sem riscado, conta sem "cafezinho", 3 sabotadores antes da conta.
  - Pitch (só no painel do VTurb): oferta p1 2:25 ("O seu plano já está pronto"), preço 2:58; oferta p2 2:22 e 2:54.
  - Link do teste: `https://quiz.michelesalla.com.br/corpodiva/` sem ?p e ?v (25% por variante, conferido em 400 aparelhos).
  - Pixel conferido no Meta: PageView do quiz todo dia, CliqueComprar, ViewContent/AddToCart/InitiateCheckout da Greenn. Falta
    ver um Purchase (compra de teste com e-mail em `pl_emails_teste`).
  - PDF para a Michele gravar 15 criativos (5 ganchos, 5 corpos, 5 CTAs, pelo Ladeira): fora do repositório (sessão de 19/11).
- **19/11 · Antes e depois novos no Corpo Diva** (Patrik mandou a pasta do Drive e "pode subir"): fotos de alunas da Michele, com rosto e
  foto de perfil desfocados e o tronco recortado onde aparecia um colar com nome (`quiz-corpo-diva/img/ad-n2`, `ad-n3g`, `ad-n4`, `ad-n5`).
  Capa `v=o`: sai a ilustração de IA (`hero-antes-depois-avatar.webp`), entra `ad-n4`. Oferta v4: topo `ad-n4` e galeria ad-n2, ad-n5,
  ad-n3g, ad-4, ad-1, ad-3. Legenda virou "Alunas da Michele. Os resultados variam…" (não se sabe se as novas são do Desafio 7 em 7).
  Não subiram: a do print "2020/2024" (anos de resultado ao lado de "em até 30 dias") e a do espelho (cortaria na grade quadrada).
- **19/11 · VSL v4 (estilo Ladeira) em RASCUNHO:** `quiz-corpo-diva/VSL_CORPO_DIVA_v4_ladeira_RASCUNHO.md` (mesma estrutura e promessas
  da v3, com "Ah, Michele, mas…" quebrando objeções, a cinta como comparação, a conta do cafezinho e garantia sem letra miúda). O Patrik
  pediu para parar ("esquece") antes de ver; a v3 continua sendo a oficial (PDFs enviados). Quiz e oferta NÃO foram revisados no estilo Ladeira.
  Universo Diva: acesso ao WordPress ok, preço novo mapeado e esperando OK (pendência 0000).
- **17/11 (noite) · Revisão de nomes** (Patrik: "revisa se tá batendo método, nome"): Método Cinturão Diva entrou também na tela
  "meta possível", no compromisso, no "montando o plano", nos 5 perfis, no medo "tempo", nos dois caminhos e no "duas opções";
  capa 1 agora diz "até 18 kg de gordura em até 30 dias" (igual à VSL e à oferta). PDF para a Michele (resumo, links, telas e roteiro):
  `quiz-corpo-diva/Protocolo_Corpo_Diva_Michele.pdf`.
- **17/11 (noite) · VSL v3** (Patrik: "até o 5 tá bom… não vamos prometer centímetros… até 18 kg de gordura em até 30 dias com o
  Cinturão Diva"): blocos 6, 7 e finais refeitos com essa promessa única; **Método Cinturão Diva aprovado**; oferta v4 com o nome do
  método no título, nos 3 sabotadores e no que recebe.
- **17/11 (noite) · VSL v2** (Patrik: "tá sem emoção… sem promessa forte, sem método… ela grava e você edita com emoção, trilha e
  imagens"): roteiro reescrito com 3 ganchos para testar, "não é normal", os 3 sabotadores em ciclo, **Método Cinturão Diva** (nome novo,
  falta o OK), linha do tempo (até 7 cm em 7 dias · até 18 kg em 30 dias), futuro e garantia falada. Duas edições: capa ~75 s e oferta
  ~2 min 30. PDF para a Michele: `quiz-corpo-diva/Roteiro_VSL_Protocolo_Corpo_Diva.pdf`. Edição (trilha, imagens, legenda) fica comigo.
- **17/11 (tarde) · Corpo Diva no ar** (Patrik: "pode subir, mantém os 18 kg e na última tela… pode ser mais agressivo"): oferta v4,
  "Leva cerca de 3 minutos" na capa, FAQ "Com que nome chega o acesso?" (chega como Desafio 7 em 7), 18 kg no final A da VSL.
- **17/11 · Quiz Protocolo Corpo Diva** (Patrik mandou o quiz do Dr. Márcio Martins, inlead.digital/dr-marcio-teste-capa, a VSL do
  Acelerador de Metabolismo, saudediaria.app.br, e o vídeo do TrincaFit Pro): Dr. Márcio = VSL de 71 s na capa ("me dá 60 segundos",
  quiz como diagnóstico, até 10 kg em 20 dias), 23 telas (nome, idade, corpo hoje, corpo dos sonhos, peso afeta, já tentou, canetinha,
  quilos, "sua meta é possível", "se nada mudar", WhatsApp, antes e depois) e VSL de 86 s antes da oferta (app de R$ 77/mês a R$ 367/ano,
  7 dias). Acelerador = VSL de 15 min 28 s sem quiz, oferta abre aos 11:05 (3 vilões do metabolismo, R$ 39,90/mês no anual, Hotmart,
  garantia de 15 dias + condicional de 10 semanas). Feito: quiz de 27 telas, motor com VSL (capa/oferta, 1 vídeo por posição, eventos
  vsl_play/25/50/75/100 no Clarity), tela `texto`, `feitoLista`/`tem` genéricos na oferta v3, aba no painel. Quizzes Diva e Pilates
  testados com o motor novo: mesmo caminho e mesmo sck. Transcrições e prints no scratchpad da sessão (não versionados).
- **13/11 (noite) · NO AR (Patrik: "pode subir"):** capa ajustada, oferta v3, IMC, nome, dois caminhos e capa 6 (só ?p=6), commit
  3e073a9 na main. Depois, a pedido dele, NA BRANCH (falta o OK para subir): antes e depois da pasta "Antes e depois" da Michele
  (Drive 1K6Naw7ThwmREtrTUt9bNZhGZJbjYWVfm; 4 fotos sem rosto, nome, telefone ou kg: `img/ad-1..4.webp`; legenda "Alunas do Desafio
  7 em 7 da Michele", porque os prints são do Desafio) no topo e na prova da oferta; e a imagem "O Pilates em Casa é pra quem…"
  com 6 balões de dores e ruminações (mulher ilustrativa gerada no Gravyx, `img/mulher-baloes.webp`), destacando o que a pessoa
  marcou. Fora: prints com nome e telefone de aluna e os com "-10cm/12kg", "-4kgs", "78kg/61kg".
  Revisão (13/11, comparativo antes × agora): corrigidos "seu plano está pronto" repetido (oferta agora "Rosa, este é o seu plano"),
  perfil repetido na oferta e faixa "a partir dos 40" → "35" (capa 6 sem faixa). Link sem ?p= passa a sortear capa 5 e capa 6 (50/50,
  testado 988 × 1.012), pedido do Patrik ("é um link só dividindo as promessas"). Patrik deu "ok pra tudo" e foi ao ar junto com o
  mockup novo do "Veja tudo que você vai receber" (Gravyx, telas verdes trocadas por fotos reais das aulas: `img/mockup-aulas.webp`).
- **13/11 · Quiz pilates modelado no concorrente NovaMente (desafiopilates.produtodigitalspeed.site, 37 telas, R$ 37, 4 order bumps,
  upsell e oferta de saída de R$ 27):** feitos o 4 e o 5 do plano (capa nova; resultado com nome, IMC e dois caminhos) + altura/peso/peso
  desejado, compromisso e nome, na branch. Motor ganhou `capaV2`, `mostraPct`, `idadeNaCapa.texto`, telas `numero` e `nome`, `dica` e
  `resultado.v2` (o quiz do Desafio não usa nada disso e segue igual). O nome nunca vai para o rastreio nem para o Clarity (máscara).
  Testado no modo revisão: 24 telas, IMC certo (78 kg / 1,62 m = 29,7), oferta abre depois do resultado.
- **12/11 · Relatório para a Michele:** https://claude.ai/artifact/9Po62mbvu8HhZVXBRqJLEC + PDF de 2 páginas. Gargalos: CPM R$ 121
  (9 conjuntos de R$ 16,65 presos em aprendizado), capa (32% passam) e checkout (12 clicaram em comprar, 2 pagaram).
- **11/11 (noite) · Ajuste do quiz de pilates (Patrik: "ajusta tudo"):** sorteio agora só com a capa 5 ("Há quase 20 anos eu vivo o pilates…": 19 de 38 passam da capa = 50%, contra 28 de 117 = 24% nas outras). Capas 1, 2 e 4 comentadas em `quiz-pilates/pilates.js` (a 3 já estava). Para reativar: tirar os `//`. `quiz/motor.js`: a página de revisão (?tela=) usa a primeira capa ativa em vez da 1. Não mexi em preço, oferta, checkout, anúncios nem verba.
- **11/11 (noite) · Criativos por clique no link (09→11/11, CTR de link = cliques no link ÷ impressões):** MS 01 Comece do zero 4,68% (R$ 3,23/clique; vídeo vencedor: Nady, aluna de 64 anos, + Michele reagindo) · MS 02 Medo depois dos 40 4,02% (R$ 3,65; mesma aluna) · MS 05 Impacto joelho 3,44% (R$ 3,35) · MS 09 Tempo por dia (imagem) 2,95% (R$ 3,04) · MS 08 2,30% (CTR de todos os cliques 5,7% engana) · MS 06 1,84% · MS 04 1,64% · MS 03 1,17% · MS 07 1,01%. Padrão: aluna real fazendo o exercício + pergunta de medo/começo; os piores são Michele falando para a câmera. Prévias de 3 ganchos novos (sem publicar): `Nunca fez pilates? Comece do zero, em casa.` / `Já tentou várias vezes e parou?` / `Gastar e não ter resultado? Comece pelo básico.` (as duas últimas vêm das respostas do quiz). Amostra de 400–650 impressões por anúncio.
- **10/11 (tarde):** quiz Diva do Desafio 7 em 7 posto no ar a pedido do Patrik em https://quiz.michelesalla.com.br/desafio7/ (rewrite no vercel.json; checkout E1YMM7, R$ 47, sem mudança; pixel liga sozinho nesse domínio). Também criado o anúncio MS 09 "Tempo por dia" (conjunto R$ 16,65/dia, em análise no Meta) e pausados MS 06 e MS 07.
- **10/11:** quiz de pilates: capa 3 ("Sem estúdio") desativada a pedido do Patrik (10 visitas, 0 na oferta, 0 vendas). O sorteio agora usa as capas 1, 2, 4 e 5; link com ?p=3 cai numa capa sorteada. Reativar: tirar os // da promessa 3 em quiz-pilates/pilates.js.
- **23/10:**
  - página F publicada e conferida;
  - pixel e Greenn mandando eventos (exceto Purchase, nunca visto);
  - painel no ar com login e convites;
  - Instagram ligado à conta;
  - campanha e 5 conjuntos criados pausados;
  - robô pg_cron criado (espera a senha);
  - rastreio do painel testado, mas não instalado.
  - **Erros do Claude, assumidos com o Patrik:**
    - deu o rastreio por "OK" sem uma compra aprovada de ponta a ponta;
    - tratou o teste de exemplo do webhook da Greenn como prova de que o webhook estava certo;
    - deixou o rastreio da página, o token do Meta e o robô como "pendências" sem dizer que o painel estava incompleto;
    - não garantiu acesso próprio à Greenn, à WordPress e à Vercel da Michele.
  - **Última rodada do Claude do PC (23/10, noite):**
    - rastreio do painel COM data-checkout pronto no gerador; gravação na página barrada (falta 1 comando);
    - webhook segue só com o teste de exemplo da Greenn (nenhuma compra real chegou);
    - extensão do Chrome desconectada: Greenn, wp-admin (senha "Claude nuvem"), vídeos M 1–M 5 e app do Meta não feitos;
    - vídeos M ainda não estão na conta de anúncio nem no PC.
  - **Refeito com o Chrome (23/10, noite):**
    - Greenn: a compra de teste (fatura 10278251, 23/10 11:03) está **PAGA**, líquido R$ 62,66.
      Mesmo paga, não chegou no webhook nem virou Purchase no pixel → o problema é a configuração da Greenn.
    - Greenn: aviso "Ação pendente: cadastre sua conta bancária" → conta bancária da Michele **não** cadastrada.
    - Greenn: não consegui abrir as configurações do produto (menu "Opções" barrado pela permissão automática;
      endereço direto dá 404). Webhook e pixel do 199167 seguem **sem conferir**.
    - WordPress: senha de aplicação "Claude nuvem" criada (o Patrik copiou da tela; vai para WP_SENHA_APP da nuvem).
    - Meta: portfólio 658778173061454 hoje se chama "BM 01 Matriz - Michele Seca Barriga"; **nenhum app** adicionado
      (o "Painel de Lucro Michele" não existe). A pasta "MICHELE LOW" não está na Biblioteca de mídia desse portfólio.
    - Vercel "Ptk midias" abre no Chrome; CRON_SECRET e token não foram colados (o Claude não digita segredo em campo).

  - **Claude da nuvem (23/10, noite):**
    - 5 vídeos subidos do Drive;
    - capas em alta;
    - 5 criativos e 5 anúncios criados (pausados);
    - robô de hora em hora funcionando sem a Vercel.

  - **Decisão do Patrik (23/10):** otimizar as campanhas para **Compra**. O CliqueComprar é só métrica de apoio.
    Plano B, se a compra ainda não chegar ao pixel até ligar: trocar os conjuntos para InitiateCheckout (da Greenn)
    por poucos dias e voltar para Compra depois. Nunca otimizar para CliqueComprar.

- **26/10:**
  - **Campanha que está no ar** (criada pelo Patrik no Gerenciador):
    `PTK - 23/10 - ABO TESTE CRIATIVO - VENDAS - 5 CONJ (M1-M5)`, id **120252299198450047**.
    - 5 conjuntos "ABO 1"…"ABO 5", R$ 30,15/dia cada, Compra no pixel 991344998762063, ativos;
    - os UTM dela trazem IDs (utm_campaign = id da campanha, utm_content = id do anúncio, utm_source = ig/fb/th);
    - ~R$ 82 gastos no 1º dia; nenhuma compra no pixel até 22h UTC.
  - A campanha criada pelo Claude (120252298837110047, M 1–M 5) segue **pausada** e duplica essa: não ligar.
    Apagar só com OK do Patrik.
  - Rastreio do painel **instalado** na página (com data-checkout): 116 visitas em `pl_comportamento` no 1º dia.
  - Webhook: chegou outro teste automático da Greenn (transação "303", R$ 67, sck "architecto"); marcado como teste.
  - Foto do bloco 04 (calça aberta) saía do arco roxo:
    - corrigido no gerador (container com overflow hidden e padding 0), commit d36d085;
    - gravado na página 10264 pelo Patrik (PC novo) em 26/10 às 19h50; conferido no ar (overflow hidden, padding 0).
  - O site tem proteção com captcha (recaptcha.cloud) no wp-login e às vezes recusa a conexão da nuvem:
    gravar a página pelo PC (`python tools/wp_michele.py atualizar-pagina --id 10264 --versao F`, sem `!` no PowerShell).
  - `midia-michele.json` (mapa das imagens na Multimídia) agora está no repositório. Nunca rodar `subir-imagens`
    de novo para a página F: duplicaria as fotos.
  - O Patrik mandou a senha da WordPress pelo chat: recomendado trocar a senha e usar senha de aplicativo nas variáveis do ambiente.

- **27/10:**
  - **Preço novo: R$ 47** (12x de R$ 4,83), checkout **E1YMM7** (antes 1qsr9k, R$ 67). Gravado e conferido no ar.
    A parcela foi calculada pela taxa da oferta antiga; confirmar no checkout se a Greenn mostrar outro valor.
  - CliqueComprar agora com valor 47; ticket do painel 47 (metas do funil 3x: clique R$ 1,88, checkout R$ 10,81, compra R$ 21,15).
  - Página mais enxuta (`compactar_geral()` no gerador):
    - espaço dos blocos −38%, vão entre itens −25%;
    - ondas de 40/20 px;
    - botão 15 px, preço −20%.
  - A prévia da Vercel agora corta a foto da calça no arco, igual à WordPress.
  - **Decisão do Patrik:** a verba dos anúncios continua como está (R$ 30,15/dia por conjunto), mesmo com o preço em R$ 47.
  - O domínio "efeitolipo21.com.br" não existe; a referência de layout é efeitolipo.com.br/a.

- **30/10 · Diagnóstico da 1ª campanha** (relatório: https://claude.ai/artifact/Eyc2xFsCSqJarBDmZSr56k):
  - Campanha 120252299198450047, de 26 a 29/10, **pausada** em 29/10.
    - R$ 403,05 gastos; 24.656 impressões; 953 cliques no link; 391 visitas (Meta) ou 627 (painel).
    - 3 aberturas de checkout, 1 checkout iniciado, 0 vendas. A Greenn não mandou nenhum aviso desde 23/10.
  - **Causas, por peso:**
    1. Público aberto: 18–65 anos, todos os gêneros, Advantage+ sem sugestão. 69% da verba foi para homens e 38% para 55+.
    2. Posicionamentos automáticos: Audience Network = 300 cliques (31%), 0 na oferta. FB Reels e o sobreposto = 403 cliques, 0 checkout.
       As 3 aberturas de checkout e o único checkout iniciado vieram do Instagram (Feed e Stories).
    3. Quebra de mensagem. Os vídeos falam de festa/viagem/evento em 7 dias e vestido; a página abre com canetinha e avatar
       ("festa/viagem/evento/vestido" = 0 vezes na página).
       Só 8,6% passam da 1ª tela (Efeito Lipo /b 34%, 21D 41%); mediana de tempo ativo 0,6 s; 77% saem em menos de 5 s.
    4. Oferta só no bloco 11 de 16: 6 visitas (1%) viram o preço. **O preço (67 → 47) não foi a causa.**
    5. Vídeos de 51 a 81 s, média assistida de 4 a 8 s; 7,6% chegam a 25%.
       Qualidade "abaixo da média" nos 5 anúncios.
  - **Melhores sinais:**
    - AD4: 2 aberturas de checkout + o único checkout iniciado; 16% das visitas ficaram 15 s ou mais.
    - AD1: 1 abertura de checkout, conversão "acima da média".
    - AD3: 3 visitas na oferta.
    - AD2 (82% dos cliques de apps) e AD5 (88% homens) foram os piores.
    - A ligação AD↔vídeo M não é visível pela API (são posts da página): confirmar no Gerenciador.
  - **Plano sugerido (aguarda OK do Patrik):**
    1. Mulheres 30–55, público original.
    2. Posicionamentos manuais (IG Feed/Stories/Reels + FB Feed/Stories).
    3. Versão G da página com a 1ª tela do evento/vestido + foto real da Michele + fotos reais de alunas + botão.
    4. Botão de compra cedo.
    5. Cortes de vídeo de 20–30 s.
    6. Compra de teste PIX antes de religar e token do Meta no painel.
    7. Religar só AD4, AD1 e AD3 com regra de corte (R$ 47 sem checkout ou R$ 94 sem venda).
    8. Manter R$ 47.
  - Metas do próximo teste: mulheres ≥ 90% da verba; visita/clique ≥ 70%; passam da 1ª tela ≥ 30%; chegam à oferta ≥ 10%;
    clicam em comprar ≥ 3%; custo por checkout ≤ R$ 10,81; custo por compra ≤ R$ 21,15 (empate ≈ R$ 37).
- **03/11:** `wp_michele.py teste` OK (michelesalla, administrator). Nada mudou no site. Plano de 30/10 segue aguardando o OK do Patrik.

- **03/11 · Black Diva 2026** (proposta da Michele revisada; relatório: https://claude.ai/artifact/1aP7s3GyRXUuzwHnNR1NbL):
  - **Proposta da Michele:**
    - combo de 3 etapas: Desafio 7 em 7 → Protocolo Mais Leve até o Natal (21 dias) → Universo Diva (12 meses, produto principal);
    - R$ 197 à vista; mentoria individual fora;
    - janela curta com data real; benefício para alunas atuais (extensão de acesso);
    - gancho "Janeiro pode chegar com você já cuidando de si. Sua virada começa com cinco minutinhos."
  - **Página em prévia** (não indexada, não está no WordPress): https://clientes-phi-six.vercel.app/michele-salla/black-diva/
    - arquivo `michele-salla/black-diva/index.html`; pendências marcadas em amarelo (`.pendente` / `.nota-revisao`).
  - **Histórico da conta** (todas as campanhas de venda desde 04/24):
    - R$ 17.151 gastos, 101 compras no pixel, R$ 4.166 de venda registrada (retorno 0,24);
    - DCBD jan/26: vídeos a R$ 92,50 por compra, imagens a R$ 205,28;
    - melhor custo por compra entre R$ 45 e R$ 66 (produtos de R$ 29 a R$ 43);
    - Black 2025 = [BDF] captação para WhatsApp + live (sem venda no pixel); Natal 2025 sem venda.
    - **Correção:** o pixel já teve compras (o relatório de 30/10 dizia que não).
  - **Sugestões:**
    - ancoragem só com preço praticado (alternativa: R$ 16,42 por mês);
    - vendas até 01/12 às 23h59 e Protocolo de 02/12 a 22/12;
    - compra de teste antes de anunciar;
    - alinhar "cinco minutinhos" com as aulas de 15 min;
    - deixar claro o que acontece depois de 12 meses;
    - captação para o grupo VIP de 10 a 25/11 (R$ 40/dia) e venda de 26/11 a 01/12 (R$ 150/dia) para públicos quentes;
    - mulheres de 30 a 55 anos, sem Audience Network, vídeos da Michele.
  - **Contas de R$ 197:** sobra de R$ 155,14 por venda; meta de custo por venda R$ 88,65; empate R$ 155,14.
  - **Falta da Michele:**
    - quanto vendeu a Black 2025;
    - preços praticados do Universo e do Protocolo;
    - plataforma e link do checkout;
    - encontros do Universo;
    - datas;
    - o que acontece depois dos 12 meses;
    - o benefício das alunas atuais;
    - 4 a 6 vídeos.

  - **Slides para apresentar à Michele** (15 slides; baixa em PowerPoint ou PDF): https://claude.ai/artifact/GvCVkV5tTqmaYEdEnhq8Sn
  - Topo da Black Diva trocado pelo antes e depois do Desafio (`hero-antes-depois-avatar.webp`, o mesmo da página do Desafio).
  - **Para levar a página à WordPress** (como RASCUNHO, porque tem pendências), rodar no PC:
    `python tools/wp_michele.py criar-pagina-html --arquivo michele-salla/black-diva/index.html --slug black-diva --titulo "Black Diva"`.
    - Para atualizar depois: `atualizar-pagina-html --id <ID> --arquivo michele-salla/black-diva/index.html`.
    - A página inteira vai num widget HTML do Elementor (modelo Canvas), com as imagens já na Multimídia.

- **03/11 · Quiz Diva** (pedido do Patrik depois da reunião de 2 h com a Michele):
  - **Quiz:** `michele-salla/quiz/` (`quiz.js` = todos os textos, telas, perfis e regra; `index.html` = o quiz).
    Prévia: https://clientes-phi-six.vercel.app/michele-salla/quiz/?p=1 (capas `?p=1` a `5`).
    Painel com o print de cada tela: https://clientes-phi-six.vercel.app/michele-salla/quiz/revisao/ e https://claude.ai/artifact/UUtEikrpunkA3Ht7TSd8aN
  - Modelado no quiz do Efeito Lipo da Laura (07/10 a 01/11: 3.155 sessões, 28,6% passam da capa, 711 resultados, 481 cliques no checkout,
    75 vendas do produto principal + 25 itens extras; conferido no banco em 03/11).
  - **5 promessas = 5 capas** (resto igual): 1 rotina de 5 min da Michele (post com 26.303 cliques); 2 barriga estufada à noite;
    3 sem mil abdominais / técnica certa; 4 depois dos 40 não é falta de esforço; 5 você se deixou pra depois.
  - **22 telas**, 5 perfis por regra (Nova Fase → Estufada → Esforçada → Recomeça → Deixou pra Depois), oferta única do
    Desafio 7 em 7 (R$ 47, E1YMM7) com resposta ao medo da tela 16. Link leva utm/fbclid do anúncio e `sck=quiz-p1..p5`.
  - 20 ganchos (4 por promessa) com frases dos posts da Michele; 3 marcados com risco de reprovação no Meta.
  - Testado: caminho completo até os 5 perfis, 5 capas, voltar, várias respostas, toque duplo, imagens, largura 390 px.
  - **Rastreio do quiz:** o quiz carrega `painel.michelesalla.com.br/rastreio.js` com `data-slug=quiz-pN` e põe a tela atual em
    `window.plBloco` (chama `window.plTique()` antes e depois da troca). Site `quiz` no `cliente.config.ts` (domínios: michelesalla.com.br,
    clientes-phi-six.vercel.app, painel.michelesalla.com.br). A API aceita vários sites no mesmo domínio pelo começo do slug.
    Telas abertas com `?tela=` (painel de revisão) não rastreiam. Se o quiz mudar de endereço, pôr o domínio em `outrosDominios`.
  - **08/11 · Pronto para anunciar:** quiz no ar e testado de ponta a ponta (https://quiz.michelesalla.com.br/ sorteia as 5
    promessas; ?p=1..5 fixa), botão leva à Hotmart R$ 37 com sck=pilates-pN, Clarity z9ki12tcwt ligado, painel com 0 visitas de
    anúncio. FALTA: (1) criar a campanha na conta 1619523595475963 (só existe a de 23/10, pausada) com os criativos de
    michele-salla/criativos/ (estrutura ABO 1-1-1 do Patrik, mostrar antes); (2) Patrik conferir o pixel 991344998762063 no produto
    da Hotmart; (3) 1 compra de teste pelo quiz (e-mail em pl_emails_teste). O criativo 05 tem preço: precisa do OK do Patrik.
  - **11/11 · Diagnóstico de vendas (pedido do Patrik "analisa tudo"):** o funil do quiz está no nível do quiz da Laura
    (capa 29% × 28,6%; venda por visita 1,65% × 2,4%; clique→venda 15% × 15,6%). O checkout BR está ok (R$ 37 ou 10× R$ 3,70,
    PIX primeiro, 5 campos com CPF) — fora do Brasil a Hotmart abre em dólar (US$ 7), normal. Problema principal = conta não
    fecha: visita custa R$ 3,43 (CPM R$ 127, sobe com a idade: 45–54 R$ 137, 55–64 R$ 181, 65+ R$ 208; 25–34 R$ 62 mas fora da
    persona), e para empatar a R$ 37 seria 1 venda a cada 11 visitas (hoje 1 a cada 60). Alavancas: CPM (verba em menos conjuntos),
    capa P5 (51% × 20%) e ticket médio (sem order bump no checkout; Laura tinha 25 itens extras em 75 vendas). Nada mudado.
  - **11/11 09h · 2º relatório (09/11 → 11/11 09h):** gasto R$ 414,94; 2 vendas (nenhuma nas últimas 24 h); R$ 207/venda;
    97 cliques, 76 views da página (connect 78%); CPM R$ 117 → 116 → 148 (hoje). Quiz: 121 visitas → 35 passam da capa (29%)
    → 22 oferta → 13 clicam comprar. P5 segue 51% na capa (outras ~20%). Pixel: InitiateCheckout 14, PaymentGenerated 2,
    Purchase 2 → checkout da Hotmart é onde mais se perde depois da capa. Medo "gastar": texto novo 2 pessoas, 1 clicou (amostra mínima).
  - **11/11 · Pausados os conjuntos do MS 03 (120252575979690047) e MS 04 (120252575980050047)** (OK do Patrik: "pode pausar
    as ruins"; clique a R$ 8–9 e 0 cliques em comprar). Patrik: "ainda não vamos testar nada" (sem capas novas por ora).
    Gargalos do quiz (09–11/11, 114 visitas de anúncio): capa 110→33 (70% saem); meio do quiz ok (33→21 na oferta);
    oferta 21→12 clicam comprar (quem não clica rola 100% e fica ~71 s); checkout 12 cliques → 3 pedidos na Hotmart → 2 pagos.
    Abandono de carrinho da Hotmart não chegou nenhum no painel (pl_abandonos vazio).
  - **10/11 · Resposta ao medo "gastar e não ter resultado" (OK do Patrik: "pode alterar, aprovado"):** em `quiz-pilates/pilates.js`
    (MEDO.dinheiro) entrou "o curso começa pelos fundamentos e segue passo a passo, do básico para frente, com a Michele, que é
    especialista em pilates desde 2005. E você tem 7 dias de garantia…, sem precisar explicar." Antes só falava do reembolso.
  - **10/11 · 1º relatório da campanha do pilates (09/11 00:03 → 10/11 09h):** gasto R$ 228,92; 2 vendas Hotmart
    (R$ 74; MS 02 e MS 05, pixel confirmou as 2); custo por venda R$ 114; 50 cliques no link (R$ 4,58 cada), 1.867 impressões.
    Quiz (só visitas de anúncio): 64 visitas → 19 passam da capa (30%) → 11 chegam na oferta → 6 clicam comprar (CliqueComprar
    chegou no pixel: 6). Gargalo = capa; depois dela 58% chegam na oferta. Capas: P5 52% passa (11/21), P2 23%, P4 20%,
    P3 17%, P1 14%. Público: 45–54 anos, barriga/costas/flacidez, menopausa, "já tentei várias vezes", medo de gastar sem
    resultado. No Meta: MS 06 e MS 07 pausados e anúncio novo MS 09 - TEMPO POR DIA (criado pelo Claude em 10/11, imagem `criativos/img/criativo-08-tempo-por-dia.png`, conjunto 120252601027660047, R$ 16,65/dia, OK do Patrik). Amostra pequena.
  - **08/11 · Campanha do pilates (pedido do Patrik: ABO 1-1-1, só os 8 vídeos da Michele, idade 25 a 60, início 00:03):**
    - Criativos = vídeos que a Michele gravou em 08/11 na pasta do Drive "criativos-pilates-em-casa"
      (1A0nx04UCLdxiVPmHuYBQHjsW5v5Nzpsx). 5 gravações; 3 delas em 2 versões de gancho. Os 10 de IA ficaram de fora.
    - Campanha `PTK - 09/11 - ABO TESTE DE CRIATIVO PILATES` **120252575976530047** (Vendas, Compra no pixel 991344998762063), PAUSADA.
    - Conjuntos (R$ 16,65/dia cada = R$ 133,20/dia; ADV+, BR, mulheres, idade mín. 25 e sugestão 25–60; início 09/11 00:03 -03:00):

      | Conjunto | ID conjunto | Vídeo (ID) | Capa | Link do quiz |
      |---|---|---|---|---|
      | CONJ - ADV+ - MS 01 - COMECE DO ZERO | 120252575977200047 | 987026000671137 | capas/ms01.jpg | ?p=1 |
      | CONJ - ADV+ - MS 02 - MEDO DEPOIS DOS 40 | 120252575979050047 | 1852753385964046 | capas/ms02.jpg | ?p=1 |
      | CONJ - ADV+ - MS 03 - CORPO TRAVADO | 120252575979690047 | 2675340376257060 | capas/ms03.jpg | ?p=4 |
      | CONJ - ADV+ - MS 04 - 3 EXERCICIOS | 120252575980050047 | 4613422628927434 | capas/ms04.jpg | ?p=4 |
      | CONJ - ADV+ - MS 05 - IMPACTO JOELHO | 120252575980850047 | 1401061971804084 | capas/ms05.jpg | ?p=2 |
      | CONJ - ADV+ - MS 06 - SEM PULAR | 120252575981110047 | 1428571139433963 | capas/ms06.jpg | ?p=2 |
      | CONJ - ADV+ - MS 07 - DEPOIS DOS 40 | 120252575981770047 | 1653353229587380 | capas/ms07.jpg | ?p=5 |
      | CONJ - ADV+ - MS 08 - NO SEU RITMO | 120252575982140047 | 998121960022169 | capas/ms08.jpg | ?p=5 |

    - Anúncios criados depois do pagamento (todos PAUSADOS): MS 01 120252576261180047 · MS 02 120252576261560047 ·
      MS 03 120252576262280047 · MS 04 120252576263010047 · MS 05 120252576263400047 · MS 06 120252576263580047 ·
      MS 07 120252576263670047 · MS 08 120252576263990047. Criativos 1599631404733473, 1764815462319161, 1440820007544350,
      2518466185314975, 1160538499840592, 1137471232473253, 1680529413709455, 1520855493110164.
    - Anúncio: nome = nome do vídeo (ex.: `MS 01 - COMECE DO ZERO`), página 262689970269678, Instagram
      17841465706978287, sem texto, LEARN_MORE, capa `https://painel.michelesalla.com.br/capas/msNN.jpg`, link
      `https://quiz.michelesalla.com.br/?p=N&utm_source=FB&utm_medium={{placement}}&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_term={{adset.id}}`.
    - Bloqueio resolvido: a conta ficou UNSETTLED (pagamento pendente) e recusava criativos; o Patrik pagou e voltou a ACTIVE.
    - Aluna de 64 anos dos vídeos MS 01 e 02: autorização de imagem confirmada pelo Patrik.
    - Painel conferido: compra de teste do quiz (Hotmart HP4087285190, R$ 37, sck=pilates-p1) chegou ao painel e ao pixel
      (Purchase pela API da Hotmart). Ela e o teste falso da Hotmart (HP16015479281022) foram marcados como teste
      (e-mails em pl_emails_teste). Venda real do Desafio pela Greenn em 07/11 (R$ 47, PIX) chegou ao painel e ao pixel.
    - CliqueComprar do quiz não apareceu no pixel em 08/11 (o painel registrou o clique): conferir no 1º dia de anúncio.
  - **06/11 · Criativos e roteiros (pedido do Patrik: 10 criativos, 3 vídeos no Gravyx, 5 roteiros para a Michele):** página
    https://clientes-phi-six.vercel.app/michele-salla/criativos/ (`michele-salla/criativos/`). 7 imagens 1080×1350 (texto escrito por cima
    em HTML com a fonte da marca) e 3 vídeos 9:16 sem som, cada um com o anúncio da Biblioteca que serviu de modelo (pesquisa de 06/11:
    critério = no ar há 30+ dias e com várias versões; pilates asiático sem anúncio ativo no BR hoje). O criativo 05 tem o preço (R$ 37):
    precisa do OK do Patrik. Gravyx: Seedance bloqueia foto realista de pessoa (filtro), usar Omni ou Kling. Gasto: ~4.900 tokens.
    Link único do quiz sem ?p= sorteia a promessa (20% cada, guardada no aparelho). Painel: idade gravada também no toque na foto,
    gateway Hotmart no funil, coluna "Passam p/ a próxima", "Maior queda no meio" e vendas por promessa; ticket padrão 37.
  - **06/11 · Capa e página final novas NO AR (OK do Patrik: "agora tá bonito, pode"):** a foto do estúdio saiu ("péssima";
    no Drive não há antes e depois). Capa = promessa + "Escolha a sua idade" com 4 cartões (35–44, 45–54, 55–64, 65+) e o link
    "Tenho menos de 35", padrão dos quizzes de pilates 40+; o clique já responde a idade (tela de idade removida: 19 telas,
    painel em 19 blocos, oferta = bloco 19; visitas antes de 06/11 têm a idade na tela 02). Fotos ilustrativas do Gravyx
    (Nano Banana Pro, 4 × 175 tokens; mulheres de corpo comum em casa, alongamento sereia), `quiz-pilates/img/idade-*.webp`.
    Página final no modelo do quiz da Laura (`QUIZ.oferta.v2`): resumo "Feito a partir do que você respondeu", 4 passos,
    botão cedo, antes × depois da rotina, fotos das aulas, resposta ao medo, cartão de preço (R$ 37 pagamento único, "menos de
    R$ 1,55 por aula", "cerca de R$ 0,10 por dia nos 365 dias"), passo a passo, Michele, garantia e 8 perguntas. Textos de oferta
    aprovados pelo Patrik. O quiz do Desafio segue com a página antiga. Pedir à Michele: nº de alunas, 2–3 depoimentos com
    nome e idade e uma foto dela em casa no tapete.
  - **06/11 · quiz.michelesalla.com.br NO AR** (domínio posto pelo Claude do PC no time "ptk-midias"): raiz = pilates,
    /desafio/ = Desafio, /revisao/ = relatório; corrigida a regra das rotas com barra no fim (vercel.json). Pixel carrega no
    endereço oficial. Hotmart: webhook "Painel Michele" ativo (produto PILATES EM CASA, 8 eventos); falta o Patrik colar o
    HOTMART_HOTTOK no projeto da Vercel **painel-michele-salla** (time ptk-midias) para o painel aceitar as vendas.
  - **06/11 · Rodada 2 do Claude do PC (fim da tarde): quiz do pilates pronto para anúncio.**
    - Login certo da Vercel "Ptk midias" = patrikgonzaga3@gmail.com (GitHub patrikgonzaga3-ux); projetos `clientes` (prévia e
      quiz) e `painel-michele-salla`. Domínio: CNAME `quiz` → `9b9abb0e696b9794.vercel-dns-017.com.` no cPanel da TurboCloud.
    - **Hottok ligado:** HOTMART_HOTTOK (Production) colado pelo Patrik + Redeploy (Ready 19:48 UTC). "Enviar teste" da
      Hotmart chegou às **16:51:23 de Brasília** (19:51:23 UTC): 7 avisos da transação falsa **HP16015479281022**
      ("Produto test postback2", valor 1500, pedido de 2017) → **marcar como teste no painel**. Fontes: gateway:hotmart OK.
      O teste da Hotmart não manda abandono de carrinho (confirmar no primeiro abandono real).
    - **Clarity:** projeto "Michele Salla - Quiz", código **z9ki12tcwt** (não é segredo), na ficha da Michele no Painel PTK
      (campo Clarity; site michelesalla.com.br). A rota `agenciaptk.com.br/api/ptk/site` guarda 5 min: só passou a devolver o
      código uns 5 min depois de salvar. No quiz: tag `clarity.ms/tag/z9ki12tcwt` carrega e envia (`t.clarity.ms/collect`).
    - **Pixel na Hotmart:** produto PILATES EM CASA (id 7030912) já tinha o pixel 991344998762063 (web configurado + token da
      API configurado), eventos Vendas realizadas, Visitas na página de pagamento e Visitas na página de produto; todos os
      métodos; separa pagamento imediato e não imediato; valor da transação. Nada mudado.
    - **Teste de ponta a ponta (sem comprar), 17:21 de Brasília:** `?p=2&utm_source=teste-claude&utm_content=teste` (computador;
      a janela não encolheu para celular). Quiz até o fim, perfil Diva Sem Impacto, oferta v2 com R$ 37, 24 aulas, 4 passos
      (Fundamentos, Mat Essencial, Acessórios, Funcional), 4 bônus, garantia de 7 dias e 365 dias. Pixel no quiz: PageView e
      CliqueComprar (37 BRL). Botão abre a Hotmart "PILATES EM CASA - COM MICHELE SALLA", R$ 37,00, com `sck=pilates-p2` e os
      utm; o pixel 991344998762063 carrega no checkout e mandou 2 eventos (nomes a conferir em Testar eventos). Painel: visita
      **b051ca37-dd19-4efd-a020-fc88b1f572ca** (pilates-p2, 20:21:11 UTC, 19 blocos, clicou comprar no botão 1) → **apagar (teste)**.
    - A página final v2 não mostra "Módulo 0 · Boas-vindas" nem a palavra "Módulo" (mostra os 4 passos e os itens do cartão).
  - **06/11 · Michele no Painel PTK** (agenciaptk.com.br/ptk, pedido do Patrik "do lado da Libia e da Laura"): ficha
    `clientes/michele-salla` no Supabase da Laura (painel_gestor), tipo ptk, conta 1619523595475963, domínio michelesalla.com.br,
    ticket 37, padrão de campanha do Patrik. Faltam na ficha: WhatsApp/grupo do relatório, **código do Clarity** e o produto
    Hotmart de cada conta. **Clarity no quiz:** o motor lê o código da ficha (`/api/ptk/site`, igual à Libia) e marca promessa,
    utm, cada tela (`tela_05_pilates-antes`), cada resposta (etiqueta por pergunta), o perfil e o clique em comprar. Só liga no
    domínio da ficha (não na prévia da Vercel) e nunca no relatório. Falta o Patrik criar o projeto no clarity.microsoft.com.
  - **06/11 · Respostas do quiz no painel:** acesso pela Hotmart; não há depoimentos (prova = fotos das aulas). Os medos e dores
    serão lidos nas respostas: abas Quiz Pilates e Quiz Diva ganharam a seção **"Respostas do quiz"** (por pergunta: pessoas por
    resposta, % e quantas clicaram em comprar). O quiz marca cada resposta com `data-rotulo` e o rastreio.js usa esse rótulo.
  - **06/11 · Dados do curso (Patrik):** 24 aulas de 20 a 40 min, 365 dias de acesso, garantia 7 dias, módulos 0–4 (Boas-vindas,
    Fundamentos do Pilates Mat, Mat Pilates Essencial sem acessórios, Pilates com Acessórios, Funcional & Mobilidade) e bônus
    (módulos 5 e 6: Pós-Parto; Dor Lombar e Ciático; Hérnia de Disco; Escoliose). Logo em `quiz-pilates/img/logo-pilates-em-casa.webp`.
    Telas "Analisando/Montando" agora seguem sozinhas em ~2,6 s também pelo relatório (o print do Patrik estava parado porque o
    relatório abre com `?tela=`) e o botão fica logo abaixo. Página leve: ~141 KB, abre em ~1,6 s (medido 06/11).
  - **06/11 · Revisão final do quiz do pilates:** 5 testes = 5 promessas (capas p1–p5), 1 conjunto cada. Entrou o aviso de
    saúde no rodapé da oferta (pilates e Desafio). Lista do que pedir à Michele no relatório (seção 5): aulas/minutos/acesso,
    como acessa e se é pagamento único, nomes dos módulos, bônus, garantia, depoimentos, autorização de imagem das alunas,
    revisão dos textos dos perfis, logo. Do Patrik: domínio, webhook Hotmart, pixel na Hotmart, preço R$ 37 no Brasil.
  - **06/11 · Sem migrar (Patrik: "vamos sem migrar"):** fica tudo nas nossas contas. Link do pilates: Hotmart
    https://pay.hotmart.com/K103974189L?off=6lnthlfw, **R$ 37** ("PILATES EM CASA - COM MICHELE SALLA"; a oferta 1exyl0t5 de
    R$ 47 foi trocada pelo Patrik). Verba sugerida por conjunto: R$ 16,65 (45% de R$ 37). Quiz sem nenhuma pendência visível
    (números de aulas/minutos e bônus ficaram de fora até a Michele mandar). Desafio: "funcionais" tirado também do gerador
    da página (falta regravar a 10264 pelo PC). Prompt do PC para o que falta (domínio, webhook Hotmart, página):
    `michele-salla/docs/PROMPT_PC_O_QUE_FALTA.md`. Pixel na Hotmart: o Patrik confere.
  - **06/11 · Migração para as contas da Michele (pedido do Patrik):** roteiro e prompt para o Claude do PC em
    `michele-salla/docs/MIGRAR_PARA_CONTAS_DA_MICHELE.md` (Supabase novo na org dela + Vercel transferida + convites para o Patrik;
    o antigo fica de reserva). Atenção: Vercel Hobby não aceita membros; para compartilhar, a equipe dela precisa ser Pro.
  - **06/11 · Material da Michele** (Drive do Patrik, pasta 19ndLn2JpuMD1VM67vPtJIBaSb_ZVT5fw: FOTOS + HISTORIA/"MINHA HISTÓRIA.docx"):
    produto **Pilates em Casa** (nasceu na pandemia; fundamentos, aulas clássicas, peso do corpo, acessórios opcionais bola/flex ring/
    theraband/overball, aulas para lombar, cervical, ciático, hérnia, escoliose, pós-parto); Michele especialista em pilates desde 2005,
    estúdio com o marido. Quiz preenchido com isso; fotos reais em `quiz-pilates/img/`. Capa 5 virou "Há quase 20 anos eu vivo o
    pilates todos os dias…" (frase dela). **Falta:** nº de aulas/minutos/acesso, bônus, garantia, parcelamento, link Hotmart R$ 47,
    depoimentos, webhook Hotmart, domínio (Vercel + cPanel).
  - **05/11 · Decisões do Patrik:** manter 7 dias; Desafio só com hipopressivo + áudio (tirado "funcionais" do quiz; a página 10264
    no WordPress ainda fala em funcionais: regravar pelo PC quando ele pedir); ManyChat já ajustado por ele; **fase 1 do teste =
    PILATES (R$ 37 desde 06/11)**; endereço **quiz.michelesalla.com.br**.
    - Quiz Pilates: `michele-salla/quiz-pilates/` (`pilates.js` = textos; motor e estilo compartilhados em `michele-salla/quiz/motor.js`
      e `estilo.css`). 5 capas (`?p=1..5`), 20 telas, 5 perfis (Nova Fase, Sem Impacto, Postura, Recomeça, Vai Começar Agora).
      Tudo do produto (nome, módulos, acessórios, garantia, fotos de alunas, link da Hotmart) está em `[[ ]]` amarelo: o produto
      de pilates NÃO está público (nem site, nem Hotmart pública) e não há venda nem campanha de pilates na conta. A Michele manda.
    - Revisão para a Michele: https://clientes-phi-six.vercel.app/michele-salla/quiz-pilates/revisao/
    - Endereço: `vercel.json` já reescreve quiz.michelesalla.com.br (raiz = pilates, `/desafio/` = Desafio). Faltam: adicionar o
      domínio no projeto da prévia na Vercel (time "Ptk midias", o conector não vê) e o CNAME `quiz` no cPanel da TurboCloud (DNS
      ns1/ns2.luke9050.com.br; sem acesso daqui).
    - Pixel 991344998762063 no quiz só em quiz.michelesalla.com.br (PageView + CliqueComprar). Purchase vem da Hotmart (pixel no produto).
    - Painel: aba **Quiz Pilates** (`/painel/pilates`, site `pilates`, slugs pilates-p1..p5, sck igual). Falta o webhook da Hotmart.
  - **Ajustes da Michele (04/11, WhatsApp):** idade 45 na capa 1 e no gancho 2; telas "Analisando…" seguem sozinhas em ~3,5 s
    (o botão continua; quem volta não é empurrada); resultado com corpo e mente (texto dela: cinturão natural + "pensamentos e
    hábitos que fazem você desistir de si mesma" + Mente Magra e Diva + "Quinze minutinhos… Uma tarefa por dia…"), botão
    "Quero começar meus 7 dias". **Em aberto (decisão Patrik/Michele):** 7 × 21 dias, tirar os funcionais e deixar só
    hipopressivo + áudio (muda texto de oferta: regra de pagamento), ajuste do ManyChat (não disse qual).
  - **Pilates asiático (04/11):** página "Pilates Asiáticos 28 dias" (1147500708457430) com 8 anúncios ativos na Biblioteca desde
    07–11/08, todos "Avaliação máxima ⭐ Descubra seu plano personalizado AGORA" (quiz), cobrança em USD; "Protocole Naturel" igual.
    Reverse Health: "28-Day Asian Pilates Challenge", mulheres 40+, quiz de 1 minuto, 15–20 min, barriga, core e postura.
    A Michele não tem campanha nem venda de pilates na conta/painel: falta saber o produto dela (conteúdo, preço, checkout).
  - **Capa (03/11, pedido do Patrik):** foto da Michele trocada pelo antes e depois do Desafio (`hero-antes-depois-avatar.webp`) nas 5 capas.
  - **Checagem dos 3 filtros do Patrik (03/11):** todos os números reconferidos na fonte. Corrigido "≈100 vendas" → 75 do produto
    principal. Posts da Michele são impulsionamentos de CLIQUE (não venda). P5 tem o maior CTR da conta ("Deixa eu te lembrar", 13,53%);
    P4 tem a prova mais fraca ("Atenção Mulher", 43 cliques, CTR 1,72%). Tirados textos sem fonte ("quiz de 1 minuto", "mil abdominais
    estufam"). Michele precisa confirmar que faz a rotina de 5 min / hipopressivo todo dia e revisar o "trava" de cada perfil.
  - Plano de teste sugerido: 1 ABO com 5 conjuntos (1 por promessa) a R$ 21,15, mulheres 30–55, sem Audience Network, evento Compra.

## 9. Como trabalhar
- Sempre em português, frases curtas. Nunca pedir senha ou token no chat; dizer onde colar.
- Checkout, preço, oferta, link de compra e configuração da Greenn: só com OK explícito do Patrik para a mudança mostrada.
- Conferência rápida do estado:
  - página: `python3 tools/wp_michele.py conferir`;
  - pixel: `ads_get_dataset_stats` (991344998762063);
  - banco: `pl_eventos`, `pl_compras`, `pl_comportamento`, `pl_fontes`, `cron.job`.
- O `delete` no Supabase às vezes estoura o tempo. Use `with d as (delete … returning 1) select count(*) from d`.
- Teste de navegador: o site da Michele derruba o Chromium daqui. Sirva a página salva com `ctx.route`
  e use `executablePath: '/opt/pw-browsers/chromium'`.
