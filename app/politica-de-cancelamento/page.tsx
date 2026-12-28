import type { Metadata } from 'next'

import { LegalPage } from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Política de Cancelamento e Reembolso — Green Vault App',
  description:
    'Política de Cancelamento e Reembolso da assinatura recorrente mensal do Green Vault App, incluindo direito de arrependimento de 7 dias conforme o Código de Defesa do Consumidor.',
}

export default function PoliticaDeCancelamentoPage() {
  return <LegalPage activeSection="cancelamento" />
}
