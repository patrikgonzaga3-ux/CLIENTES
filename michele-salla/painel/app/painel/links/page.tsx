// ABA LINKS: todos os endereços das páginas da Michele num lugar só (vendas, quizzes, checkout e ferramentas).
// Lista fixa, escrita à mão: quando uma página nova entrar ou sair do ar, edite GRUPOS abaixo.
import { porta, Shell } from '../_shell'
import { Caixa, Secao, Tabela, Titulo, tdL, thL } from '../_ui/ui'

export const dynamic = 'force-dynamic'

type Link = { nome: string; url: string; nota?: string }
const GRUPOS: { titulo: string; sub?: string; links: Link[] }[] = [
  {
    titulo: 'Quiz Corpo Diva (teste de 25/11)',
    sub: 'Sem ?p e ?v o quiz sorteia a promessa e o lugar da VSL. Os links com ?p e ?v fixam uma versão.',
    links: [
      { nome: 'Quiz Corpo Diva · sorteio (link dos anúncios)', url: 'https://quiz.michelesalla.com.br/corpodiva/' },
      { nome: 'P1 · 18 kg · VSL na capa', url: 'https://quiz.michelesalla.com.br/corpodiva/?p=1&v=i' },
      { nome: 'P1 · 18 kg · VSL na oferta', url: 'https://quiz.michelesalla.com.br/corpodiva/?p=1&v=o' },
      { nome: 'P2 · Barriga durinha · VSL na capa', url: 'https://quiz.michelesalla.com.br/corpodiva/?p=2&v=i' },
      { nome: 'P2 · Barriga durinha · VSL na oferta', url: 'https://quiz.michelesalla.com.br/corpodiva/?p=2&v=o' },
      { nome: 'P3 · 5 mil alunas · VSL na capa', url: 'https://quiz.michelesalla.com.br/corpodiva/?p=3&v=i' },
      { nome: 'P3 · 5 mil alunas · VSL na oferta', url: 'https://quiz.michelesalla.com.br/corpodiva/?p=3&v=o' },
    ],
  },
  {
    titulo: 'Outros quizzes',
    links: [
      { nome: 'Quiz Diva do Desafio 7 em 7', url: 'https://quiz.michelesalla.com.br/desafio7/' },
      { nome: 'Quiz Pilates em Casa', url: 'https://quiz.michelesalla.com.br/', nota: 'raiz do domínio do quiz' },
    ],
  },
  {
    titulo: 'Páginas de vendas (michelesalla.com.br)',
    links: [
      { nome: 'Desafio 7 em 7 (versão F)', url: 'https://michelesalla.com.br/desafio7em7-a/' },
      { nome: 'Universo Diva', url: 'https://michelesalla.com.br/universo-diva/' },
    ],
  },
  {
    titulo: 'Checkout',
    sub: 'Só para consulta. Preço e oferta não mudam por aqui.',
    links: [
      { nome: 'CORPO DE DIVA · R$ 47 ou 12x R$ 4,83 (Greenn, produto 206594)', url: 'https://payfast.greenn.com.br/206594/offer/Zq5HyF' },
    ],
  },
  {
    titulo: 'Prévias e ferramentas',
    links: [
      { nome: 'Painel de Lucro', url: 'https://painel.michelesalla.com.br/painel' },
      { nome: 'Prévia do Desafio 7 em 7 (Vercel, não indexa)', url: 'https://clientes-phi-six.vercel.app' },
      { nome: 'Prévia dos criativos', url: 'https://clientes-phi-six.vercel.app/michele-salla/criativos/' },
    ],
  },
]

export default async function Links() {
  const b = await porta(); if (b) return b
  return (
    <Shell active="links">
      <Titulo titulo="Links das páginas" sub="Todos os endereços da Michele num lugar só. Toque no link para abrir em outra aba." />
      <Caixa tom="info">Esta lista é escrita à mão. Se uma página nova entrar ou sair do ar, peça para atualizar.</Caixa>
      {GRUPOS.map((g) => (
        <Secao key={g.titulo} titulo={g.titulo} sub={g.sub}>
          <Tabela min={560}>
            <thead><tr><th style={thL}>Página</th><th style={thL}>Endereço</th></tr></thead>
            <tbody>
              {g.links.map((l) => (
                <tr key={l.url}>
                  <td style={tdL}><strong>{l.nome}</strong>{l.nota && <div style={{ color: 'var(--mute)', fontSize: 11.5 }}>{l.nota}</div>}</td>
                  <td style={tdL}><a href={l.url} target="_blank" rel="noopener noreferrer" style={{ overflowWrap: 'anywhere', color: 'var(--g)', fontWeight: 700 }}>{l.url}</a></td>
                </tr>
              ))}
            </tbody>
          </Tabela>
        </Secao>
      ))}
    </Shell>
  )
}
