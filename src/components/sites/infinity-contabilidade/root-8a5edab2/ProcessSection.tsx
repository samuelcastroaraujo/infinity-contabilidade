"use client";

import { CheckCircle2, FileCheck2, Headphones, Repeat } from "lucide-react";
import { ProcessTabs, type ProcessTab } from "../shared/ProcessTabs";

// As etapas de abertura de empresa ficam em /abrir-empresa (ver
// OpenCompanyProcess): a página inicial é destino de anúncios do Google Ads.
const TABS: ProcessTab[] = [
  {
    id: "trocar",
    label: "Trocar de contador",
    icon: Repeat,
    steps: [
      { icon: Headphones, title: "Diagnóstico gratuito", description: "Avaliamos sua situação fiscal atual e identificamos oportunidades de economia." },
      { icon: FileCheck2, title: "Migração assistida", description: "Cuidamos de toda a transição com seu contador anterior, sem burocracia para você." },
      { icon: CheckCircle2, title: "Pronto, é só continuar crescendo!", description: "Sua contabilidade passa a rodar 100% online, com suporte humano sempre que precisar." },
    ],
  },
];

export function ProcessSection() {
  return (
    <ProcessTabs
      heading="Troque de contador sem burocracia"
      intro="Da escolha do melhor regime tributário até a rotina contábil do dia a dia, cuidamos de tudo para você empreender com segurança. Veja como é simples trazer sua contabilidade para a Infinity."
      tabs={TABS}
    />
  );
}
