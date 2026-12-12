"use client";
import Link from "next/link";
import { useState } from "react";
export default function Partnership() {
  const [help, setHelp] = useState(false);
  return (
    <section className="split" id="partner">
      <div>
        <img
          className="logo"
          src="/Images/urban-pouch-logo.png"
          alt="Urban Pouch"
        />
        <div aria-live="polite">
          {help ? (
            <>
              <span className="intro">After your purchase</span>
              <h2>Got a question about your can?</h2>
              <p>
                Keep the can handy. The flavour, best-before date and batch code
                help the Urban Pouch team look into your question.
              </p>
              <Link className="btn" href="/contact">
                Contact us →
              </Link>
            </>
          ) : (
            <>
              <span className="intro">Minecraft Drinks in the UK</span>
              <h2>Where can I find a can?</h2>
              <p>
                Enter your town or postcode to see local shops and get
                directions. If you can’t find your favourite flavour nearby, ask
                the Urban Pouch team for help.
              </p>
              <Link className="btn" href="/stores">
                Find a store →
              </Link>
            </>
          )}
        </div>
        <div className="controls">
          <button aria-label="Previous slide" onClick={() => setHelp(!help)}>
            ←
          </button>
          <span>{help ? "02" : "01"} / 02</span>
          <button aria-label="Next slide" onClick={() => setHelp(!help)}>
            →
          </button>
        </div>
      </div>
      <img
        loading="lazy"
        className="slide"
        src={
          help
            ? "/Images/gallery/beach-cooler.webp"
            : "/Images/gallery/checkout.webp"
        }
        alt={
          help ? "Blue cans in a beach cooler" : "A blue can at the checkout"
        }
      />
    </section>
  );
}
