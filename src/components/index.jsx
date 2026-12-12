import { useEffect, useState } from 'react'

// ---------- Ícones (SVG desenhado aqui; emoji muda de aparelho para aparelho) ----------
const P = {
  hoje: <><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></>,
  fechamento: <><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18" /><path d="M7 15h4" /></>,
  concreto: <><path d="M3 17h13l3-7H8z" /><circle cx="7" cy="19" r="1.6" /><circle cx="16" cy="19" r="1.6" /><path d="M8 10l2-5h6" /></>,
  frentes: <><path d="M9 6h11M9 12h11M9 18h11" /><path d="M3.5 6l1.2 1.2L7 5M3.5 12l1.2 1.2L7 11" /><circle cx="5" cy="18" r="1.2" /></>,
  materiais: <><path d="M3 8l9-5 9 5-9 5z" /><path d="M3 8v8l9 5 9-5V8" /><path d="M12 13v8" /></>,
  pessoas: <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5" /><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.8c1.9.7 3.1 2.4 3.5 5.2" /></>,
  obras: <><path d="M4 21V9l8-5 8 5v12" /><path d="M9 21v-6h6v6" /><path d="M2 21h20" /></>,
  mais: <><circle cx="5" cy="12" r="1.6" /><circle cx="12" cy="12" r="1.6" /><circle cx="19" cy="12" r="1.6" /></>,
  camera: <><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  mais_simples: <path d="M12 5v14M5 12h14" />,
  trocar: <><path d="M7 7h11l-3-3" /><path d="M17 17H6l3 3" /></>,
  seta: <path d="M9 6l6 6-6 6" />,
}
export function Icon({ nome, tam = 24 }) {
  return (
    <svg width={tam} height={tam} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[nome]}</svg>
  )
}

// ---------- Selo de status: ok / atencao / critico / neutro ----------
export function Pill({ tom = 'neutro', children }) {
  return <span className={`pill ${tom}`}>{children}</span>
}

// ---------- Cartão de número grande ----------
export function Kpi({ rotulo, valor, sufixo, extra, destaque }) {
  return (
    <div className={`kpi ${destaque ? 'destaque' : ''}`}>
      <div className="rotulo">{rotulo}</div>
      <div className="valor num">{valor}{sufixo && <small> {sufixo}</small>}</div>
      {extra && <div className="extra">{extra}</div>}
    </div>
  )
}

export function Secao({ titulo, acao, children }) {
  return (
    <section className="secao">
      <div className="secao-cab"><h2>{titulo}</h2>{acao}</div>
      {children}
    </section>
  )
}

// ---------- Estado vazio: ícone, frase acolhedora, botão para criar o primeiro ----------
export function Vazio({ icone, titulo, texto, botao, onClick }) {
  return (
    <div className="cartao vazio">
      <div className="vazio-ico"><Icon nome={icone} tam={52} /></div>
      <h3>{titulo}</h3>
      <p>{texto}</p>
      {botao && <button className="btn prim" onClick={onClick}><Icon nome="mais_simples" tam={22} />{botao}</button>}
    </div>
  )
}

export function Carregando() {
  return <div className="cartao estado">Carregando…</div>
}

export function Erro({ mensagem }) {
  return <div className="cartao estado erro">Não deu para carregar: {mensagem}</div>
}

// ---------- Folha que sobe de baixo (celular) / janela (computador) ----------
export function Folha({ aberta, onFechar, titulo, children }) {
  // Esc fecha a folha (teclado no notebook).
  useEffect(() => {
    if (!aberta) return
    const tecla = (e) => e.key === 'Escape' && onFechar()
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [aberta])
  if (!aberta) return null
  return (
    <div className="fundo-folha" onClick={(e) => e.target === e.currentTarget && onFechar()}>
      <div className="folha" role="dialog" aria-modal="true" aria-label={titulo}>
        <div className="folha-cab"><h3>{titulo}</h3>
          <button className="btn-icone" onClick={onFechar} aria-label="Fechar"><Icon nome="x" /></button>
        </div>
        {children}
      </div>
    </div>
  )
}

// ---------- Aviso rápido no rodapé ----------
let avisar = () => {}
export const toast = (msg) => avisar(msg)
export function Toast() {
  const [msg, setMsg] = useState(null)
  useEffect(() => {
    let t
    avisar = (m) => { setMsg(m); clearTimeout(t); t = setTimeout(() => setMsg(null), 2400) }
    return () => { clearTimeout(t); avisar = () => {} }
  }, [])
  return <div className={`toast ${msg ? 'on' : ''}`} role="status">{msg}</div>
}

// ---------- Hook: carrega dado de uma função da camada de dados ----------
// A tela é remontada ao trocar de obra, então a busca sempre roda de novo para a obra nova.
export function useCarregar(funcao) {
  const [estado, setEstado] = useState({ data: null, erro: null, carregando: true })
  const recarregar = () => funcao().then(({ data, erro }) => setEstado({ data, erro, carregando: false }))
  useEffect(() => { recarregar() }, [])
  return { ...estado, recarregar }
}

export const iniciais = (nome) => {
  const p = nome.split(' ')
  return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase()
}
