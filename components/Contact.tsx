"use client";

import { contact, t } from "@/content/data";
import { useLanguage } from "./LanguageProvider";

function obfuscatedMailto(email: string) {
  const [user, domain] = email.split("@");
  return `mailto:${user}@${domain}`;
}

export function Contact() {
  const { lang } = useLanguage();
  return (
    <section id="contact" className="border-t border-border py-20 md:py-24">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-8 md:grid-cols-2">
        <div>
          <p className="mb-2.5 font-mono text-xs uppercase tracking-widest text-signal">
            {t(contact.kicker, lang)}
          </p>
          <h2 className="font-display text-[22px] font-semibold">{t(contact.title, lang)}</h2>
        </div>
        <div>
          <p className="mb-2 text-sm text-text-dim">{t(contact.body, lang)}</p>
          <p className="mb-6 font-mono text-xs text-text-faint">{t(contact.cvNote, lang)}</p>
          <div className="flex flex-wrap gap-10">
            <div>
              <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-text-faint">
                {t(contact.emailLabel, lang)}
              </span>
              <a
                href={obfuscatedMailto(contact.email)}
                className="border-b border-border-strong text-[15px]"
              >
                {contact.email}
              </a>
            </div>
            <div>
              <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-wide text-text-faint">
                {t(contact.whatsappLabel, lang)}
              </span>
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-border-strong text-[15px]"
              >
                {t(contact.whatsappAction, lang)}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
