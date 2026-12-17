import type { Metadata } from "next";
import { Header } from "@/components/sites/infinity-contabilidade/shared/Header";
import { Footer } from "@/components/sites/infinity-contabilidade/shared/Footer";

const TITLE = "Política de Privacidade | Infinity Contabilidade";
const DESCRIPTION =
  "Quais dados o site da Infinity Contabilidade coleta, para que servem, com quem são compartilhados e como pedir a exclusão.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/politica-de-privacidade" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/politica-de-privacidade" },
};

const EMAIL = "infinitycontabilidade20@gmail.com";
const LINK_CLASS = "font-semibold text-primary-600 underline underline-offset-4 hover:text-primary-500";

// Ao incluir no site algo que colete dados (formulário, tag, chat, mapa),
// atualize este texto e a data abaixo.
const UPDATED_AT = "17 de dezembro de 2026";

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
      {children}
    </a>
  );
}

function Topic({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-heading text-h3 font-bold text-primary-700">{title}</h2>
      <div className="mt-3 space-y-4 leading-relaxed text-neutral-600 [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <Header />
      <main className="flex-1 py-16">
        <div className="mx-auto w-full max-w-3xl px-6 lg:px-10">
          <h1 className="font-heading text-3xl font-extrabold text-primary sm:text-4xl">
            Política de Privacidade
          </h1>
          <p className="mt-4 text-muted-foreground">Última atualização: {UPDATED_AT}.</p>

          <Topic title="Quem é responsável pelos seus dados">
            <p>
              Este site é da Infinity Contabilidade, CNPJ 38.488.614/0001-37, com escritório na Rua
              Geralda Alves da Costa, Quadra F, Lote 18, Sala 02, Vila Santa Isabel, Anápolis/GO.
              Somos responsáveis pelos dados pessoais coletados aqui, de acordo com a Lei Geral de
              Proteção de Dados (Lei nº 13.709/2018, a LGPD).
            </p>
            <p>
              Para qualquer assunto sobre privacidade, escreva para{" "}
              <a href={`mailto:${EMAIL}`} className={LINK_CLASS}>
                {EMAIL}
              </a>
              .
            </p>
          </Topic>

          <Topic title="Quais dados coletamos e para quê">
            <ul>
              <li>
                <strong>Formulário de contato:</strong> nome, e-mail, assunto e mensagem. Usamos
                para responder ao seu contato e, se você pedir, preparar uma proposta.
              </li>
              <li>
                <strong>WhatsApp, telefone e e-mail:</strong> ao falar com a gente por esses canais,
                recebemos o seu número ou endereço e o que você nos enviar. Usamos para o atendimento.
              </li>
              <li>
                <strong>Medição de anúncios:</strong> o site usa a tag do Google Ads, que registra
                dados de navegação, como páginas visitadas, tipo de aparelho, endereço IP e
                identificadores de cookies. Ela também registra quando alguém clica em um botão de
                WhatsApp. Usamos para saber se os nossos anúncios funcionam. O conteúdo da sua
                conversa no WhatsApp não é enviado por essa tag.
              </li>
              <li>
                <strong>Registros técnicos:</strong> o serviço que hospeda o site pode registrar
                dados de acesso, como endereço IP, data e hora, para manter o site funcionando e
                seguro.
              </li>
            </ul>
            <p>
              Os valores que você digita nas <strong>calculadoras</strong> são usados apenas no seu
              navegador, para fazer a conta. O site não envia nem guarda esses números.
            </p>
            <p>
              Por favor, não envie senhas, documentos ou dados bancários pelo formulário de contato.
            </p>
          </Topic>

          <Topic title="Por que podemos usar esses dados">
            <p>
              Usamos os dados de contato para atender a um pedido seu, inclusive antes de um
              contrato. Os dados de navegação e os registros técnicos são usados com base no nosso
              interesse legítimo em medir os anúncios e manter o site seguro, respeitando os seus
              direitos. Também podemos usar dados para cumprir obrigações previstas em lei.
            </p>
          </Topic>

          <Topic title="Com quem compartilhamos">
            <p>Não vendemos os seus dados. Eles passam pelos serviços que usamos para funcionar:</p>
            <ul>
              <li>
                <strong>Google:</strong> recebe as respostas do formulário de contato (Google
                Formulários), os nossos e-mails (Gmail) e os dados da medição de anúncios (Google
                Ads). Veja{" "}
                <ExternalLink href="https://policies.google.com/technologies/partner-sites">
                  como o Google usa dados de sites parceiros
                </ExternalLink>
                .
              </li>
              <li>
                <strong>WhatsApp (Meta):</strong> quando você escolhe falar por esse aplicativo.
              </li>
              <li>
                <strong>Vercel:</strong> empresa que hospeda este site.
              </li>
            </ul>
            <p>
              Esses serviços podem guardar dados em servidores fora do Brasil. Também podemos
              compartilhar dados com autoridades, quando a lei exigir.
            </p>
            <p>
              A Área do Cliente e o aplicativo funcionam na plataforma da Nibo, e o site tem links
              para outras páginas, como o Instagram. Cada uma delas tem a sua própria política de
              privacidade.
            </p>
          </Topic>

          <Topic title="Cookies">
            <p>
              Cookies são pequenos arquivos que o site grava no seu navegador. Aqui eles são usados
              pela tag do Google Ads para medir os anúncios. Você pode apagar ou bloquear os cookies
              nas configurações do navegador, e o site continua funcionando. Para controlar os
              anúncios que o Google mostra a você, acesse a{" "}
              <ExternalLink href="https://myadcenter.google.com/">
                Central de Anúncios do Google
              </ExternalLink>
              .
            </p>
          </Topic>

          <Topic title="Por quanto tempo guardamos">
            <p>
              Guardamos os dados de contato pelo tempo necessário para responder ao seu pedido e
              cumprir obrigações legais. Depois disso, eles são apagados. Os dados da medição de
              anúncios seguem os prazos definidos pelo Google.
            </p>
          </Topic>

          <Topic title="Os seus direitos">
            <p>A LGPD garante que você pode, a qualquer momento:</p>
            <ul>
              <li>saber se temos dados seus e ter acesso a eles;</li>
              <li>corrigir dados incompletos, errados ou desatualizados;</li>
              <li>pedir a exclusão ou o bloqueio de dados, nos casos previstos em lei;</li>
              <li>saber com quem os seus dados foram compartilhados;</li>
              <li>se opor a um uso com o qual você não concorda.</li>
            </ul>
            <p>
              Para isso, escreva para{" "}
              <a href={`mailto:${EMAIL}`} className={LINK_CLASS}>
                {EMAIL}
              </a>{" "}
              com o assunto &ldquo;Privacidade&rdquo;. Podemos pedir uma confirmação de que é você
              mesmo. Se não ficar satisfeito com a resposta, você pode procurar a Autoridade
              Nacional de Proteção de Dados (ANPD).
            </p>
          </Topic>

          <Topic title="Mudanças nesta política">
            <p>
              Se a forma como usamos os dados mudar, atualizamos esta página e a data que aparece no
              início.
            </p>
          </Topic>
        </div>
      </main>
      <Footer />
    </>
  );
}
