"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { PublicShell } from "@/components/navigation";
import { Button, Input, Textarea } from "@/components/ui";

const INFO = [
  {
    icon: Mail,
    title: "Email",
    text: "support@carrent.co.uk",
    hint: "We respond within 1 business day.",
  },
  {
    icon: Phone,
    title: "Phone",
    text: "+44 141 000 0000",
    hint: "Mon–Fri, 9am–5pm GMT.",
  },
  {
    icon: MapPin,
    title: "Office",
    text: "Glasgow, Scotland",
    hint: "UK & Scotland-first operations.",
  },
  {
    icon: Clock,
    title: "Response time",
    text: "Under 24 hours",
    hint: "For urgent account or handover issues.",
  },
];

export default function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSent(true);
    }, 800);
  };

  return (
    <PublicShell>
      <div className="bg-bone text-ink py-12 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 lg:px-8">
          {sent ? (
            <div className="max-w-md mx-auto text-center py-16 rounded-2xl border border-hairline bg-surface-pearl p-8">
              <div className="w-16 h-16 rounded-full bg-amber/20 text-ink flex items-center justify-center mx-auto mb-6">
                <Send className="w-7 h-7 text-amber" />
              </div>
              <h1 className="text-display-lg text-ink mb-3">Message sent</h1>
              <p className="text-body text-body-muted mb-8">
                Thank you for getting in touch. Our support team will reply shortly.
              </p>
              <Button variant="ghost" onClick={() => setSent(false)}>
                Send another message
              </Button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-12 gap-12">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h1 className="text-hero-display text-ink mb-3">Contact us</h1>
                  <p className="text-lead text-body-muted">
                    Have a question about renting, onboarding, or managed fleet? Get in touch.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-5 rounded-2xl border border-hairline bg-surface-pearl p-6 lg:p-8"
                >
                  <Input label="Full name" placeholder="Jane Smith" required />
                  <Input label="Email address" placeholder="jane@example.com" type="email" required />
                  <Input label="Subject" placeholder="How can we help?" required />
                  <Textarea
                    label="Message"
                    rows={5}
                    placeholder="Tell us about your enquiry…"
                    required
                  />
                  <Button type="submit" loading={submitting} className="w-full">
                    Send message
                  </Button>
                </form>
              </div>

              <div className="lg:col-span-5 space-y-4 lg:pt-28">
                {INFO.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 p-5 rounded-xl border border-hairline bg-surface-pearl"
                    >
                      <div className="w-10 h-10 rounded-xl bg-amber/15 text-ink flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-body font-semibold text-ink">{item.title}</h2>
                        <p className="text-caption font-medium text-ink">{item.text}</p>
                        <p className="text-xs text-body-muted mt-1">{item.hint}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </PublicShell>
  );
}
