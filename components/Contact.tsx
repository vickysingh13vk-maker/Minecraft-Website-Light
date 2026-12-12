"use client";
import { useState } from "react";
import Link from "next/link";
const topics = [
  [
    "Local shops",
    "Looking for a particular flavour?",
    "Check with your local shop before travelling. The store finder doesn’t show live stock.",
  ],
  [
    "Ingredients",
    "What’s in your can?",
    "Check the label for ingredients and allergens. Tell us the flavour if you need help reading the label.",
  ],
  [
    "Can issues",
    "Something wrong with your drink?",
    "Keep the can. Include the batch code, best-before date, shop and purchase date in your message. You can attach a photo in your email app.",
  ],
  [
    "Feedback",
    "Which flavour would you like next?",
    "Tell us which can you tried, what you liked and what you’d like to taste next.",
  ],
  [
    "Something else",
    "Have another question?",
    "Tell us how we can help below.",
  ],
];
export default function Contact({ full = false }) {
  const [topic, setTopic] = useState(0);
  const Heading = full ? "h1" : "h2";
  return (
    <>
      <div className="sky">
        <section id="support" className="aligned">
          <span className="intro">Urban Pouch support</span>
          <Heading className="title">How can we help?</Heading>
          <div className="tabs">
            {topics.slice(0, 4).map(([title], i) => (
              <button
                key={title}
                aria-pressed={topic === i}
                onClick={() => setTopic(i)}
              >
                {title}
              </button>
            ))}
          </div>
          <div className="help" aria-live="polite">
            <h3>{topics[topic][1]}</h3>
            <p>
              {topics[topic][2]}{" "}
              {topic === 0 && <Link href="/stores">Find a store →</Link>}
            </p>
          </div>
        </section>
      </div>
      <div className="band">
        <section className="split" id="page-contact">
          <div>
            <span className="intro">Get in touch</span>
            <h2>Ask about your drink</h2>
            <p>
              Have a question about a flavour or a can you bought? Tell the
              Urban Pouch team what you’d like to know.
            </p>
            <a href="mailto:team@urbanpouch.co.uk">team@urbanpouch.co.uk</a>
          </div>
          <form
            id="message"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              location.href =
                "mailto:team@urbanpouch.co.uk?subject=" +
                encodeURIComponent("Minecraft Drinks – " + topics[topic][0]) +
                "&body=" +
                encodeURIComponent(f.get("body") + "\n\n" + f.get("person"));
            }}
          >
            <label>
              Your name (optional)
              <input name="person" autoComplete="given-name" maxLength={65} />
            </label>
            <label>
              What’s it about?
              <select
                value={topic}
                onChange={(e) => setTopic(Number(e.target.value))}
              >
                {topics.map(([name], i) => (
                  <option key={name} value={i}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Message
              <textarea
                name="body"
                rows={4}
                required
                maxLength={900}
                placeholder="Which flavour are you asking about?"
              />
            </label>
            <small>
              This opens a draft in your email app. Review it there and press
              Send.
            </small>
            <button>Open email draft →</button>
          </form>
        </section>
      </div>
    </>
  );
}
