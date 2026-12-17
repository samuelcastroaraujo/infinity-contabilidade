import type { Metadata } from "next";
import { LandingPage } from "@/components/sites/infinity-contabilidade/shared/LandingPage";

const TITLE = "Contabilidade para Empresas em Anápolis | Infinity Contabilidade";
const DESCRIPTION =
  "Contabilidade, fiscal e folha de pagamento para pequenas e médias empresas em Anápolis. Atendimento presencial e digital desde 2014.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/contabilidade-para-empresas" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/contabilidade-para-empresas" },
};

export default function Page() {
  return (
    <LandingPage
      title="Contabilidade para empresas em Anápolis"
      subtitle="Cuidamos do contábil, do fiscal e da folha da sua empresa, com suporte próximo de um contador. Atendimento presencial em Anápolis ou 100% digital, desde 2014."
      cta="Pedir proposta pelo WhatsApp"
      whatsappMessage="Olá! Vim pelo Google e quero uma proposta de contabilidade para a minha empresa."
      features={{
        heading: "O que fazemos pela sua empresa",
        items: [
          { title: "Assessoria contábil e fiscal", description: "Classificação, escrituração, análise contábil e relatórios para orientar suas decisões." },
          { title: "Folha e departamento pessoal", description: "Fechamento mensal da folha, admissões, demissões e obrigações acessórias." },
          { title: "Trabalhista e financeiro", description: "Suporte nas obrigações trabalhistas e apoio no planejamento financeiro." },
          { title: "Nota fiscal eletrônica", description: "Implantação do emissor e suporte no dia a dia da sua equipe." },
        ],
      }}
      steps={{
        heading: "Quer trocar de contador?",
        items: [
          { title: "Conversa inicial", description: "Entendemos a situação atual da empresa e o que você precisa." },
          { title: "Migração assistida", description: "Cuidamos da transição com o seu contador anterior." },
          { title: "Rotina em dia", description: "A contabilidade passa a rodar com a nossa equipe, com suporte humano sempre que precisar." },
        ],
      }}
      about={{
        heading: "Quem atendemos",
        text: "Comércio e prestadores de serviço em geral, clínicas e profissionais de saúde, empresas de tecnologia, agências e escritórios de engenharia, arquitetura e advocacia.",
      }}
      faqs={[
        { q: "Quanto custa a contabilidade?", a: "O valor depende do regime tributário, do volume de notas e do número de funcionários. Mande esses dados pelo WhatsApp e enviamos uma proposta." },
        { q: "O atendimento é presencial ou online?", a: "Os dois. Você pode vir ao escritório na Vila Santa Isabel ou resolver tudo à distância." },
        { q: "Preciso falar com o contador atual antes de trocar?", a: "Nossa equipe cuida da transição com o escritório anterior e acompanha você em cada etapa." },
      ]}
    />
  );
}
