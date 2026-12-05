
import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="micho-container py-16 md:py-24">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
        <section>
          <p className="text-sm uppercase tracking-[0.2em] text-[#B18B70]">
            Get in touch
          </p>

          <h1 className="text-4xl md:text-5xl font-semibold text-[#303D33] mt-5">
            We'd love to hear from you.
          </h1>

          <p className="text-[#77786F] leading-7 mt-6">
            Have a question, suggestion or feedback?
            Send us a message using the form.
          </p>

          <div className="mt-10 space-y-5">
            <div>
              <h3 className="font-semibold text-[#303D33]">Customer Support</h3>
              <p className="text-sm text-[#77786F] mt-1">
                We're here to help with your shopping experience.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-[#303D33]">Our Promise</h3>
              <p className="text-sm text-[#77786F] mt-1">
                Every message matters to us.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white border border-[#E6E3DC] rounded-xl p-6 md:p-8">
          {submitted ? (
            <div className="py-12 text-center">
              <div className="text-4xl mb-4">✓</div>
              <h2 className="text-2xl font-semibold text-[#303D33]">
                Thank you!
              </h2>
              <p className="text-[#77786F] mt-3">
                Your message has been submitted in this demo.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="micho-button mt-7"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Your name
                </label>
                <input
                  required
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-[#E6E3DC] rounded-md px-4 py-3"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Email address
                </label>
                <input
                  required
                  type="email"
                  placeholder="you@example.com"
                  className="w-full border border-[#E6E3DC] rounded-md px-4 py-3"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Subject
                </label>
                <input
                  required
                  type="text"
                  placeholder="How can we help?"
                  className="w-full border border-[#E6E3DC] rounded-md px-4 py-3"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Write your message..."
                  className="w-full border border-[#E6E3DC] rounded-md px-4 py-3 resize-none"
                />
              </div>

              <button type="submit" className="micho-button w-full">
                Send Message
              </button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
