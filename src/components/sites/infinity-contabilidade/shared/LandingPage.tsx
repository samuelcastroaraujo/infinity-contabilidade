import { ChevronDown, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { InfinityMark } from "./InfinityMark";
import { Logo } from "./Logo";

const WHATSAPP_NUMBER = "5562991053454";

type Item = { title: string; description: string };

export type LandingPageProps = {
  title: string;
  subtitle: string;
  cta: string;
  /** Mensagem que já vem escrita quando a conversa abre no WhatsApp. */
  whatsappMessage: string;
  features: { heading: string; items: Item[] };
  steps: { heading: string; items: Item[] };
  about: { heading: string; text: string };
  faqs: { q: string; a: string }[];
};

/**
 * Página de destino dos anúncios do Google Ads. Não usa o menu nem o rodapé
 * do site de propósito: o visitante deve ver só o serviço anunciado.
 */
export function LandingPage({
  title,
  subtitle,
  cta,
  whatsappMessage,
  features,
  steps,
  about,
  faqs,
}: LandingPageProps) {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

  const whatsappButton = (
    <Button
      size="lg"
      className="h-13 bg-[#128C4B] px-6 hover:bg-[#0E7740] active:bg-[#0B6335]"
      nativeButton={false}
      render={
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="size-5" />
          {cta}
        </a>
      }
    />
  );

  return (
    <>
      <header className="border-b border-border bg-background">
        <Container className="flex h-[84px] items-center justify-between gap-4">
          <Logo variant="header" tone="mono" />
          <a
            href="tel:+556233146896"
            className="flex items-center gap-2 text-sm font-bold whitespace-nowrap text-primary-700 hover:text-primary-500"
          >
            <Phone className="size-4" />
            (62) 3314-6896
          </a>
        </Container>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden bg-primary-700 py-16 text-white lg:py-24">
          <InfinityMark className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] text-white/[0.06] lg:-right-10 lg:top-1/2 lg:h-[520px] lg:w-[520px] lg:-translate-y-1/2" />
          <Container className="relative">
            <h1 className="max-w-2xl font-heading text-[clamp(2rem,6vw,3.25rem)] leading-[1.1] font-extrabold tracking-[-0.025em] text-balance text-white">
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-body-lg text-white/85">{subtitle}</p>
            <div className="mt-8">{whatsappButton}</div>
          </Container>
        </section>

        <Section>
          <Container>
            <h2 className="font-heading text-h2 font-extrabold text-primary-700">{features.heading}</h2>
            <div className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
              {features.items.map((item) => (
                <div key={item.title} className="border-t-2 border-primary-200 pt-4">
                  <h3 className="font-heading text-h4 font-bold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-neutral-600">{item.description}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        <Section tone="subtle">
          <Container>
            <h2 className="font-heading text-h2 font-extrabold text-primary-700">{steps.heading}</h2>
            <ol className="mt-10 grid gap-8 md:grid-cols-3">
              {steps.items.map((item, i) => (
                <li key={item.title}>
                  <span
                    aria-hidden
                    className="flex size-11 items-center justify-center rounded-full bg-primary-600 font-heading text-lg font-bold text-white"
                  >
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-heading text-h4 font-bold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-neutral-600">{item.description}</p>
                </li>
              ))}
            </ol>
          </Container>
        </Section>

        <Section>
          <Container>
            <h2 className="font-heading text-h2 font-extrabold text-primary-700">{about.heading}</h2>
            <p className="mt-5 max-w-3xl text-body-lg text-neutral-600">{about.text}</p>
          </Container>
        </Section>

        <Section tone="subtle">
          <Container>
            <h2 className="font-heading text-h2 font-extrabold text-primary-700">Perguntas frequentes</h2>
            <div className="mt-8 max-w-3xl divide-y divide-border border-y border-border">
              {faqs.map((faq) => (
                <details key={faq.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <ChevronDown className="size-5 shrink-0 text-neutral-400 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-neutral-600">{faq.a}</p>
                </details>
              ))}
            </div>
            <div className="mt-10">{whatsappButton}</div>
          </Container>
        </Section>
      </main>

      <footer className="bg-primary-900 py-10 text-sm text-white/85">
        <Container className="space-y-3">
          <p className="font-bold text-white">Infinity Contabilidade</p>
          <p>Rua Geralda Alves da Costa, Quadra F, Lote 18, Sala 02, Vila Santa Isabel, Anápolis/GO</p>
          <p>
            WhatsApp{" "}
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-white underline underline-offset-4">
              (62) 99105-3454
            </a>
            {" · "}
            Telefone{" "}
            <a href="tel:+556233146896" className="whitespace-nowrap text-white underline underline-offset-4">
              (62) 3314-6896
            </a>
          </p>
          <p>Contador responsável: Fábio Luiz, CRC/GO 17334. CNPJ 38.488.614/0001-37.</p>
          <p>Escritório privado de contabilidade. Não somos órgão público e não temos vínculo com o governo.</p>
          <p>
            <a href="/politica-de-privacidade" className="text-white underline underline-offset-4">
              Política de Privacidade
            </a>
          </p>
        </Container>
      </footer>
    </>
  );
}
