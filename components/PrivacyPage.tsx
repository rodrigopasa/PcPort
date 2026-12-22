import type { Metadata } from 'next'
import Link from 'next/link'
import { getCounts } from '@/lib/data'
import type { Lang } from '@/lib/db/schema'
import { SITE, SITE_NAME, contributePath, privacyPath } from '@/lib/i18n'
import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'
import { ConsentLink } from './Consent'

/**
 * The privacy policy (LGPD art. 9). Every statement here describes what the
 * code does: components/Ads.tsx, lib/consent.ts, app/api/contribute and
 * public/sw.js. Change one of those and this page changes with it.
 */

const UPDATED = { pt: '22 de dezembro de 2026', en: '22 December 2026' }

const META = {
  pt: {
    title: 'Política de privacidade',
    description:
      'Que dados o PCPort trata, para quê, com quem compartilha, como mudar a sua escolha de cookies e como exercer os seus direitos pela LGPD.',
  },
  en: {
    title: 'Privacy policy',
    description:
      'What data PCPort handles, why, who it is shared with, how to change your cookie choice and how to exercise your rights under Brazil’s LGPD.',
  },
}

export function privacyMetadata(lang: Lang): Metadata {
  const pt = `${SITE}${privacyPath('pt')}`
  const en = `${SITE}${privacyPath('en')}`
  return {
    title: META[lang].title,
    description: META[lang].description,
    alternates: { canonical: lang === 'pt' ? pt : en, languages: { 'pt-BR': pt, en, 'x-default': en } },
    openGraph: { siteName: SITE_NAME, title: META[lang].title, description: META[lang].description },
  }
}

const h2 = 'mt-12 text-[20px] font-bold tracking-[-0.02em] text-ink'
const p = 'mt-3 text-[15px] leading-relaxed text-muted'
const ul = 'mt-3 grid gap-2 pl-5 text-[15px] leading-relaxed text-muted list-disc marker:text-faint'
const a = 'text-ink underline decoration-hairline-strong underline-offset-4 hover:decoration-ink'
const th = 'border-b border-hairline-strong py-2 pr-6 text-left text-[11px] font-normal tracking-[0.14em] uppercase text-faint'
const td = 'border-b border-hairline py-2.5 pr-6 align-top text-[14px] leading-snug text-muted'

type Row = [string, string, string, string]

const STORAGE: Record<Lang, Row[]> = {
  pt: [
    ['pcport-consent', 'PCPort, no seu aparelho', 'Guarda a sua escolha de cookies', '12 meses'],
    ['navegation, _idpg', 'JoinAds', 'Quantas páginas você viu hoje e qual é a atual, para o preço dos anúncios', 'navegation: 24 horas'],
    ['Cache do app', 'PCPort, no seu aparelho', 'Abrir páginas já vistas sem internet', 'Até limpar o navegador'],
    ['_ga, _ga_*', 'Google Analytics', 'Medição de audiência (só com permissão)', 'Até 2 anos'],
    ['Cookies de anúncio', 'Google', 'Entregar, limitar repetição e medir anúncios', 'Definido pelo Google'],
  ],
  en: [
    ['pcport-consent', 'PCPort, on your device', 'Keeps your cookie choice', '12 months'],
    ['navegation, _idpg', 'JoinAds', 'How many pages you saw today and which one is current, to price the ads', 'navegation: 24 hours'],
    ['App cache', 'PCPort, on your device', 'Open pages already seen without a connection', 'Until you clear the browser'],
    ['_ga, _ga_*', 'Google Analytics', 'Audience measurement (only with permission)', 'Up to 2 years'],
    ['Ad cookies', 'Google', 'Serve ads, cap repetition and measure them', 'Set by Google'],
  ],
}

export async function PrivacyPage({ lang }: { lang: Lang }) {
  const counts = await getCounts()
  const pt = lang === 'pt'
  const ask = `${contributePath(lang)}?tipo=privacidade`
  const head = pt ? ['Nome', 'De quem', 'Para quê', 'Duração'] : ['Name', 'Whose', 'What for', 'Lasts']

  return (
    <>
      <SiteHeader lang={lang} counts={counts} />
      <section className="border-b border-hairline">
        <div className="mx-auto max-w-[1400px] px-5 py-10">
          <h1 className="settle text-[clamp(1.9rem,4.4vw,3.25rem)] leading-[1] font-extrabold tracking-[-0.04em]">
            {META[lang].title}
          </h1>
          <p className="mt-4 max-w-[68ch] text-[15px] leading-relaxed text-muted">
            {pt
              ? 'O PCPort é um catálogo grátis, sem cadastro e sem login. Os dados que passam por aqui são poucos, e esta página diz quais são, para quê e o que você pode fazer com eles.'
              : 'PCPort is a free catalog with no sign-up and no login. Little data passes through it, and this page says what it is, what it is for and what you can do about it.'}
          </p>
          <p className="tabular mt-3 text-[12px] text-faint">
            {pt ? 'Atualizada em ' : 'Updated '}
            {UPDATED[lang]}
          </p>
        </div>
      </section>

      <main id="conteudo" className="mx-auto max-w-[1400px] px-5 pb-20">
        <div className="max-w-[72ch]">
          <h2 className={h2}>{pt ? 'Quem cuida dos dados' : 'Who handles the data'}</h2>
          <p className={p}>
            {pt
              ? 'O controlador é o PCPort (pcport.org). Para qualquer pedido sobre os seus dados, use o canal descrito em “Seus direitos”, mais abaixo.'
              : 'The controller is PCPort (pcport.org). For any request about your data, use the channel described under “Your rights” below.'}
          </p>

          <h2 className={h2}>{pt ? 'Sua escolha de cookies' : 'Your cookie choice'}</h2>
          <p className={p}>
            {pt
              ? 'Na primeira visita, uma faixa no pé da página pergunta se você aceita dois usos, cada um com a sua opção: a medição de audiência e os anúncios personalizados. Recusar tem o mesmo peso que aceitar, e o site funciona igual nos dois casos. Enquanto você não escolhe, os dois ficam desligados.'
              : 'On your first visit, a bar at the foot of the page asks whether you accept two uses, each with its own option: audience measurement and personalised ads. Declining weighs the same as accepting, and the site works the same either way. Until you choose, both stay off.'}
          </p>
          <p className={p}>
            {pt
              ? 'A escolha fica guardada só no seu navegador e é perguntada de novo depois de 12 meses. Você pode mudar quando quiser: '
              : 'The choice is kept only in your browser and asked again after 12 months. You can change it at any time: '}
            <ConsentLink
              label={pt ? 'abrir as preferências de cookies' : 'open the cookie preferences'}
              className={`${a} cursor-pointer`}
            />
            {pt ? ', também no rodapé de toda página.' : ', also in the footer of every page.'}
          </p>

          <h2 className={h2}>{pt ? 'O que é tratado e por quê' : 'What is handled, and why'}</h2>

          <h3 className="mt-8 text-[15px] font-semibold text-ink">{pt ? 'Ao abrir qualquer página' : 'When you open any page'}</h3>
          <p className={p}>
            {pt
              ? 'Nosso servidor, na Alemanha, e a Cloudflare, que entrega e protege o site, recebem o que todo navegador envia: endereço IP, navegador, a página pedida e de onde você veio. Isso é usado só para entregar o site e protegê-lo contra abuso e ataques, por interesse legítimo (LGPD, art. 7º, IX). Não montamos perfil de ninguém.'
              : 'Our server, in Germany, and Cloudflare, which delivers and protects the site, receive what every browser sends: IP address, browser, the page requested and where you came from. It is used only to deliver the site and protect it from abuse and attacks, on the basis of legitimate interest (LGPD art. 7, IX). We build no profile of anyone.'}
          </p>

          <h3 className="mt-8 text-[15px] font-semibold text-ink">{pt ? 'Anúncios' : 'Ads'}</h3>
          <p className={p}>
            {pt
              ? 'Os anúncios mantêm o site grátis. São vendidos pela JoinAds, cujo script carrega o Google Ad Manager e o Google Analytics, e aparecem com ou sem a sua permissão:'
              : 'Ads keep the site free. They are sold by JoinAds, whose script loads Google Ad Manager and Google Analytics, and they appear with or without your permission:'}
          </p>
          <ul className={ul}>
            <li>
              {pt
                ? 'Sem permissão, o anúncio é pedido como não personalizado: o Google escolhe pelo conteúdo da página, não pelo seu histórico. Mesmo assim, o Google pode usar cookies e identificadores para limitar quantas vezes um anúncio se repete, medir resultados de forma agregada e evitar fraude.'
                : 'Without permission, each ad is requested as non-personalised: Google chooses it from the page’s content, not from your history. Even so, Google may use cookies and identifiers to cap how often an ad repeats, measure results in aggregate and prevent fraud.'}
            </li>
            <li>
              {pt
                ? 'Com permissão (LGPD, art. 7º, I), o Google pode escolher o anúncio pelo seu histórico de navegação.'
                : 'With permission (LGPD art. 7, I), Google may choose the ad from your browsing history.'}
            </li>
            <li>
              {pt
                ? 'O script da JoinAds registra, em toda página, o endereço dela, de onde você veio, o país e como cada anúncio foi exibido, e guarda no navegador quantas páginas você viu no dia. É a contagem que a rede usa para precificar e pagar os anúncios, por interesse legítimo, e não leva nome nem e-mail.'
                : 'On every page, the JoinAds script records its address, where you came from, the country and how each ad was shown, and keeps in the browser how many pages you saw that day. That is the count the network uses to price and pay for the ads, on the basis of legitimate interest, and it carries no name or email.'}
            </li>
          </ul>
          <p className={p}>
            {pt ? 'Mais sobre como o Google usa esses dados: ' : 'More on how Google uses this data: '}
            <a className={a} href="https://policies.google.com/technologies/partner-sites" rel="noopener">
              {pt ? 'como o Google usa informações de sites parceiros' : 'how Google uses information from partner sites'}
            </a>
            .
          </p>

          <h3 className="mt-8 text-[15px] font-semibold text-ink">{pt ? 'Medição de audiência' : 'Audience measurement'}</h3>
          <p className={p}>
            {pt
              ? 'O Google Analytics nos diz quais páginas são lidas e de onde vêm as visitas, para sabermos o que vale melhorar. Com a sua permissão, ele grava cookies próprios. Sem ela, funciona no modo de consentimento do Google: não grava cookies e envia apenas sinais sem identificador, que o Google usa para estimativas agregadas.'
              : 'Google Analytics tells us which pages are read and where visits come from, so we know what is worth improving. With your permission, it sets its own cookies. Without it, it runs in Google’s consent mode: it sets no cookies and sends only signals with no identifier, which Google uses for aggregate estimates.'}
          </p>
          <p className={p}>
            {pt
              ? 'A Cloudflare também conta as visitas com o Cloudflare Web Analytics, que roda com ou sem a sua escolha porque não grava cookies nem guarda nada no seu aparelho, e não identifica quem visita: só registra a página, o tempo de carregamento e de onde veio a visita, em números agregados. Usamos isso por interesse legítimo (LGPD, art. 7º, IX), para saber se o site está rápido.'
              : 'Cloudflare also counts visits with Cloudflare Web Analytics, which runs whatever you choose because it sets no cookies, stores nothing on your device and does not identify visitors: it records only the page, its load time and where the visit came from, as aggregate numbers. We use it on the basis of legitimate interest (LGPD art. 7, IX), to know whether the site is fast.'}
          </p>

          <h3 className="mt-8 text-[15px] font-semibold text-ink">{pt ? 'Formulário de contribuição' : 'Contribution form'}</h3>
          <p className={p}>
            {pt
              ? 'Quem envia uma indicação, correção ou pedido pelo formulário pode informar nome e e-mail, opcionais, só para podermos responder. Ficam no nosso servidor e nunca são publicados. O conteúdo técnico do envio (o jogo, o projeto, o link) pode virar uma issue pública no nosso GitHub, sem nome nem e-mail. Pedidos sobre os seus dados nunca são publicados, nem o texto. O endereço IP de quem envia fica só na memória do servidor por uma hora, para barrar envios em massa, e não é gravado.'
              : 'Anyone who sends a suggestion, correction or request through the form may give a name and email, both optional, only so we can reply. They stay on our server and are never published. The technical content of the submission (the game, the project, the link) may become a public issue on our GitHub, without name or email. Requests about your data are never published, text included. The sender’s IP address stays only in the server’s memory for an hour, to stop mass submissions, and is not recorded.'}
          </p>
          <p className={p}>
            {pt
              ? 'Guardamos os envios enquanto servem para tratá-los e responder. Você pode pedir que o seu seja apagado a qualquer momento.'
              : 'We keep submissions while they serve to handle and answer them. You can ask for yours to be deleted at any time.'}
          </p>

          <h2 className={h2}>{pt ? 'O que fica no seu aparelho' : 'What is stored on your device'}</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse">
              <thead>
                <tr>
                  {head.map((h) => (
                    <th key={h} scope="col" className={th}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {STORAGE[lang].map(([name, who, why, until]) => (
                  <tr key={name}>
                    <td className={`${td} font-mono text-[13px] text-ink`}>{name}</td>
                    <td className={td}>{who}</td>
                    <td className={td}>{why}</td>
                    <td className={td}>{until}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className={h2}>{pt ? 'Com quem os dados são compartilhados' : 'Who the data is shared with'}</h2>
          <ul className={ul}>
            <li>{pt ? 'Google: anúncios (Ad Manager) e medição (Analytics).' : 'Google: ads (Ad Manager) and measurement (Analytics).'}</li>
            <li>{pt ? 'JoinAds: venda e exibição dos anúncios, e contagem de visualizações.' : 'JoinAds: ad sales and serving, and view counting.'}</li>
            <li>{pt ? 'Cloudflare: entrega e proteção do site, e contagem de visitas sem cookies.' : 'Cloudflare: delivery and protection of the site, and cookieless visit counts.'}</li>
            <li>{pt ? 'GitHub: só o conteúdo técnico dos envios do formulário, sem nome nem e-mail.' : 'GitHub: only the technical content of form submissions, without name or email.'}</li>
          </ul>
          <p className={p}>
            {pt
              ? 'Google, Cloudflare e GitHub podem tratar dados fora do Brasil, inclusive nos Estados Unidos, com as garantias contratuais que cada um oferece (LGPD, art. 33). Não vendemos dados a ninguém.'
              : 'Google, Cloudflare and GitHub may process data outside Brazil, the United States included, under the contractual safeguards each of them offers (LGPD art. 33). We sell no data to anyone.'}
          </p>

          <h2 className={h2}>{pt ? 'Seus direitos' : 'Your rights'}</h2>
          <p className={p}>
            {pt
              ? 'Pela LGPD (art. 18), você pode pedir a confirmação de que tratamos dados seus, o acesso a eles, a correção, a exclusão, a informação sobre com quem foram compartilhados, e retirar o consentimento quando quiser. Para retirar o consentimento de cookies, basta mudar a escolha nas preferências.'
              : 'Under the LGPD (art. 18), you can ask us to confirm whether we handle data of yours, for access to it, correction, deletion, information on who it was shared with, and you can withdraw consent at any time. To withdraw cookie consent, just change the choice in the preferences.'}
          </p>
          <p className={p}>
            {pt ? 'Para os outros pedidos, use o ' : 'For the other requests, use the '}
            <Link className={a} href={ask}>
              {pt ? 'formulário, na opção “Pedido sobre os seus dados”' : 'form, under “A request about your data”'}
            </Link>
            {pt
              ? '. O pedido não é publicado, e respondemos no e-mail que você informar em até 15 dias. Se não ficar satisfeito, você pode reclamar à '
              : '. The request is not published, and we reply to the email you give within 15 days. If you are not satisfied, you can complain to Brazil’s data protection authority, the '}
            <a className={a} href="https://www.gov.br/anpd" rel="noopener">
              {pt ? 'Autoridade Nacional de Proteção de Dados (ANPD)' : 'ANPD'}
            </a>
            .
          </p>
          <p className={p}>
            {pt
              ? 'Os dados de anúncios e de medição guardados pelo Google não chegam até nós ligados a você: para eles, use também as ferramentas do próprio Google, como '
              : 'The ad and measurement data Google keeps does not reach us tied to you: for it, also use Google’s own tools, such as '}
            <a className={a} href="https://myadcenter.google.com/" rel="noopener">
              {pt ? 'Minha Central de Anúncios' : 'My Ad Center'}
            </a>
            .
          </p>

          <h2 className={h2}>{pt ? 'Mudanças nesta política' : 'Changes to this policy'}</h2>
          <p className={p}>
            {pt
              ? 'Quando o site passar a tratar dados de outro jeito, esta página muda junto, com a data no topo. Se a mudança pedir uma nova permissão, a faixa de cookies volta a perguntar.'
              : 'When the site starts handling data differently, this page changes with it, with the date at the top. If a change needs a new permission, the cookie bar asks again.'}
          </p>
        </div>
      </main>
      <SiteFooter lang={lang} />
    </>
  )
}
