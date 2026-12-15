import type { Metadata } from "next";
import { ShopIntro, ShopLink } from "@/components/ShopUI";

export const metadata: Metadata = {
  title: "Privacy & cookies",
  description: "How this Minecraft Drinks UK website handles your information, cookies and third-party links.",
  alternates: { canonical: "/privacy" },
};

const email = "team@urbanpouch.co.uk";

export default function Privacy() {
  return (
    <>
      <ShopIntro
        title="Privacy & cookies"
        description="A short, plain-English summary of what this website does with your information."
        tone="cream"
      />
      <section className="shop-section shop-legal" aria-labelledby="privacy-title">
        <div className="shop-wrap">
          <div className="shop-legal-card">
            <h2 className="shop-title" id="privacy-title">What we collect</h2>
            <p>
              This website does not collect your personal information itself. It has no accounts, no
              sign-up forms and no payment forms, and it does not store anything about you on our servers.
            </p>
            <h2 className="shop-title">The contact form</h2>
            <p>
              The contact form opens a draft in your own email app, addressed to {email}. Nothing is sent
              until you press Send in that app. If you do send it, we use your name, email address and
              message only to reply to you.
            </p>
            <h2 className="shop-title">Cookies</h2>
            <p>
              We do not set cookies or use analytics or advertising trackers on this website.
            </p>
            <h2 className="shop-title">Third-party services</h2>
            <p>
              The Find a store map loads map tiles from a mapping provider (OpenStreetMap, or Google Maps
              when enabled), so that provider receives your IP address and the area you view. The Directions
              links, and the Buy Now links to Urban Shelf, take you to other websites with their own privacy
              and cookie policies.
            </p>
            <h2 className="shop-title">Store information</h2>
            <p>
              The Find a store page lists shop names and their postcode areas. If you run a listed shop and
              want it changed or removed, email {email}.
            </p>
            <h2 className="shop-title">Your rights and contact</h2>
            <p>
              You can ask us what we hold about you, or ask us to correct or delete it, by emailing{" "}
              <a className="shop-link" href={`mailto:${email}`}>{email}</a>. You can also complain to the
              Information Commissioner&rsquo;s Office (ico.org.uk).
            </p>
            <ShopLink href="/contact">Contact us</ShopLink>
          </div>
        </div>
      </section>
    </>
  );
}
