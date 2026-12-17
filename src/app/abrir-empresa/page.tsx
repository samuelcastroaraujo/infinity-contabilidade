import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Footer } from "@/components/sites/infinity-contabilidade/shared/Footer";
import { Header } from "@/components/sites/infinity-contabilidade/shared/Header";
import { OpenCompanyProcess } from "./OpenCompanyProcess";

export const metadata: Metadata = {
  title: "Abrir empresa em Anápolis | Infinity Contabilidade",
  description:
    "A Infinity Contabilidade orienta a abertura da sua empresa em Anápolis e região, da escolha do regime tributário ao início da contabilidade.",
  alternates: { canonical: "/abrir-empresa" },
};

const WHATSAPP_URL = `https://wa.me/5562991053454?text=${encodeURIComponent("Olá! Quero abrir minha empresa com a Infinity.")}`;

const FAQS = [
  {
    q: "Como abrir uma empresa em Anápolis-GO?",
    a: "O processo envolve definir a natureza jurídica, o regime tributário e registrar o CNPJ junto aos órgãos competentes. A Infinity Contabilidade orienta todo esse processo para empreendedores de Anápolis e região, cuidando da parte contábil e fiscal da abertura.",
  },
  {
    q: "Preciso de contador para abrir um MEI em Anápolis?",
    a: "A abertura do MEI pode ser feita diretamente pelo empreendedor, mas contar com um contador ajuda a evitar erros no enquadramento e a planejar a migração para microempresa quando o faturamento crescer.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function Page() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-primary-700 py-16 text-white lg:py-20">
          <Container>
            <h1 className="max-w-2xl font-heading text-[clamp(2rem,6vw,3.25rem)] leading-[1.1] font-extrabold tracking-[-0.025em] text-balance text-white">
              Abra sua empresa com a Infinity
            </h1>
            <p className="mt-5 max-w-xl text-body-lg text-white/85">
              Orientamos todo o processo, da escolha do regime tributário até o
              CNPJ, e seguimos com a sua contabilidade depois.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                size="lg"
                variant="inverted"
                nativeButton={false}
                render={
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    Falar no WhatsApp
                  </a>
                }
              />
              <Button
                size="lg"
                variant="outline-inverted"
                nativeButton={false}
                render={
                  <Link href="/calculadora-de-custo-para-tirar-cnpj">Calcular o custo de abertura</Link>
                }
              />
            </div>
          </Container>
        </section>

        <OpenCompanyProcess />

        <Section>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
          <Container>
            <h2 className="font-heading text-h2 font-extrabold text-primary-700">Dúvidas comuns</h2>
            <dl className="mt-8 grid gap-10 md:grid-cols-2">
              {FAQS.map((faq) => (
                <div key={faq.q}>
                  <dt className="font-heading text-h4 font-bold text-foreground">{faq.q}</dt>
                  <dd className="mt-3 text-neutral-600">{faq.a}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
