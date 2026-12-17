"use client";

import { BarChart3, CheckCircle2, FileCheck2, FileText, Headphones } from "lucide-react";
import {
  ProcessTabs,
  type ProcessTab,
} from "@/components/sites/infinity-contabilidade/shared/ProcessTabs";

const TABS: ProcessTab[] = [
  {
    id: "abrir",
    label: "Abrir empresa",
    icon: FileText,
    steps: [
      {
        icon: Headphones,
        title: "Consultoria especializada",
        description:
          "Nosso time de contadores vai ajudar você a escolher o melhor regime tributário e estrutura para otimizar a contabilidade da sua empresa, com contratação mediante pagamento da primeira mensalidade.",
      },
      {
        icon: FileCheck2,
        title: "Abertura da sua empresa",
        description:
          "Assumimos toda a parte burocrática e iniciamos o processo de abertura da sua empresa, atualizando sobre todas as etapas do processo.",
      },
      {
        icon: CheckCircle2,
        title: "Seu CNPJ está pronto!",
        description:
          "Após a validação com você e a prefeitura da sua cidade, sua empresa está aberta! Agora, nós assumimos a sua contabilidade e você pode focar no que importa: fazer a sua empresa crescer.",
      },
    ],
  },
  {
    id: "migrar",
    label: "Migrar de MEI para ME",
    icon: BarChart3,
    steps: [
      { icon: Headphones, title: "Análise de faturamento", description: "Verificamos o momento certo para migrar do MEI para ME sem perder benefícios." },
      { icon: FileCheck2, title: "Enquadramento tributário", description: "Definimos o regime ideal para reduzir impostos na nova estrutura." },
      { icon: CheckCircle2, title: "Empresa migrada com segurança", description: "Você segue crescendo com uma contabilidade preparada para o próximo passo." },
    ],
  },
];

export function OpenCompanyProcess() {
  return (
    <ProcessTabs
      heading="Uma contabilidade que te acompanha desde o início"
      intro="Da escolha do regime tributário até a empresa pronta para funcionar, veja como é simples abrir sua empresa ou migrar de MEI para ME com a Infinity."
      tabs={TABS}
    />
  );
}
