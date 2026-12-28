import Link from 'next/link'
import {
  ArrowLeft,
  CalendarClock,
  CheckCircle2,
  FileText,
  Mail,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react'

import { SiteBrand } from '@/components/site-brand'

type LegalSection = 'termos' | 'cancelamento'

interface LegalPageProps {
  activeSection: LegalSection
}

const highlights = [
  {
    icon: RefreshCw,
    label: 'Modalidade de cobrança',
    value: 'Assinatura recorrente mensal',
    detail: 'Planos Básico e Premium com pagamento exclusivamente via Pix (além de Free Trial gratuito de 15 dias).',
  },
  {
    icon: ShieldCheck,
    label: 'Direito de arrependimento',
    value: '7 dias corridos (CDC)',
    detail: 'Reembolso integral garantido em até 7 dias após a contratação inicial, conforme Art. 49 da Lei nº 8.078/1990.',
  },
  {
    icon: CalendarClock,
    label: 'Cancelamento flexível',
    value: 'Sem fidelidade ou multa',
    detail: 'Cancele a qualquer momento antes do próximo ciclo para interromper cobranças futuras.',
  },
]

export function LegalPage({ activeSection }: LegalPageProps) {
  const isTermos = activeSection === 'termos'

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <SiteBrand href="/" />

          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex" aria-label="Navegação legal">
            <Link
              href="/termos-de-uso"
              className={
                isTermos
                  ? 'font-semibold text-primary'
                  : 'transition-colors hover:text-foreground'
              }
            >
              Termos de Uso
            </Link>
            <Link
              href="/politica-de-cancelamento"
              className={
                !isTermos
                  ? 'font-semibold text-primary'
                  : 'transition-colors hover:text-foreground'
              }
            >
              Cancelamento e Reembolso
            </Link>
            <Link href="/#planos" className="transition-colors hover:text-foreground">
              Planos
            </Link>
            <Link href="/#contato" className="transition-colors hover:text-foreground">
              Contato
            </Link>
          </nav>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3.5 py-2 text-sm font-medium text-foreground transition hover:bg-muted"
          >
            <ArrowLeft size={15} />
            Voltar ao site
          </Link>
        </div>
      </header>

      <section className="border-b border-border/60 bg-[linear-gradient(135deg,var(--background)_0%,var(--mint)_65%,var(--teal-soft)_100%)]">
        <div className="mx-auto max-w-5xl px-5 py-14 lg:px-8 lg:py-20">
          <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            <span className="h-px w-7 bg-primary/40" />
            Documentos Legais · Green Vault App
          </p>
          <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-tight tracking-[-0.045em] sm:text-5xl">
            {isTermos ? 'Termos de Uso' : 'Política de Cancelamento e Reembolso'}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            {isTermos ? (
              <>
                Condições gerais de acesso e utilização do Green Vault App, incluindo os planos em{' '}
                <strong className="font-semibold text-foreground">assinatura recorrente mensal</strong> com pagamento{' '}
                <strong className="font-semibold text-foreground">exclusivamente via Pix</strong>, responsabilidades e
                proteção de dados.
              </>
            ) : (
              <>
                Regras claras para cancelamento da{' '}
                <strong className="font-semibold text-foreground">assinatura recorrente mensal</strong>, estorno{' '}
                <strong className="font-semibold text-foreground">exclusivamente via Pix</strong> e garantia do{' '}
                <strong className="font-semibold text-foreground">direito de arrependimento de 7 dias</strong> previsto
                no Código de Defesa do Consumidor.
              </>
            )}
          </p>

          <div className="mt-8 flex flex-wrap gap-3" role="tablist" aria-label="Documentos legais">
            <Link
              href="/termos-de-uso"
              role="tab"
              aria-selected={isTermos}
              className={
                isTermos
                  ? 'inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm'
                  : 'inline-flex items-center gap-2 rounded-lg border border-border bg-background/80 px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-background'
              }
            >
              <FileText size={16} />
              Termos de Uso
            </Link>
            <Link
              href="/politica-de-cancelamento"
              role="tab"
              aria-selected={!isTermos}
              className={
                !isTermos
                  ? 'inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm'
                  : 'inline-flex items-center gap-2 rounded-lg border border-border bg-background/80 px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-background'
              }
            >
              <ShieldCheck size={16} />
              Política de Cancelamento e Reembolso
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {highlights.map(({ icon: Icon, label, value, detail }) => (
              <div
                key={label}
                className="rounded-2xl border border-primary/15 bg-background/90 p-5 shadow-sm backdrop-blur"
              >
                <div className="mb-3 grid size-9 place-items-center rounded-lg bg-mint text-primary">
                  <Icon size={18} />
                </div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
                <p className="mt-1 text-base font-semibold text-foreground">{value}</p>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-5 py-14 lg:px-8 lg:py-20">
        {isTermos ? (
          <div className="space-y-14">
            <TermsContent />
            <div className="rounded-2xl border border-border bg-muted/40 p-6 sm:p-8">
              <h2 className="text-xl font-semibold tracking-tight">Política de Cancelamento e Reembolso</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Consulte também as regras de cancelamento da assinatura recorrente, o direito de arrependimento de 7
                dias (Código de Defesa do Consumidor) e os prazos de estorno via Pix.
              </p>
              <Link
                href="/politica-de-cancelamento"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-95"
              >
                <ShieldCheck size={16} />
                Ler Política de Cancelamento e Reembolso
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-14">
            <CancellationContent />
            <div className="rounded-2xl border border-border bg-muted/40 p-6 sm:p-8">
              <h2 className="text-xl font-semibold tracking-tight">Termos de Uso completos</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Esta política integra os Termos de Uso do Green Vault App. Consulte também as condições gerais de uso
                da plataforma, planos, responsabilidades e privacidade.
              </p>
              <Link
                href="/termos-de-uso"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-95"
              >
                <FileText size={16} />
                Ler Termos de Uso completos
              </Link>
            </div>
          </div>
        )}

        <section className="mt-14 rounded-2xl border border-primary/20 bg-mint/40 p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Atendimento e Suporte</p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight">Dúvidas, cancelamentos ou reembolsos</h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                Para exercer o direito de arrependimento, solicitar cancelamento de assinatura ou esclarecer dúvidas
                sobre cobranças, fale diretamente com a equipe da SonaCloud Software.
              </p>
            </div>
            <a
              href="mailto:sonacloudsoftware@gmail.com"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:-translate-y-0.5"
            >
              <Mail size={16} />
              sonacloudsoftware@gmail.com
            </a>
          </div>
        </section>
      </div>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <SiteBrand href="/" />
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/termos-de-uso" className="transition-colors hover:text-primary">
              Termos de Uso
            </Link>
            <Link href="/politica-de-cancelamento" className="transition-colors hover:text-primary">
              Cancelamento e Reembolso
            </Link>
            <p>© 2026 Green Vault App · SonaCloud Software</p>
          </div>
        </div>
      </footer>
    </main>
  )
}

function TermsContent() {
  return (
    <article className="space-y-10">
      <div className="border-b border-border pb-6">
        <h2 className="text-3xl font-semibold tracking-tight">Condições Gerais de Uso</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Última atualização: dezembro de 2026 · Plataforma: Green Vault App (greenvaultapp.com.br) · Responsável:
          SonaCloud Software.
        </p>
      </div>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground">1. Objeto e Aceitação</h3>
        <p className="text-sm leading-7 text-muted-foreground">
          Estes Termos de Uso regulam o acesso e a utilização do <strong className="text-foreground">Green Vault App</strong>,
          plataforma digital disponibilizada no modelo Software como Serviço (SaaS) pela{' '}
          <strong className="text-foreground">SonaCloud Software</strong>, voltada para gestão documental, controle de
          prazos, governança corporativa e pesquisa assistida por inteligência artificial.
        </p>
        <p className="text-sm leading-7 text-muted-foreground">
          Ao criar uma conta, iniciar o período de avaliação gratuita ou contratar qualquer plano pago, o usuário e a
          organização representada declaram ter lido, compreendido e concordado integralmente com estes Termos de Uso e
          com a Política de Cancelamento e Reembolso.
        </p>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground">2. Cadastro, Conta e Acesso</h3>
        <p className="text-sm leading-7 text-muted-foreground">
          A contratação dos planos é realizada pelo responsável (dono) da organização cadastrada na plataforma. O
          contratante é responsável pela veracidade das informações fornecidas, pela gestão de permissões dos
          colaboradores convidados para o workspace e pela confidencialidade das credenciais de acesso.
        </p>
        <p className="text-sm leading-7 text-muted-foreground">
          Após a confirmação do pagamento, o acesso ao plano contratado é liberado de forma digital diretamente no
          ambiente da plataforma (<span className="font-medium text-foreground">greenvaultapp.com.br/vault</span>),
          vinculado à conta da organização.
        </p>
      </section>

      <section className="space-y-4">
        <h3 className="text-lg font-semibold text-foreground">3. Planos e Modalidade de Cobrança</h3>
        <p className="text-sm leading-7 text-muted-foreground">
          O Green Vault App oferece planos pagos na modalidade de{' '}
          <strong className="text-foreground">assinatura recorrente mensal</strong>, além de um período de avaliação
          gratuita:
        </p>
        <ul className="grid gap-3 text-sm leading-6 text-muted-foreground">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 size={17} className="mt-1 shrink-0 text-primary" />
            <span>
              <strong className="text-foreground">Free Trial (Gratuito — 15 dias):</strong> acesso avaliativo por 15
              dias corridos, com 1 organização, até 10 funcionários, 5 GB de armazenamento e acesso à pesquisa com IA,
              sem cobrança durante o período de teste.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 size={17} className="mt-1 shrink-0 text-primary" />
            <span>
              <strong className="text-foreground">Plano Básico (Assinatura Recorrente Mensal):</strong> cobrança mensal
              recorrente para 1 organização, até 10 funcionários, 15 GB de armazenamento e acesso à pesquisa com IA.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 size={17} className="mt-1 shrink-0 text-primary" />
            <span>
              <strong className="text-foreground">Plano Premium (Assinatura Recorrente Mensal):</strong> cobrança mensal
              recorrente com acesso completo para múltiplas organizações, funcionários ilimitados, armazenamento
              ilimitado, todos os módulos e pesquisa com IA. Neste plano, o custo variável de armazenamento em nuvem
              (AWS) utilizado pela organização é repassado de forma transparente na fatura.
            </span>
          </li>
        </ul>
        <p className="text-sm leading-7 text-muted-foreground">
          O pagamento das assinaturas é aceito <strong className="text-foreground">exclusivamente via Pix</strong>,
          processado por provedor de pagamentos homologado. A assinatura possui cobrança mensal recorrente até que seja
          cancelada pelo contratante. Eventuais reajustes de preço serão comunicados com antecedência mínima de 30
          (trinta) dias por e-mail.
        </p>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground">4. Uso Adequado e Responsabilidades</h3>
        <p className="text-sm leading-7 text-muted-foreground">
          O contratante compromete-se a utilizar o Green Vault App de forma lícita, ética e em conformidade com a
          legislação brasileira vigente, não podendo armazenar ou distribuir conteúdo ilícito, violar direitos de
          terceiros, tentar explorar vulnerabilidades técnicas ou realizar engenharia reversa da plataforma.
        </p>
        <p className="text-sm leading-7 text-muted-foreground">
          Todos os documentos, arquivos e dados inseridos pela organização permanecem de propriedade exclusiva do
          contratante. A SonaCloud Software atua como operadora técnica da infraestrutura para disponibilização do
          serviço, adotando boas práticas de segurança e controle de acesso.
        </p>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground">5. Propriedade Intelectual e Disponibilidade</h3>
        <p className="text-sm leading-7 text-muted-foreground">
          A marca Green Vault App, o código-fonte, interfaces, fluxos, textos e demais elementos do software são de
          propriedade exclusiva da SonaCloud Software. A assinatura concede licença de uso não exclusiva, intransferível
          e revogável enquanto o plano estiver ativo.
        </p>
        <p className="text-sm leading-7 text-muted-foreground">
          Empregamos esforços contínuos para manter alta disponibilidade da plataforma, podendo ocorrer janelas
          programadas de manutenção ou instabilidades momentâneas decorrentes de serviços terceiros de infraestrutura.
        </p>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground">6. Privacidade e Proteção de Dados (LGPD)</h3>
        <p className="text-sm leading-7 text-muted-foreground">
          O tratamento de dados pessoais cadastrais e operacionais ocorre em conformidade com a Lei Geral de Proteção de
          Dados Pessoais (Lei nº 13.709/2018 — LGPD), exclusivamente para viabilizar o funcionamento da plataforma,
          faturamento, suporte ao cliente e cumprimento de obrigações legais.
        </p>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground">7. Alterações dos Termos e Foro</h3>
        <p className="text-sm leading-7 text-muted-foreground">
          Estes Termos de Uso podem ser atualizados periodicamente para refletir melhorias no serviço ou exigências
          legais. A versão vigente estará sempre disponível nesta página. Fica eleito o foro do domicílio do consumidor
          ou, nas relações exclusivamente empresariais, o foro da comarca da sede da SonaCloud Software, conforme a
          legislação brasileira aplicável.
        </p>
      </section>
    </article>
  )
}

function CancellationContent() {
  return (
    <article id="cancelamento-e-reembolso" className="scroll-mt-24 space-y-10">
      <div className="border-b border-border pb-6">
        <h2 className="text-3xl font-semibold tracking-tight">Regras de Cancelamento e Reembolso</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Última atualização: dezembro de 2026 · Plataforma: Green Vault App (greenvaultapp.com.br) · Responsável:
          SonaCloud Software.
        </p>
      </div>

      <section className="rounded-2xl border-2 border-primary/30 bg-mint/45 p-6 sm:p-7">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
            <ShieldCheck size={20} />
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">
              1. Direito de Arrependimento — 7 dias (Código de Defesa do Consumidor)
            </h3>
            <p className="text-sm leading-7 text-foreground/85">
              Em estrito cumprimento ao <strong>Art. 49 do Código de Defesa do Consumidor (Lei nº 8.078/1990)</strong>,
              o cliente que contratar qualquer plano pago do Green Vault App pela internet tem o direito garantido de se
              arrepender da contratação no prazo de até <strong>7 (sete) dias corridos</strong> contados a partir da
              data da contratação inicial ou da liberação do acesso pago.
            </p>
            <p className="text-sm leading-7 text-foreground/85">
              Dentro desse prazo de 7 dias, o cancelamento pode ser solicitado sem necessidade de justificativa e sem
              qualquer multa ou retenção, com <strong>reembolso integral (100% do valor pago)</strong>.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground">
          2. Natureza da Cobrança: Assinatura Recorrente Mensal
        </h3>
        <p className="text-sm leading-7 text-muted-foreground">
          Os planos pagos do Green Vault App (<strong className="text-foreground">Básico</strong> e{' '}
          <strong className="text-foreground">Premium</strong>) operam exclusivamente na modalidade de{' '}
          <strong className="text-foreground">assinatura recorrente mensal</strong>, com pagamento realizado{' '}
          <strong className="text-foreground">exclusivamente via Pix</strong>, não havendo cobrança de taxa de adesão
          em pagamento único. O período <strong className="text-foreground">Free Trial de 15 dias</strong> é totalmente
          gratuito e não gera cobrança sem a contratação expressa de um plano pago.
        </p>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground">
          3. Cancelamento da Assinatura após o Prazo de 7 Dias
        </h3>
        <p className="text-sm leading-7 text-muted-foreground">
          O contratante pode cancelar a assinatura recorrente a qualquer momento, sem fidelidade e sem cobrança de multa
          rescisória.
        </p>
        <ul className="grid gap-3 text-sm leading-6 text-muted-foreground">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 size={17} className="mt-1 shrink-0 text-primary" />
            <span>
              Ao solicitar o cancelamento após os 7 dias iniciais, a renovação automática é interrompida imediatamente e
              nenhuma nova mensalidade será cobrada nos ciclos seguintes.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 size={17} className="mt-1 shrink-0 text-primary" />
            <span>
              O acesso da organização aos recursos do plano permanece ativo até o término do período mensal já pago.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 size={17} className="mt-1 shrink-0 text-primary" />
            <span>
              Mensalidades de ciclos já iniciados após o prazo legal de 7 dias não são reembolsadas proporcionalmente,
              salvo em casos de cobrança indevida, duplicidade ou falha técnica comprovada de responsabilidade da
              plataforma.
            </span>
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground">4. Como Solicitar Cancelamento ou Reembolso</h3>
        <p className="text-sm leading-7 text-muted-foreground">
          A solicitação pode ser feita diretamente pelo dono da organização por meio de um dos canais abaixo:
        </p>
        <ul className="grid gap-2.5 text-sm leading-6 text-muted-foreground">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 size={17} className="mt-1 shrink-0 text-primary" />
            <span>
              Enviando um e-mail para{' '}
              <a
                href="mailto:sonacloudsoftware@gmail.com"
                className="font-semibold text-primary underline underline-offset-4"
              >
                sonacloudsoftware@gmail.com
              </a>{' '}
              com o assunto <em>&ldquo;Cancelamento / Reembolso — Green Vault App&rdquo;</em>, informando o e-mail de
              cadastro e o nome da organização.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 size={17} className="mt-1 shrink-0 text-primary" />
            <span>
              Pelo formulário de contato disponível em{' '}
              <Link href="/#contato" className="font-semibold text-primary underline underline-offset-4">
                greenvaultapp.com.br/#contato
              </Link>
              .
            </span>
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground">5. Prazo e Forma de Estorno</h3>
        <p className="text-sm leading-7 text-muted-foreground">
          Como a única forma de pagamento aceita na plataforma é o <strong className="text-foreground">Pix</strong>,
          confirmada a elegibilidade do reembolso (direito de arrependimento em até 7 dias ou cobrança indevida), nossa
          equipe confirma a solicitação em até <strong className="text-foreground">2 (dois) dias úteis</strong> e
          realiza o estorno <strong className="text-foreground">via Pix</strong> diretamente para a conta de origem em
          até <strong className="text-foreground">5 (cinco) dias úteis</strong> após a confirmação.
        </p>
      </section>

      <section className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground">6. Retenção e Exportação de Dados após Cancelamento</h3>
        <p className="text-sm leading-7 text-muted-foreground">
          Antes do encerramento definitivo do ciclo pago, o contratante pode exportar seus documentos diretamente da
          plataforma. Após o encerramento da assinatura, os dados poderão ser mantidos de forma segura por até 30
          (trinta) dias para eventual reativação ou solicitação de exportação, sendo posteriormente excluídos,
          ressalvadas obrigações legais de guarda.
        </p>
      </section>
    </article>
  )
}
