import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/getDictionaries";
import { i18n, type Locale } from "@/i18n-config";
import { SITE_URL, localeUrl, ogLocale } from "@/seo-config";
import PageFrame from "../../components/layout/PageFrame";
import TitleCustom from "../../components/common/title/TitleCustom";
import CTACustom from "../../components/common/cta/CTACustom";
import TagCustom from "../../components/common/tag/TagCustom";
import { TagKey } from "../../components/common/tag/tags.config";
import { IconKey } from "../../components/common/icon/icon.config";

const ROUTE = "/proyectos/accesibilidad";
const routeUrl = (locale: Locale) => `${localeUrl(locale)}${ROUTE}`;

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/proyectos/accesibilidad">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  const { title, description } = dict.accessibilityProject.meta;
  const url = routeUrl(lang);
  const image = "/projects/featured/accessibility.webp";

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(i18n.locales.map((l) => [l, routeUrl(l)])),
        "x-default": `${SITE_URL}${ROUTE}`,
      },
    },
    openGraph: {
      type: "article",
      url,
      siteName: "Alejandro Poveda",
      title,
      description,
      locale: ogLocale[lang],
      alternateLocale: i18n.locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
      images: [{ url: image, width: 1000, height: 500, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

/** Cabecera de sección: título manuscrito + flecha decorativa, como en la home. */
function SectionTitle({ text, arrow }: { text: string; arrow: string }) {
  return (
    <div className="relative w-fit">
      <TitleCustom
        as="h2"
        className="text-right text-2xl sm:text-4xl main:text-5xl"
        text={text}
      />
      <Image
        src={arrow}
        alt=""
        aria-hidden="true"
        width={300}
        height={20}
        className="absolute w-24 sm:w-32 top-4 main:top-6 main:w-30 -right-30 sm:-right-36 main:-right-40"
      />
    </div>
  );
}

const boxClass =
  "border-4 border-primary p-4 bg-accent/10 transition-all duration-300 hover:border-accent hover:rounded hover:bg-primary/10 hover:scale-105";

const listItemClass =
  "relative pl-6 text-lg leading-relaxed before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-2.5 before:h-2.5 before:bg-accent before:border before:border-primary";

export default async function AccessibilityProject({
  params,
}: PageProps<"/[lang]/proyectos/accesibilidad">) {
  const { lang } = await params;

  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const t = dict.accessibilityProject;
  const home = lang === i18n.defaultLocale ? "/" : `/${lang}/`;

  return (
    <PageFrame dict={dict} anchorBase={home}>
      {/* Presentación */}
      <div id="presentacion" className="relative py-8">
        <div className="flex">
          <CTACustom
            label={t.back}
            href={`${home}#proyectos`}
            icon="arrowLeft"
          />
        </div>
        <div className="mt-10 sm:mt-14 flex flex-col main:flex-row gap-8 main:gap-16 main:items-end">
          <div className="main:max-w-1/2">
            <span className="bg-accent border-2 border-primary text-sm font-bold px-2 py-1">
              {t.hero.badge}
            </span>
            <TitleCustom
              className="-rotate-3 text-3xl sm:text-4xl main:text-5xl mt-8"
              text={t.hero.title}
            />
            <p
              className="text-lg mt-6"
              dangerouslySetInnerHTML={{ __html: t.hero.subtitle }}
            />
            <div className="flex gap-2 flex-wrap mt-6">
              {t.hero.CTAs.map((cta, idx) => (
                <CTACustom
                  key={idx}
                  label={cta.label}
                  href={cta.href}
                  target={cta.target}
                  icon={cta.icon as IconKey}
                />
              ))}
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-4 main:flex-1">
            {t.hero.stats.map((stat, idx) => (
              <li key={idx} className={`${boxClass} flex flex-col`}>
                <span className="text-3xl sm:text-4xl font-bold">
                  {stat.value}
                </span>
                <span className="text-base mt-1">{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* El problema */}
      <div id="problema" className="relative py-8">
        <SectionTitle text={t.problem.title} arrow="/about/arrow.svg" />
        <div className="mt-18 sm:mt-24 max-w-4xl">
          {t.problem.paragraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="mb-4 text-lg"
              dangerouslySetInnerHTML={{ __html: paragraph }}
            />
          ))}
        </div>
      </div>

      {/* Qué hace */}
      <div id="funcionalidades" className="relative py-8">
        <SectionTitle text={t.features.title} arrow="/projects/arrow.svg" />
        <div className="mt-18 sm:mt-24 flex flex-col gap-16 main:gap-24">
          {t.features.items.map((feature, idx) => (
            <article
              key={idx}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center"
            >
              <div
                className={`md:col-span-7 ${idx % 2 === 1 ? "md:order-2" : ""}`}
              >
                <Image
                  src={feature.image}
                  alt={feature.alt}
                  width={feature.width}
                  height={feature.height}
                  sizes="(min-width: 768px) 60vw, 100vw"
                  className="w-full h-auto border-4 border-primary"
                />
              </div>
              <div className="md:col-span-5">
                <h3
                  className="text-2xl sm:text-3xl font-semibold"
                  dangerouslySetInnerHTML={{ __html: feature.title }}
                />
                <p
                  className="mt-4 text-lg"
                  dangerouslySetInnerHTML={{ __html: feature.description }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Tres capas */}
      <div id="capas" className="relative py-8">
        <SectionTitle text={t.layers.title} arrow="/experience/arrow.svg" />
        <div className="mt-18 sm:mt-24">
          <p className="text-lg max-w-4xl">{t.layers.intro}</p>
          <ol className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.layers.items.map((layer, idx) => (
              <li key={idx} className={`${boxClass} relative`}>
                <span
                  aria-hidden="true"
                  className="absolute -top-4 -left-4 bg-accent border-2 border-primary font-bold w-9 h-9 flex items-center justify-center"
                >
                  {layer.step}
                </span>
                <h3 className="text-2xl font-semibold mt-2">{layer.title}</h3>
                <p className="text-sm font-bold mt-1">{layer.who}</p>
                <p
                  className="text-lg mt-3"
                  dangerouslySetInnerHTML={{ __html: layer.description }}
                />
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Prueba real sobre el propio portfolio */}
      <div id="prueba-real" className="relative py-8">
        <SectionTitle text={t.realTest.title} arrow="/projects/arrow.svg" />
        <div className="mt-18 sm:mt-24">
          <p
            className="text-lg max-w-4xl"
            dangerouslySetInnerHTML={{ __html: t.realTest.intro }}
          />
          <ul className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            {t.realTest.stats.map((stat, idx) => (
              <li key={idx} className={`${boxClass} flex flex-col`}>
                <span className="text-3xl sm:text-4xl font-bold">
                  {stat.value}
                </span>
                <span className="text-base mt-1">{stat.label}</span>
              </li>
            ))}
          </ul>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center">
            <div className="md:col-span-7">
              <Image
                src={t.realTest.images[0].image}
                alt={t.realTest.images[0].alt}
                width={t.realTest.images[0].width}
                height={t.realTest.images[0].height}
                sizes="(min-width: 768px) 60vw, 100vw"
                className="w-full h-auto border-4 border-primary"
              />
            </div>
            <div className="md:col-span-5">
              <h3 className="text-2xl sm:text-3xl font-semibold">
                {t.realTest.findingsTitle}
              </h3>
              <ul className="mt-4 flex flex-col gap-2">
                {t.realTest.findings.map((item, idx) => (
                  <li
                    key={idx}
                    className={listItemClass}
                    dangerouslySetInnerHTML={{ __html: item }}
                  />
                ))}
              </ul>
            </div>
          </div>
          <Image
            src={t.realTest.images[1].image}
            alt={t.realTest.images[1].alt}
            width={t.realTest.images[1].width}
            height={t.realTest.images[1].height}
            sizes="100vw"
            className="mt-12 w-full h-auto border-4 border-primary"
          />
          <div className="flex gap-2 flex-wrap mt-6">
            {t.realTest.CTAs.map((cta, idx) => (
              <CTACustom
                key={idx}
                label={cta.label}
                href={cta.href}
                target={cta.target}
                icon={cta.icon as IconKey}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Decisiones técnicas */}
      <div id="decisiones" className="relative py-8">
        <SectionTitle text={t.decisions.title} arrow="/stack/arrow.svg" />
        <ul className="mt-18 sm:mt-24 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {t.decisions.items.map((item, idx) => (
            <li key={idx} className={listItemClass}>
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p
                className="mt-1 text-lg"
                dangerouslySetInnerHTML={{ __html: item.description }}
              />
            </li>
          ))}
        </ul>
      </div>

      {/* Stack */}
      <div id="tecnologias" className="relative py-8">
        <SectionTitle text={t.stack.title} arrow="/about/arrow.svg" />
        <ul className="mt-18 sm:mt-24 flex flex-wrap gap-2">
          {t.stack.items.map((tag, idx) => (
            <li key={idx}>
              <TagCustom tag={tag as TagKey} />
            </li>
          ))}
        </ul>
      </div>

      {/* Por qué en local */}
      <div id="local" className="relative py-8">
        <SectionTitle text={t.local.title} arrow="/projects/arrow.svg" />
        <div className="mt-18 sm:mt-24 flex flex-col md:flex-row gap-8 md:items-start">
          <div className="max-w-3xl">
            {t.local.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="mb-4 text-lg"
                dangerouslySetInnerHTML={{ __html: paragraph }}
              />
            ))}
          </div>
          <pre className="border-4 border-primary bg-primary text-accent font-mono text-lg px-4 py-3 w-fit">
            <code>$ {t.local.command}</code>
          </pre>
        </div>
        <div className="mt-12 flex">
          <CTACustom
            label={t.back}
            href={`${home}#proyectos`}
            icon="arrowLeft"
          />
        </div>
      </div>
    </PageFrame>
  );
}
