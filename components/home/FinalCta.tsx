import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { KineticText } from "@/components/motion/KineticText";
import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppIcon } from "@/components/layout/WhatsAppFab";

export function FinalCta() {
  return (
    <section id="contact" className="grain relative isolate overflow-hidden bg-abyss py-24 text-white md:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="aurora opacity-80" />
        <div className="bg-grid-dark absolute inset-0" />
      </div>
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal blur={false} y={10}>
          <p className="type-kicker border-t border-white/15 pt-6 text-brand-200">Book a demo</p>
        </Reveal>
        <div className="mt-8 grid gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
          <div>
            <KineticText text="See your own venture running in Realex." className="type-hero max-w-[13ch] !text-[clamp(2.6rem,6vw,5rem)] text-white" />
            <Reveal delay={0.1} blur={false}>
              <p className="type-lead mt-6 max-w-[32rem] text-brand-50/75">
                Tell us how you sell. We’ll set up a sample venture the same way and walk you through it, free and without obligation.
              </p>
            </Reveal>
            <Reveal delay={0.2} blur={false}>
              <div className="mt-9 flex flex-wrap gap-3">
                <Magnetic>
                  <a
                    href={site.whatsapp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-14 items-center gap-3 rounded-xl bg-action pr-1.5 pl-5 text-[15px] font-semibold text-white transition-colors hover:bg-action-hover"
                  >
                    <WhatsAppIcon className="size-5" />
                    Book on WhatsApp
                    <span className="grid size-10 place-items-center rounded-lg bg-white/15 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5">
                      <ArrowRight className="size-4" aria-hidden />
                    </span>
                  </a>
                </Magnetic>
                <a
                  href={site.phone.href}
                  className="inline-flex h-14 items-center gap-2.5 rounded-xl border border-white/20 px-5 text-[15px] font-medium tabular-nums transition-colors hover:border-white/40"
                >
                  <Phone className="size-4 text-brand-300" aria-hidden />
                  {site.phone.display}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} blur={false}>
            <address className="not-italic">
              <dl className="divide-y divide-white/12 border-y border-white/12">
                <div className="flex gap-4 py-5">
                  <dt className="pt-0.5">
                    <MapPin className="size-5 text-brand" aria-label="Office" />
                  </dt>
                  <dd>
                    <p className="font-semibold">Marami Infotech Limited</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-fog">
                      {site.address.line1}
                      <br />
                      {site.address.line2}
                    </p>
                    <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-[15px] text-brand-200 underline decoration-brand-200/40 underline-offset-4 hover:decoration-brand-200">
                      Open in Google Maps
                    </a>
                  </dd>
                </div>
                <div className="flex gap-4 py-5">
                  <dt className="pt-0.5">
                    <Phone className="size-5 text-brand" aria-label="Phone" />
                  </dt>
                  <dd className="text-[15px] tabular-nums">
                    <a href={site.phone.href} className="block hover:text-brand-200">
                      {site.phone.display}
                    </a>
                    <a href={site.office.href} className="mt-1 block text-fog hover:text-brand-200">
                      {site.office.display} · office
                    </a>
                  </dd>
                </div>
                <div className="flex gap-4 py-5">
                  <dt className="pt-0.5">
                    <Mail className="size-5 text-brand" aria-label="Email" />
                  </dt>
                  <dd>
                    <a href={`mailto:${site.email}`} className="text-[15px] hover:text-brand-200">
                      {site.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </address>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
