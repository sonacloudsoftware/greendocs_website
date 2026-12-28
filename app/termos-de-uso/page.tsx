import type { Metadata } from 'next'

import { LegalPage } from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Termos de Uso — Green Vault App',
  description:
    'Termos de Uso do Green Vault App: condições gerais da plataforma, planos de assinatura recorrente mensal com pagamento exclusivamente via Pix e LGPD.',
}

export default function TermosDeUsoPage() {
  return <LegalPage activeSection="termos" />
}
