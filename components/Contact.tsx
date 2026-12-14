"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";

const email = "team@urbanpouch.co.uk";
const topics = [
  { name: "Ingredients and allergens", advice: "Tell us which flavour you’re asking about and what you’d like to know about the label.", placeholder: "Which flavour and ingredient are you asking about?" },
  { name: "Finding a local shop", advice: "Include your town or postcode and the flavour you’re looking for. The store finder shows stockists, and shops can confirm availability.", placeholder: "Which flavour and town or postcode?" },
  { name: "A problem with a can", advice: "Keep the can. Include the batch code, best-before date, shop and purchase date. You can attach a photo in your email app.", placeholder: "What happened? Include the flavour and batch details if you have them." },
  { name: "Feedback", advice: "Tell us which drink you tried and what you thought of it.", placeholder: "What would you like us to know?" },
  { name: "Something else", advice: "Tell us how we can help.", placeholder: "How can we help?" },
];

export default function Contact() {
  const [topicIndex, setTopicIndex] = useState(0);
  const topic = topics[topicIndex];

  return (
    <section className="shop-section" aria-labelledby="contact-form-title">
      <div className="shop-wrap shop-contact-grid">
        <form
          className="shop-contact-form"
          onSubmit={(event) => {
            event.preventDefault();
            const fields = new FormData(event.currentTarget);
            const name = String(fields.get("person") ?? "").trim();
            const body = String(fields.get("body") ?? "").trim();
            if (!body) {
              const message = event.currentTarget.elements.namedItem("body") as HTMLTextAreaElement;
              message.setCustomValidity("Enter a message before opening your email draft.");
              message.reportValidity();
              return;
            }
            const subject = encodeURIComponent(`Minecraft Drinks – ${topic.name}`);
            const draft = encodeURIComponent(name ? `${body}\n\n${name}` : body);
            window.location.href = `mailto:${email}?subject=${subject}&body=${draft}`;
          }}
        >
          <h2 className="shop-title" id="contact-form-title">Write to Urban Pouch</h2>
          <label htmlFor="contact-topic">What’s it about?</label>
          <select id="contact-topic" value={topicIndex} onChange={(event) => setTopicIndex(Number(event.target.value))}>
            {topics.map(({ name }, index) => <option value={index} key={name}>{name}</option>)}
          </select>
          <p className="shop-field-help" id="topic-advice" aria-live="polite">{topic.advice}</p>

          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="body"
            aria-describedby="topic-advice"
            rows={5}
            required
            maxLength={900}
            placeholder={topic.placeholder}
            onInput={(event) => event.currentTarget.setCustomValidity("")}
          />

          <label htmlFor="contact-name">Your name <span>(optional)</span></label>
          <input id="contact-name" name="person" autoComplete="name" maxLength={65} />

          <button type="submit" aria-describedby="contact-draft-note">
            <Mail size={18} aria-hidden="true" /> Open email draft
          </button>
          <p className="shop-field-help" id="contact-draft-note">
            Your email app opens with your message. Review it there and press Send.
          </p>
        </form>

        <aside className="shop-contact-aside">
          <div>
            <h2 className="shop-title">Email us directly</h2>
            <a className="shop-link" href={`mailto:${email}`}>{email}</a>
          </div>
          <div>
            <h2 className="shop-title">Looking for a shop?</h2>
            <p>Search by town or postcode in the store finder.</p>
            <Link className="shop-link" href="/stores">Find a store</Link>
          </div>
          <div>
            <h2 className="shop-title">Common questions</h2>
            <p>Find quick answers about flavours, labels and age restrictions.</p>
            <Link className="shop-link" href="/faq">Read the FAQs</Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
