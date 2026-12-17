import type { Metadata } from "next";
import { LandingPage } from "@/components/sites/infinity-contabilidade/shared/LandingPage";

const TITLE = "Perícia Contábil e Laudo de Financiamento em Anápolis | Infinity Contabilidade";
const DESCRIPTION =
  "Laudo contábil de contratos de financiamento, com cálculo de juros e encargos. Contador com registro no CRC/GO em Anápolis.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/pericia-contabil" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/pericia-contabil" },
};

export default function Page() {
  return (
    <LandingPage
      title="Perícia contábil e laudo de financiamento em Anápolis"
      subtitle="Analisamos o seu contrato de financiamento e entregamos um laudo técnico com o cálculo de juros e encargos, assinado por contador com registro no CRC/GO."
      cta="Pedir orçamento pelo WhatsApp"
      whatsappMessage="Olá! Vim pelo Google e quero um orçamento de laudo de financiamento."
      features={{
        heading: "O que analisamos",
        items: [
          { title: "Financiamento de veículos", description: "Taxa contratada, parcelas, tarifas e evolução do saldo." },
          { title: "Financiamento de imóveis", description: "Sistema de amortização, índices de correção e encargos." },
          { title: "Contratos de crédito", description: "Empréstimos e contratos bancários de pessoas e empresas." },
          { title: "Apoio a advogados", description: "Parecer técnico e assistência em processos que exigem cálculo contábil." },
        ],
      }}
      steps={{
        heading: "Como funciona",
        items: [
          { title: "Envie o contrato", description: "Pode ser foto ou PDF, com os comprovantes de pagamento que você tiver." },
          { title: "Receba o orçamento", description: "O contador avalia o material e informa valor e prazo antes de começar." },
          { title: "Receba o laudo", description: "Documento com a memória de cálculo e a conclusão técnica." },
        ],
      }}
      about={{
        heading: "O que o laudo não faz",
        text: "O laudo é um trabalho técnico e imparcial: ele mostra o que os números dizem. Não negociamos contratos com bancos, não concedemos crédito e não prometemos resultado em processos. A orientação jurídica é do seu advogado.",
      }}
      faqs={[
        { q: "Quais documentos preciso enviar?", a: "O contrato completo e, se tiver, o extrato de evolução do financiamento e os comprovantes das parcelas pagas." },
        { q: "O laudo serve para usar em processo?", a: "Ele pode ser apresentado como parecer técnico da parte. Quem decide a estratégia é o seu advogado, e a avaliação da prova cabe ao juiz." },
        { q: "Quanto tempo demora?", a: "Depende do tipo de contrato e dos documentos. O prazo vai junto com o orçamento." },
      ]}
    />
  );
}
