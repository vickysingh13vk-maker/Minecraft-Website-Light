import Link from "next/link";
import { faqs } from "@/lib/faqs";
export default function Questions({ full = false }) {
  const Heading = full ? "h1" : "h2";
  return (
    <section id="page-faq">
      <Heading className="title">Quick questions</Heading>
      {faqs.map(({ q, a }, i) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>
            {a}{" "}
            {i === 0 && (
              <Link className="underlined" href="/stores">
                Find a store →
              </Link>
            )}
          </p>
        </details>
      ))}
      <p className="text-center">
        <Link href="/contact" className="underlined">
          Still have a question? Contact us →
        </Link>
      </p>
    </section>
  );
}
