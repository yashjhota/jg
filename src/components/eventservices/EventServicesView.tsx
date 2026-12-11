import React from 'react';
import { Language, PageId } from '../../types';
import { EVENT_SERVICES as D, pick, L10n, ServiceCard } from '../../data/eventServices';
import { UPDATE_IMAGES } from '../../data/nov2026Content';
import { SITE_CONFIG } from '../../data/siteConfig';
import { useCMS } from '../../services/cmsStore';
import { PageHeader } from '../common/PageHeader';
import {
  ArrowRight,
  BookOpen,
  Check,
  Film,
  Flower2,
  Gem,
  Gift,
  HandHeart,
  Handshake,
  Image,
  Instagram,
  Landmark,
  Lightbulb,
  MessageCircle,
  Mic,
  Music,
  PenTool,
  Phone,
  Printer,
  QrCode,
  Sparkles,
  Stamp,
  Users,
} from 'lucide-react';

interface EventServicesViewProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
}

const ICONS: Record<string, React.FC<{ className?: string }>> = {
  BookOpen,
  Film,
  Flower2,
  Gem,
  Gift,
  HandHeart,
  Handshake,
  Image,
  Instagram,
  Lightbulb,
  Mic,
  Music,
  PenTool,
  Printer,
  QrCode,
  Sparkles,
  Stamp,
  Users,
};

const Icon: React.FC<{ name: string; className?: string }> = ({ name, className = 'w-5 h-5' }) => {
  const C = ICONS[name];
  return C ? <C className={className} /> : null;
};

/** Navy or gold round icon badge, as in the pitch deck. */
const Badge: React.FC<{ name: string; gold?: boolean }> = ({ name, gold }) => (
  <div
    className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center ${
      gold ? 'bg-[#D9B25A] text-[#15233A]' : 'bg-[#15233A] text-[#D9B25A]'
    }`}
    aria-hidden="true"
  >
    <Icon name={name} />
  </div>
);

/** Small label above a heading. Wide letter-spacing is for Latin caps only; it breaks up Devanagari. */
const Eyebrow: React.FC<{ children: React.ReactNode; light?: boolean; lang: Language }> = ({ children, light, lang }) => (
  <p
    className={`caption font-medium mb-2 ${lang === 'hi' ? '' : 'uppercase tracking-[0.2em]'} ${
      light ? 'text-[#D9B25A]' : 'text-[#A57D22]'
    }`}
  >
    {children}
  </p>
);

/** Card tints cycle through cream, light blue and white, like the deck. */
const TINTS = ['bg-[#FBF5E8]', 'bg-[#E8ECF6]', 'bg-white'];

const num = (i: number) => String(i + 1).padStart(2, '0');

const PointList: React.FC<{ points: ServiceCard['points']; lang: Language }> = ({ points, lang }) => (
  <ul className="mt-3 space-y-2 text-[15px] text-slate-700">
    {points.map((p) => (
      <li key={p.label.en}>
        <span className="font-semibold text-[#15233A]">{pick(lang, p.label)}:</span> {pick(lang, p.text)}
      </li>
    ))}
  </ul>
);

/** Event Services (#event-services): the event-management offer plus Guru Utsav and Aadi Sparsh. */
export const EventServicesView: React.FC<EventServicesViewProps> = ({ lang, onNavigate }) => {
  const { settings } = useCMS();
  const t = (x: L10n) => pick(lang, x);

  const phone = settings.phone || SITE_CONFIG.contact.phone;
  const phoneDisplay = settings.phoneDisplay || SITE_CONFIG.contact.phoneDisplay;
  const whatsappUrl = `https://wa.me/91${phone}?text=${encodeURIComponent(
    'Jai Jinendra Gaurav ji, I would like to know more about Jain Genius event services for our Sangh.'
  )}`;

  const scrollToEvents = () => document.getElementById('our-events')?.scrollIntoView({ behavior: 'smooth' });

  const g = D.guruUtsav;
  const a = D.aadiSparsh;

  return (
    <div className="bg-white text-[#15233A] min-h-screen">
      {/* 1. Header */}
      <PageHeader
        eyebrow={t(D.hero.eyebrow)}
        title={t(D.hero.title)}
        subtitle={t(D.hero.subtitle)}
        intro={
          <>
            <p className="font-display text-xl text-white mb-2">{t(D.hero.lead)}</p>
            <p>{t(D.hero.intro)}</p>
          </>
        }
      >
        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
          <a href={`tel:+91${phone}`} className="btn-primary">
            <Phone className="w-4 h-4" />
            {t(D.hero.callCta)}
          </a>
          <button type="button" onClick={scrollToEvents} className="btn-secondary text-white border-white/40">
            {t(D.hero.eventsCta)}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </PageHeader>

      {/* 2. The full journey */}
      <section className="py-14 md:py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-heading mb-8">{t(D.journey.heading)}</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {D.journey.items.map((item, i) => (
            <div
              key={item.title.en}
              className={`rounded-lg border border-slate-200 p-4 flex flex-col items-center text-center gap-3 ${
                TINTS[Math.floor(i / 2) % 2]
              }`}
            >
              <Badge name={item.icon} />
              <span className="card-title text-[16px]">{t(item.title)}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 rounded-lg bg-[#15233A] text-white px-6 py-4">
          <span className="font-semibold text-[#D9B25A]">{t(D.journey.handoverLabel)}</span> {t(D.journey.handoverText)}
        </p>
      </section>

      {/* 3. Events we have created */}
      <section id="our-events" className="py-14 md:py-20 bg-[#FBF5E8] scroll-mt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Eyebrow lang={lang}>{t(D.ourEvents.eyebrow)}</Eyebrow>
          <h2 className="section-heading mb-8">{t(D.ourEvents.heading)}</h2>

          {/* Guru Utsav feature */}
          <article className="rounded-xl bg-[#15233A] text-white border-2 border-[#C99A2E] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 p-6 md:p-10">
              <div>
                <div className="flex items-center gap-4">
                  <img
                    src={UPDATE_IMAGES.guruUtsavLogo}
                    alt={t(g.logoAlt)}
                    loading="lazy"
                    className="w-20 h-20 md:w-24 md:h-24 rounded-lg bg-[#FBF5E8] object-contain shrink-0"
                  />
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9B25A] text-[#15233A] px-3 py-0.5 caption font-semibold">
                      <span className="w-2 h-2 rounded-full bg-[#15233A] animate-pulse" aria-hidden="true" />
                      {t(g.badge)}
                    </span>
                    <h3 className="font-display text-3xl md:text-4xl text-white mt-2">{t(g.name)}</h3>
                  </div>
                </div>

                <dl className="mt-6 space-y-2.5 text-[15px]">
                  {g.facts.map((f) => (
                    <div key={f.label.en}>
                      <dt className="inline font-semibold text-[#D9B25A]">{t(f.label)}: </dt>
                      <dd className="inline text-slate-200">{t(f.text)}</dd>
                    </div>
                  ))}
                </dl>

                <h4 className="card-title text-white mt-8 mb-3">{t(g.deliveredHeading)}</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[15px] text-slate-200">
                  {g.delivered.map((d) => (
                    <li key={d.en} className="flex gap-2">
                      <Check className="w-4 h-4 mt-1 shrink-0 text-[#D9B25A]" aria-hidden="true" />
                      <span>{t(d)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <figure className="mx-auto w-full max-w-[300px] lg:w-[300px]">
                <div className="aspect-[9/16] rounded-lg overflow-hidden bg-black border border-[#C99A2E]/40">
                  <video
                    src={UPDATE_IMAGES.guruUtsavVideo}
                    poster={UPDATE_IMAGES.guruUtsavPoster}
                    controls
                    preload="none"
                    playsInline
                    className="w-full h-full object-contain"
                    aria-label={t(g.videoCaption)}
                  />
                </div>
                <figcaption className="caption text-slate-300 mt-2 text-center">{t(g.videoCaption)}</figcaption>
              </figure>
            </div>
          </article>

          {/* Aadi Sparsh */}
          <article className="mt-6 rounded-xl bg-white border border-slate-200 shadow-sm p-6 md:p-10">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-[#15233A] text-[#D9B25A] flex items-center justify-center shrink-0">
                <Landmark className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-3xl text-[#15233A]">{t(a.name)}</h3>
            </div>
            <dl className="mt-5 space-y-2.5 text-[15px]">
              {a.facts.map((f) => (
                <div key={f.label.en}>
                  <dt className="inline font-semibold text-[#15233A]">{t(f.label)}: </dt>
                  <dd className="inline text-slate-700">{t(f.text)}</dd>
                </div>
              ))}
            </dl>
            <button onClick={() => onNavigate('aadi-sparsh')} className="btn-primary mt-6">
              {t(a.readMore)}
              <ArrowRight className="w-4 h-4" />
            </button>
          </article>
        </div>
      </section>

      {/* 4. Event formats */}
      <section className="py-14 md:py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Eyebrow lang={lang}>{t(D.formats.eyebrow)}</Eyebrow>
        <h2 className="section-heading mb-8">{t(D.formats.heading)}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {D.formats.items.map((f, i) => (
            <div key={f.title.en} className={`rounded-lg border border-slate-200 p-6 ${TINTS[i]}`}>
              <div className="flex items-start justify-between">
                <Badge name={f.icon} />
                <span className="font-display text-3xl text-[#A57D22]">{num(i)}</span>
              </div>
              <h3 className="card-title mt-4">{t(f.title)}</h3>
              <PointList points={f.points} lang={lang} />
            </div>
          ))}
        </div>
        <p className="mt-6 italic text-slate-600">{t(D.formats.note)}</p>
      </section>

      {/* 5. 8 steps */}
      <section className="py-14 md:py-20 bg-[#15233A] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Eyebrow light lang={lang}>{t(D.steps.eyebrow)}</Eyebrow>
          <h2 className="section-heading text-white mb-10">{t(D.steps.heading)}</h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
            {D.steps.items.map((s, i) => (
              <li key={s.title.en} className="flex gap-4">
                <span
                  className={`w-11 h-11 shrink-0 rounded-full flex items-center justify-center font-display text-lg ${
                    i === 0 || i === D.steps.items.length - 1
                      ? 'bg-[#D9B25A] text-[#15233A]'
                      : 'border-2 border-dashed border-[#D9B25A] text-[#D9B25A]'
                  }`}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="card-title text-white">{t(s.title)}</h3>
                  <p className="text-[15px] text-slate-300">{t(s.text)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. 14 services */}
      <section className="py-14 md:py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Eyebrow lang={lang}>{t(D.services.eyebrow)}</Eyebrow>
        <h2 className="section-heading mb-8">{t(D.services.heading)}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {D.services.items.map((s, i) => (
            <div key={s.title.en} className={`rounded-lg border border-slate-200 p-6 ${TINTS[i % 3]}`}>
              <div className="flex items-start justify-between">
                <Badge name={s.icon} />
                <span className="font-display text-2xl text-[#A57D22]">{num(i)}</span>
              </div>
              <h3 className="card-title mt-4">{t(s.title)}</h3>
              <PointList points={s.points} lang={lang} />
            </div>
          ))}
        </div>
      </section>

      {/* 7. Ground team */}
      <section className="py-14 md:py-20 bg-[#FBF5E8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Eyebrow lang={lang}>{t(D.groundTeam.eyebrow)}</Eyebrow>
          <h2 className="section-heading mb-8">{t(D.groundTeam.heading)}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {D.groundTeam.items.map((m, i) => (
              <div key={m.title.en} className="rounded-lg bg-white border border-slate-200 p-5">
                <div className="flex items-start justify-between">
                  <Badge name={m.icon} />
                  <span className="font-display text-2xl text-[#A57D22]">{num(i)}</span>
                </div>
                <h3 className="card-title mt-4">{t(m.title)}</h3>
                <p className="mt-1 text-[15px] text-slate-600">{t(m.text)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. What your Sangh keeps */}
      <section className="py-14 md:py-20 bg-[#15233A] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Eyebrow light lang={lang}>{t(D.sanghKeeps.eyebrow)}</Eyebrow>
          <h2 className="section-heading text-white">{t(D.sanghKeeps.heading)}</h2>
          <p className="mt-2 text-slate-300">{t(D.sanghKeeps.intro)}</p>
          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {D.sanghKeeps.items.map((k) => (
              <li key={k.title.en} className="rounded-lg bg-[#0E1828] border border-white/10 p-5">
                <Badge name={k.icon} gold />
                <h3 className="card-title text-white mt-4">{t(k.title)}</h3>
                <p className="mt-1 text-[15px] text-slate-300">{t(k.text)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. Service directory */}
      <section className="py-14 md:py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Eyebrow lang={lang}>{t(D.directory.eyebrow)}</Eyebrow>
        <h2 className="section-heading mb-8">{t(D.directory.heading)}</h2>
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full min-w-[560px] text-left text-[15px] border-collapse">
            <thead className="bg-[#15233A] text-white">
              <tr>
                {D.directory.columns.map((c) => (
                  <th key={c.en} scope="col" className="py-3 px-4 font-medium">
                    {t(c)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {D.directory.rows.map((r, i) => (
                <tr key={r.pillar.en} className={`border-t border-slate-200 ${i % 2 ? 'bg-slate-50' : 'bg-white'}`}>
                  <th scope="row" className="py-3 px-4 font-semibold whitespace-nowrap">
                    {t(r.pillar)}
                  </th>
                  <td className="py-3 px-4 text-slate-700">{t(r.included)}</td>
                  <td className="py-3 px-4 font-semibold text-[#A57D22]">{t(r.advantage)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-8 text-center font-display text-xl md:text-2xl">{t(D.directory.summary)}</p>
      </section>

      {/* 10. CTA */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto rounded-xl bg-[#15233A] text-white border-2 border-[#C99A2E] p-8 md:p-12 text-center">
          <Eyebrow light lang={lang}>{t(D.cta.eyebrow)}</Eyebrow>
          <h2 className="section-heading text-white">{t(D.cta.heading)}</h2>
          <p className="mt-4 text-slate-300">{t(D.cta.callLine)}</p>
          <a
            href={`tel:+91${phone}`}
            className="mt-2 inline-flex items-center gap-3 font-display text-2xl md:text-3xl text-[#D9B25A] hover:underline"
          >
            <Phone className="w-6 h-6" aria-hidden="true" />
            {phoneDisplay}
          </a>
          <p className="mt-1 text-white">{t(D.cta.person)}</p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <MessageCircle className="w-4 h-4" />
              {t(D.cta.whatsapp)}
            </a>
            <button type="button" onClick={() => onNavigate('contact')} className="btn-secondary text-white border-white/40">
              {t(D.cta.contact)}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
