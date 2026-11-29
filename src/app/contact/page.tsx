/*
 * DRAFT COPY — the wording on this page (src/components/about/content.ts, `contact`) is a draft
 * for the brand to confirm. It deliberately promises no response time and offers no form:
 * the address in `site.contact.email` is the one way in.
 */

import { AnswerCards } from "@/components/about/contact-sections";
import { contact, editorial } from "@/components/about/content";
import { FramedPicture } from "@/components/about/framed-picture";
import { editorialFrame, pickFrame, productFrame } from "@/components/about/frames";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getProductsBySymbol } from "@/lib/catalog";
import { buildMetadata, webPageJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const PATH = "/contact";

export const metadata = buildMetadata({
  title: contact.title,
  description: contact.description,
  path: PATH,
});

export default function ContactPage() {
  const email: string = site.contact.email;
  // Editorial photographs first; a catalog photograph only while those files are missing.
  const benchFrame = pickFrame(
    editorialFrame(editorial.bench),
    productFrame(getProductsBySymbol("bodhi")[0], "scene", "main"),
  );

  return (
    <>
      <section aria-labelledby="contact-title" className="shell pt-3 pb-10 md:pb-14 lg:pt-4">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: contact.title, href: PATH },
          ]}
        />
        <div className="mt-4 grid grid-cols-1 gap-8 md:mt-6 lg:grid-cols-12 lg:gap-x-12">
          {/* From lg the column stretches to the photograph: title at its top edge, note at its foot. */}
          <div className="flex flex-col lg:col-span-6 lg:justify-between">
            <div>
            <h1 id="contact-title" className="display-xl">
              {contact.title}
            </h1>
            <p className="body-lg mt-4 max-w-[44ch] text-ink-soft">{contact.lede}</p>

            {email ? (
              <div className="mt-7 border-t border-line pt-6 md:mt-8">
                <p className="eyebrow text-gold-600">{contact.emailLabel}</p>
                <a
                  href={`mailto:${email}`}
                  className="display-lg link-text mt-2 inline-block py-1 [overflow-wrap:anywhere]"
                >
                  {email}
                </a>
              </div>
            ) : null}
            </div>

            <div className="mt-5 lg:border-t lg:border-line lg:pt-5">
              <p className="max-w-[52ch] text-ink-soft">{contact.note}</p>
            </div>
          </div>

          <div className="relative aspect-[16/9] sm:aspect-[3/2] lg:col-span-6">
            <FramedPicture image={benchFrame.image} icon="knot" sizes="(min-width: 1024px) 45vw, 100vw" loading="eager" />
          </div>
        </div>
      </section>

      <AnswerCards title={contact.answersTitle} items={contact.answers} />

      <JsonLd
        data={webPageJsonLd("ContactPage", {
          name: contact.title,
          description: contact.description,
          path: PATH,
        })}
      />
    </>
  );
}
