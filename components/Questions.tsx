import { Plus } from "lucide-react";
import { faqs } from "@/lib/faqs";
import { ShopLink } from "@/components/ShopUI";

export default function Questions({ full = false }) {
  return (
    <section id="page-faq" className="shop-section" aria-label={full ? "Questions and answers" : undefined}>
      <div className="shop-wrap shop-info-grid shop-faq">
        <div>
          <h2 className="shop-title">{full ? "About the drinks" : "Quick questions"}</h2>
          <p>{full ? "If you have a question about a can you bought, keep the can handy when you get in touch." : "Find out where to buy the drinks, what’s in them and which can to look for."}</p>
          <ShopLink href={full ? "/contact" : "/faq"}>{full ? "Contact us" : "View all FAQs"}</ShopLink>
        </div>
        <div className="shop-accordion">
          {(full ? faqs : faqs.slice(0, 3)).map(({ q, a, link }) => (
            <details key={q}>
              <summary>{q}<Plus size={20} aria-hidden="true" /></summary>
              <div>
                <p>{a}</p>
                {link && <ShopLink href={link.href}>{link.label}</ShopLink>}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
