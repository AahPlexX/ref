import type { Offer } from "@/data/schema";

/** Redemption troubleshooting and FAQ. Both render only when the record supplies entries. */
export function OfferHelp({ offer }: { readonly offer: Offer }) {
  return (
    <>
      {offer.troubleshooting.length > 0 ? (
        <section aria-labelledby="troubleshooting-heading" className="flex flex-col gap-fluid-sm">
          <h2 id="troubleshooting-heading" className="text-fluid-xl font-semibold">
            If the bonus does not arrive
          </h2>
          <dl className="flex max-w-measure flex-col gap-fluid-sm">
            {offer.troubleshooting.map((item) => (
              <div key={item.problem}>
                <dt className="font-semibold">{item.problem}</dt>
                <dd>{item.fix}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}
      {offer.faqs.length > 0 ? (
        <section aria-labelledby="faq-heading" className="flex flex-col gap-fluid-sm">
          <h2 id="faq-heading" className="text-fluid-xl font-semibold">
            Frequently asked questions
          </h2>
          <div className="flex max-w-measure flex-col gap-fluid-sm">
            {offer.faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-semibold">{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
