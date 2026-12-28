'use client'

import Link from 'next/link'
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BellRing,
  Bot,
  CircleCheck,
  Columns3,
  FileCheck2,
  Leaf,
  Menu,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'

import { getSiteLogoSrc } from '@/lib/assets/logo'

const features = [
  {
    icon: FileCheck2,
    title: 'Documentação viva',
    text: 'Um único espaço para guias, políticas e decisões que evoluem com o seu produto.',
  },
  {
    icon: BellRing,
    title: 'Prazos sob controle',
    text: 'Alertas inteligentes ajudam sua equipe a manter cada renovação e evidência em dia.',
  },
  {
    icon: ShieldCheck,
    title: 'Governança sem atrito',
    text: 'Permissões claras, histórico completo e tranquilidade para auditorias.',
  },
  {
    icon: Bot,
    title: 'Pesquisa com IA',
    text: 'Converse com um chatbot treinado no seu acervo para encontrar respostas, resumir documentos e descobrir conexões em segundos.',
  },
]

const steps = [
  ['01', 'Conecte seu workspace', 'Reúna as fontes importantes em um ambiente organizado.'],
  ['02', 'Defina responsáveis', 'Distribua ownership e prazos sem depender de planilhas.'],
  ['03', 'Acompanhe com clareza', 'Tenha visibilidade do que está atualizado, pendente ou em risco.'],
]

const plans = [
  {
    id: 'free-trial',
    title: 'Free Trial',
    price: 'Grátis',
    hint: '15 dias',
    cta: 'Começar grátis',
    href: 'https://greenvaultapp.com.br/vault/login',
    highlighted: false,
    features: [
      '1 organização',
      'Até 10 funcionários',
      '5 GB de armazenamento',
      'Acesso à pesquisa com IA',
    ],
  },
  {
    id: 'basico',
    title: 'Básico',
    price: 'Mensal',
    hint: 'assinatura recorrente',
    cta: 'Comprar',
    href: '#contato',
    highlighted: false,
    features: [
      '1 organização',
      'Até 10 funcionários',
      '15 GB de armazenamento',
      'Acesso à pesquisa com IA',
    ],
  },
  {
    id: 'premium',
    title: 'Premium',
    price: 'Mensal',
    hint: 'acesso completo',
    cta: 'Comprar',
    href: '#contato',
    highlighted: true,
    features: [
      'N organizações',
      'Funcionários ilimitados',
      'Armazenamento ilimitado',
      'Acesso a todos os módulos',
      'Acesso à pesquisa com IA',
    ],
    note: 'O valor de armazenamento da AWS é repassado na fatura.',
  },
]

function BrandWordmark() {
  return (
    <span className="text-xl font-bold tracking-[-0.03em] text-primary">
      Green Vault <span className="text-ink">APP</span>
    </span>
  )
}

function BrandFallback() {
  return (
    <>
      <span className="grid size-11 place-items-center rounded-lg bg-primary text-primary-foreground">
        <Leaf size={20} strokeWidth={2.5} />
      </span>
      <BrandWordmark />
    </>
  )
}

function Brand() {
  const [logoFailed, setLogoFailed] = useState(false)

  return (
    <a href="#top" className="flex items-center gap-1.5" aria-label="Green Vault App — início">
      {logoFailed ? (
        <BrandFallback />
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getSiteLogoSrc()}
            alt=""
            width={56}
            height={56}
            className="h-12 w-auto shrink-0"
            onError={() => setLogoFailed(true)}
          />
          <BrandWordmark />
        </>
      )}
    </a>
  )
}

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
      <span className="h-px w-7 bg-primary/40" />
      {children}
    </p>
  )
}

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

const instagramHighlights = [
  {
    tag: 'Produto',
    title: 'Novidades do Green Vault App',
    text: 'Lançamentos, melhorias e recursos em primeira mão.',
    bg: 'bg-mint/70',
  },
  {
    tag: 'Engenharia',
    title: 'Bastidores da SonaCloud',
    text: 'Como projetamos software escalável, seguro e simples de usar.',
    bg: 'bg-muted/80',
  },
  {
    tag: 'Comunidade',
    title: 'Dicas de governança e IA',
    text: 'Boas práticas para manter a documentação sempre viva.',
    bg: 'bg-primary/10',
  },
]

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [contactSent, setContactSent] = useState(false)
  const [contactSubmitting, setContactSubmitting] = useState(false)
  const [contactError, setContactError] = useState<string | null>(null)

  useEffect(() => {
    function onScroll() {
      setShowBackToTop(window.scrollY > 400)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setContactError(null)

    const form = event.currentTarget
    const formData = new FormData(form)
    const payload = {
      name: String(formData.get('name') ?? ''),
      email: String(formData.get('email') ?? ''),
      message: String(formData.get('message') ?? ''),
    }

    setContactSubmitting(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      let data: { error?: string } = {}

      try {
        data = (await response.json()) as { error?: string }
      } catch {
        setContactError('Resposta inválida do servidor. Tente novamente.')
        return
      }

      if (!response.ok) {
        setContactError(data.error ?? 'Não foi possível enviar sua mensagem.')
        return
      }

      setContactSent(true)
      form.reset()
    } catch {
      setContactError('Não foi possível enviar sua mensagem. Verifique sua conexão e tente novamente.')
    } finally {
      setContactSubmitting(false)
    }
  }

  return (
    <main id="top" className="min-h-screen overflow-hidden bg-background">
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <Brand />

          <nav
            className="hidden items-center gap-6 text-sm text-muted-foreground md:flex lg:gap-8"
            aria-label="Navegação principal"
          >
            <a className="transition-colors hover:text-foreground" href="#produto">
              Produto
            </a>
            <a className="transition-colors hover:text-foreground" href="#como-funciona">
              Como funciona
            </a>
            <a className="transition-colors hover:text-foreground" href="#pesquisa-ia">
              Pesquisa com IA
            </a>
            <a className="transition-colors hover:text-foreground" href="#kanban">
              Kanban
            </a>
            <a className="transition-colors hover:text-foreground" href="#planos">
              Planos
            </a>
            <a className="transition-colors hover:text-foreground" href="#contato">
              Contato
            </a>
            <Link className="transition-colors hover:text-foreground" href="/termos-de-uso">
              Termos de Uso
            </Link>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a href="/vault" className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground">
              Entrar
            </a>
            <a
              href="https://greenvaultapp.com.br/vault/login"
              className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5"
            >
              Começar agora
            </a>
          </div>

          <button
            type="button"
            className="rounded-md p-2 text-foreground md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-border bg-background px-5 py-5 md:hidden" aria-label="Menu móvel">
            <div className="flex flex-col gap-5 text-sm">
              <a href="#produto" onClick={() => setMenuOpen(false)}>
                Produto
              </a>
              <a href="#como-funciona" onClick={() => setMenuOpen(false)}>
                Como funciona
              </a>
              <a href="#planos" onClick={() => setMenuOpen(false)}>
                Planos
              </a>
              <a href="#contato" onClick={() => setMenuOpen(false)}>
                Contato
              </a>
              <Link href="/termos-de-uso" onClick={() => setMenuOpen(false)}>
                Termos de Uso
              </Link>
              <Link href="/politica-de-cancelamento" onClick={() => setMenuOpen(false)}>
                Cancelamento e Reembolso
              </Link>
              <a href="/vault" onClick={() => setMenuOpen(false)}>
                Entrar
              </a>
              <a
                href="#contato"
                className="w-fit rounded-lg bg-primary px-4 py-2.5 font-semibold text-primary-foreground"
              >
                Começar agora
              </a>
            </div>
          </nav>
        )}
      </header>

      <section
        className="relative border-b border-border/60 bg-[linear-gradient(135deg,var(--background)_0%,var(--mint)_58%,var(--teal-soft)_100%)]"
        aria-labelledby="hero-title"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-16 md:pt-24 lg:grid-cols-[1.04fr_.96fr] lg:items-center lg:px-8 lg:pb-28">
          <div className="animate-rise">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/70 px-3 py-1.5 text-xs font-semibold text-primary">
              <Sparkles size={14} /> Documentação que faz a diferença
            </div>
            <h1
              id="hero-title"
              className="max-w-3xl text-balance text-5xl font-semibold leading-[1.03] tracking-[-0.065em] text-foreground sm:text-6xl lg:text-[76px]"
            >
              Organize o conhecimento.
              <br />
              <span className="text-primary">Cuide do futuro.</span>
            </h1>
            <p className="mt-7 max-w-xl text-pretty text-lg leading-8 text-muted-foreground">
              Green Vault App transforma documentação e governança em uma rotina simples, rastreável e preparada para
              crescer com seu negócio.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contato"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/15 transition-all hover:-translate-y-0.5 hover:shadow-xl"
              >
                Conheça o Green Vault App{' '}
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#produto"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-background/70 px-5 py-3.5 text-sm font-semibold text-foreground hover:bg-background"
              >
                <Search size={16} /> Ver como funciona
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <CircleCheck size={16} className="text-primary" /> Setup em minutos
              </span>
              <span className="flex items-center gap-2">
                <CircleCheck size={16} className="text-primary" /> Feito para times modernos
              </span>
            </div>
          </div>

          <div
            className="relative min-h-[360px] lg:min-h-[490px]"
            aria-label="Ilustração de uma documentação conectada à natureza"
          >
            <div className="absolute inset-x-8 top-10 bottom-0 rounded-[2rem] bg-primary/10 blur-2xl" />
            <div className="relative flex h-full min-h-[360px] items-end justify-center overflow-hidden rounded-[2rem] border border-primary/15 bg-[linear-gradient(160deg,#dff3e7_0%,#a9dcc2_58%,#4da27f_100%)] p-8 shadow-[0_24px_70px_-28px_rgba(20,105,70,.45)] lg:min-h-[490px]">
              <div className="absolute right-8 top-8 rounded-full border border-white/60 bg-white/60 px-3 py-1.5 text-xs font-semibold text-primary backdrop-blur">
                Workspace sustentável
              </div>
              <div className="absolute left-8 top-24 h-28 w-28 rounded-full border border-white/50 bg-white/20" />
              <div className="absolute bottom-0 left-0 right-0 h-[48%] bg-[linear-gradient(12deg,transparent_20%,rgba(255,255,255,.3)_21%,transparent_22%),linear-gradient(-12deg,transparent_30%,rgba(255,255,255,.22)_31%,transparent_32%)] opacity-70" />
              <div className="relative z-10 w-full max-w-[360px] rounded-2xl border border-white/70 bg-background/90 p-5 shadow-2xl backdrop-blur">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Visão geral</p>
                    <p className="mt-1 font-semibold">Saúde da documentação</p>
                  </div>
                  <div className="grid size-10 place-items-center rounded-full bg-mint text-primary">
                    <Leaf size={20} />
                  </div>
                </div>
                <div className="mt-5 flex items-end gap-3">
                  <span className="text-4xl font-semibold tracking-tight text-primary">92%</span>
                  <span className="mb-1 text-xs font-medium text-primary">+12% este mês</span>
                </div>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-muted">
                  <div className="h-full w-[92%] rounded-full bg-primary" />
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-muted/70 p-3">
                    <p className="text-[11px] text-muted-foreground">Atualizados</p>
                    <p className="mt-1 text-lg font-semibold">148</p>
                  </div>
                  <div className="rounded-lg bg-muted/70 p-3">
                    <p className="text-[11px] text-muted-foreground">Em revisão</p>
                    <p className="mt-1 text-lg font-semibold">06</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="produto" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div>
            <SectionEyebrow>Por que Green Vault App</SectionEyebrow>
            <h2 className="max-w-lg text-balance text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">
              Menos ruído.
              <br />
              <span className="text-primary">Mais confiança.</span>
            </h2>
          </div>
          <p className="max-w-xl text-pretty text-lg leading-8 text-muted-foreground">
            Quando a informação certa está no lugar certo, as decisões ficam mais rápidas, os riscos diminuem e
            sua equipe pode focar no que realmente importa.
          </p>
        </div>
        <div
          id="recursos"
          className="mt-14 grid divide-y divide-border border-y border-border md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-4"
        >
          {features.map(({ icon: Icon, title, text }) => (
            <article key={title} className="group py-8 md:px-8 md:first:pl-0 md:last:pr-0">
              <div className="mb-7 grid size-11 place-items-center rounded-xl bg-mint text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon size={21} />
              </div>
              <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="como-funciona" className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <SectionEyebrow>Como funciona</SectionEyebrow>
            <h2 className="text-balance text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">
              Uma base sólida para
              <br />
              <span className="text-mint-strong">um trabalho mais leve.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-ink-muted">
              O Green Vault App combina organização, responsabilidade e inteligência para que cada pessoa encontre o
              contexto necessário antes de tomar uma decisão.
            </p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.map(([number, title, text]) => (
              <article key={number} className="border-t border-ink-line pt-6">
                <span className="font-mono text-sm text-mint-strong">{number}</span>
                <h3 className="mt-10 text-xl font-semibold">{title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-ink-muted">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="pesquisa-ia" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
          <div>
            <SectionEyebrow>Conhecimento acessível</SectionEyebrow>
            <h2 className="max-w-xl text-balance text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">
              Pesquise com IA.
              <br />
              <span className="text-primary">Decida com contexto.</span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground">
              Em vez de abrir dezenas de páginas, pergunte diretamente ao chatbot do Green Vault App. Ele pesquisa nas
              fontes autorizadas, sintetiza os pontos principais e mostra de onde veio cada resposta.
            </p>
            <ul className="mt-7 grid gap-3 text-sm text-foreground">
              <li className="flex items-start gap-3">
                <CircleCheck size={18} className="mt-0.5 shrink-0 text-primary" />
                Respostas baseadas nos documentos da sua organização
              </li>
              <li className="flex items-start gap-3">
                <CircleCheck size={18} className="mt-0.5 shrink-0 text-primary" />
                Referências para validar cada informação
              </li>
              <li className="flex items-start gap-3">
                <CircleCheck size={18} className="mt-0.5 shrink-0 text-primary" />
                Acesso respeitando permissões e níveis de confidencialidade
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-muted/50 p-4 shadow-sm sm:p-6">
            <div className="flex items-center gap-3 border-b border-border pb-4">
              <div className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                <Bot size={21} />
              </div>
              <div>
                <p className="font-semibold">Assistente Green Vault App</p>
                <p className="text-xs text-muted-foreground">Pesquisa segura no seu workspace</p>
              </div>
              <span className="ml-auto size-2 rounded-full bg-primary" />
            </div>
            <div className="grid gap-4 py-5 text-sm">
              <div className="ml-auto max-w-[82%] rounded-2xl rounded-br-sm bg-primary px-4 py-3 text-primary-foreground">
                Quando vence a licença de operação da unidade Campinas?
              </div>
              <div className="max-w-[88%] rounded-2xl rounded-bl-sm border border-border bg-background px-4 py-3 leading-6 text-foreground">
                <p>
                  Encontrei 2 documentos relevantes. A LO da unidade Campinas vence em 14/09/2027. Para a
                  renovação, são exigidos o relatório de monitoramento trimestral e a ART do responsável
                  técnico ambiental.
                </p>
                <p className="mt-3 text-xs font-medium text-primary">
                  Fontes: Licença de Operação · Condicionantes Ambientais · Relatório de Monitoramento
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-xs text-muted-foreground">
              <Sparkles size={14} className="text-primary" />
              Pergunte sobre licenças, prazos ou condicionantes
            </div>
          </div>
        </div>
      </section>

      <section id="kanban" className="border-y border-border bg-muted/40">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:px-8 lg:py-28">
          <div>
            <SectionEyebrow>Próximo módulo</SectionEyebrow>
            <h2 className="max-w-xl text-balance text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">
              Transforme conhecimento em ação com o{' '}
              <span className="text-primary">Kanban Green Vault App.</span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground">
              Em breve, sua equipe poderá transformar documentos, pendências e decisões em um fluxo visual de
              trabalho. Organize prioridades, acompanhe responsáveis e mantenha cada iniciativa avançando no ritmo
              certo.
            </p>
            <div className="mt-7 grid gap-3 text-sm">
              <div className="flex items-center gap-3">
                <CircleCheck size={18} className="text-primary" />
                Visualize todas as tarefas em um só lugar
              </div>
              <div className="flex items-center gap-3">
                <CircleCheck size={18} className="text-primary" />
                Conecte cards a documentos e políticas
              </div>
              <div className="flex items-center gap-3">
                <CircleCheck size={18} className="text-primary" />
                Acompanhe prazos, owners e próximos passos
              </div>
            </div>
            <a
              href="#contato"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/15 transition hover:-translate-y-0.5"
            >
              Quero acompanhar essa novidade <ArrowRight size={17} />
            </a>
          </div>
          <div className="rounded-2xl border border-border bg-background p-4 shadow-xl sm:p-6">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-xl bg-mint text-primary">
                  <Columns3 size={21} />
                </div>
                <div>
                  <p className="font-semibold">Roadmap de documentação</p>
                  <p className="text-xs text-muted-foreground">Atualizado agora · 8 itens</p>
                </div>
              </div>
              <span className="rounded-full bg-mint px-2.5 py-1 text-xs font-semibold text-primary">
                Em planejamento
              </span>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <div className="rounded-xl bg-muted/60 p-3">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-xs font-semibold">A fazer</p>
                  <span className="text-xs text-muted-foreground">3</span>
                </div>
                <div className="grid gap-2">
                  <div className="rounded-lg border border-border bg-background p-3 text-xs font-medium shadow-sm">
                    Revisar política de acessos
                  </div>
                  <div className="rounded-lg border border-border bg-background p-3 text-xs font-medium shadow-sm">
                    Mapear fontes críticas
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-mint/60 p-3">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-xs font-semibold">Em andamento</p>
                  <span className="text-xs text-muted-foreground">2</span>
                </div>
                <div className="grid gap-2">
                  <div className="rounded-lg border border-primary/15 bg-background p-3 text-xs font-medium shadow-sm">
                    Atualizar onboarding
                  </div>
                  <div className="rounded-lg border border-primary/15 bg-background p-3 text-xs font-medium shadow-sm">
                    Validar checklist
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-primary/10 p-3">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-xs font-semibold">Concluído</p>
                  <span className="text-xs text-muted-foreground">3</span>
                </div>
                <div className="grid gap-2">
                  <div className="rounded-lg border border-primary/15 bg-background p-3 text-xs font-medium shadow-sm">
                    Guia de segurança
                  </div>
                  <div className="rounded-lg border border-primary/15 bg-background p-3 text-xs font-medium shadow-sm">
                    Matriz de riscos
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="planos" className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <SectionEyebrow>Planos</SectionEyebrow>
          <h2 className="text-balance text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">
            Escolha o plano certo para
            <br />
            <span className="text-primary">começar a organizar.</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
            Da avaliação gratuita à operação completa. A contratação é feita pelo dono da organização.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={
                plan.highlighted
                  ? 'relative flex h-full flex-col rounded-2xl border-2 border-primary bg-mint/40 p-6 shadow-xl shadow-primary/10 sm:p-8'
                  : 'relative flex h-full flex-col rounded-2xl border border-border bg-background p-6 sm:p-8'
              }
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Mais completo
                </span>
              )}
              <p className="text-sm font-semibold text-primary">{plan.title}</p>
              <div className="mt-4 flex items-end gap-2">
                <span className="text-4xl font-semibold tracking-tight">{plan.price}</span>
                <span className="mb-1 text-sm text-muted-foreground">{plan.hint}</span>
              </div>
              <ul className="mt-8 grid gap-3 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CircleCheck size={18} className="mt-0.5 shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                {plan.note && (
                  <p className="mb-6 text-xs leading-5 text-muted-foreground">{plan.note}</p>
                )}
                <a
                  href={plan.href}
                  className={
                    plan.highlighted
                      ? 'inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/15 transition hover:-translate-y-0.5'
                      : 'inline-flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-5 py-3.5 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:bg-muted'
                  }
                >
                  {plan.cta} <ArrowRight size={17} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs leading-6 text-muted-foreground">
          Os planos pagos funcionam como assinatura recorrente mensal com pagamento exclusivamente via Pix, sem
          fidelidade. Consulte os{' '}
          <Link href="/termos-de-uso" className="font-medium text-primary underline underline-offset-4">
            Termos de Uso
          </Link>{' '}
          e a{' '}
          <Link href="/politica-de-cancelamento" className="font-medium text-primary underline underline-offset-4">
            Política de Cancelamento e Reembolso
          </Link>{' '}
          (incluindo o direito de arrependimento de 7 dias previsto no CDC).
        </p>
      </section>

      <section id="instagram" className="border-t border-border bg-muted/30">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:px-8 lg:py-24">
          <div>
            <SectionEyebrow>Instagram SonaCloud</SectionEyebrow>
            <h2 className="max-w-xl text-balance text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">
              Acompanhe a SonaCloud{' '}
              <span className="text-primary">no Instagram.</span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground">
              Fique por dentro das atualizações do Green Vault App, bastidores de desenvolvimento e conteúdos
              publicados pelo time da SonaCloud Software.
            </p>
            <a
              href="https://www.instagram.com/sona_softhouse/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2.5 rounded-lg bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/15 transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              <InstagramIcon size={18} />
              Seguir @sona_softhouse
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="rounded-2xl border border-border bg-background p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
              <div className="flex items-center gap-3.5">
                <div className="grid size-12 place-items-center rounded-full bg-gradient-to-tr from-primary via-teal to-mint-strong p-[2px]">
                  <div className="grid size-full place-items-center rounded-full bg-background text-primary">
                    <InstagramIcon size={20} />
                  </div>
                </div>
                <div>
                  <p className="text-base font-semibold tracking-tight text-foreground">@sona_softhouse</p>
                  <p className="text-xs text-muted-foreground">SonaCloud Software · Perfil oficial</p>
                </div>
              </div>
              <a
                href="https://www.instagram.com/sona_softhouse/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
              >
                Abrir perfil <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {instagramHighlights.map((item) => (
                <a
                  key={item.title}
                  href="https://www.instagram.com/sona_softhouse/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex flex-col justify-between rounded-xl border border-border/70 p-4 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md ${item.bg}`}
                >
                  <div>
                    <span className="inline-block rounded-full bg-background/80 px-2.5 py-1 text-[11px] font-semibold text-primary">
                      {item.tag}
                    </span>
                    <h3 className="mt-4 text-sm font-semibold leading-snug text-foreground">{item.title}</h3>
                    <p className="mt-2 text-xs leading-5 text-muted-foreground">{item.text}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    Ver no Instagram
                    <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="contato"
        className="bg-[linear-gradient(135deg,var(--primary),var(--teal))] text-primary-foreground"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:px-8 lg:py-24">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-primary-foreground/70">
              Fale com a gente
            </p>
            <h2 className="max-w-xl text-balance text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">
              Vamos dar mais clareza ao seu conhecimento.
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-primary-foreground/75">
              Conte um pouco sobre o seu time e descubra como o Green Vault App pode simplificar sua rotina.
            </p>
            <a
              href="mailto:sonacloudsoftware@gmail.com"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold underline decoration-primary-foreground/40 underline-offset-4 hover:decoration-primary-foreground"
            >
              sonacloudsoftware@gmail.com <ArrowRight size={16} />
            </a>
          </div>
          <form onSubmit={handleContactSubmit} className="rounded-2xl bg-background p-6 text-foreground shadow-2xl sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium">
                Nome
                <input
                  required
                  name="name"
                  type="text"
                  placeholder="Seu nome"
                  className="h-11 rounded-lg border border-border bg-background px-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                E-mail
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="voce@empresa.com"
                  className="h-11 rounded-lg border border-border bg-background px-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </label>
            </div>
            <label className="mt-5 grid gap-2 text-sm font-medium">
              Como podemos ajudar?
              <textarea
                required
                name="message"
                rows={4}
                placeholder="Fale sobre seu desafio..."
                className="resize-none rounded-lg border border-border bg-background px-3 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </label>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-5 text-muted-foreground">Responderemos em até um dia útil.</p>
              <button
                type="submit"
                disabled={contactSubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:shadow-none"
              >
                {contactSubmitting ? 'Enviando...' : contactSent ? 'Mensagem enviada' : 'Enviar mensagem'}{' '}
                <ArrowRight size={16} />
              </button>
            </div>
            {contactError && (
              <p role="alert" className="mt-4 text-sm font-medium text-destructive">
                {contactError}
              </p>
            )}
            {contactSent && (
              <p role="status" className="mt-4 text-sm font-medium text-primary">
                Recebemos sua mensagem. Em breve entraremos em contato.
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="bg-background">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <Brand />
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/termos-de-uso"
              className="font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              Termos de Uso
            </Link>
            <Link
              href="/politica-de-cancelamento"
              className="font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              Cancelamento e Reembolso
            </Link>
            <a
              href="https://www.instagram.com/sona_softhouse/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <InstagramIcon size={16} />
              @sona_softhouse
            </a>
            <p>© 2027 Green Vault App · SonaCloud Software</p>
          </div>
        </div>
      </footer>

      {showBackToTop && (
        <a
          href="#top"
          className="fixed bottom-6 right-6 z-50 grid size-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 hover:shadow-xl"
          aria-label="Voltar ao início"
        >
          <ArrowUp size={20} />
        </a>
      )}
    </main>
  )
}
