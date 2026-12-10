"use client";

import { useState } from "react";
import { BRAND, waLink } from "@/lib/config";

/** The Phool Dei Edit waitlist — a small form that opens WhatsApp. */
export default function PhoolDeiWaitlist() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);

  const message = `Namaste Bloody Phool! Please add me to THE PHOOLDEI EDIT list.
Name: ${name || "—"}
Phone: ${phone || "—"}
I want the Chaitra guldasta for my doorstep.`;

  const link = waLink(message);

  return (
    <div className="stamp-border border-2 border-ink bg-cream p-5 md:p-6">
      <p className="font-mono text-[9.5px] font-bold tracking-[0.26em] text-riso">
        THE PHOOLDEI EDIT — JOIN THE LIST
      </p>
      <p className="mt-2 font-serif text-[14px] leading-[1.7] text-inksoft">
        The drop opens every Chaitra Sankranti, mid-March, and is limited by how
        fast two hands can twist. Leave your name and number; she messages you
        when the list opens.
      </p>
      {sent ? (
        <div className="mt-4 border border-ink/40 bg-paper p-4">
          <p className="font-fraunces text-xl italic text-ink">
            You are on the list — almost.
          </p>
          <p className="mt-2 font-serif text-[13.5px] leading-[1.7] text-inksoft">
            Send the message on WhatsApp to finish joining. She will write back
            before Chaitra with the edit and the price.
          </p>
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="stamp-border mt-4 inline-block bg-ink px-5 py-2.5 font-mono text-[10.5px] font-bold tracking-[0.18em] text-paper"
          >
            OPEN WHATSAPP →
          </a>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim() || !phone.trim()) return;
            setSent(true);
          }}
          className="mt-4 grid gap-3 sm:grid-cols-2"
        >
          <label className="block">
            <span className="font-mono text-[9px] tracking-[0.2em] text-inksoft">
              NAME — नाम
            </span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="mt-1 w-full border-2 border-ink bg-paper px-3 py-2 font-serif text-[14px] text-ink outline-none placeholder:text-inksoft/50 focus:border-riso"
              placeholder="Your name"
            />
          </label>
          <label className="block">
            <span className="font-mono text-[9px] tracking-[0.2em] text-inksoft">
              PHONE — फ़ोन
            </span>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              inputMode="tel"
              className="mt-1 w-full border-2 border-ink bg-paper px-3 py-2 font-serif text-[14px] text-ink outline-none placeholder:text-inksoft/50 focus:border-riso"
              placeholder="+91"
            />
          </label>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="stamp-border bg-ink px-5 py-2.5 font-mono text-[10.5px] font-bold tracking-[0.2em] text-paper transition-transform hover:-rotate-1"
            >
              JOIN THE LIST — फूलदेई के लिए
            </button>
            <p className="mt-2 font-mono text-[8.5px] tracking-[0.12em] text-inksoft">
              NO SPAM. ONE MESSAGE A YEAR, IN CHAITRA. UNSUBSCRIBE BY SAYING
              “bas, enough phool.”
            </p>
          </div>
        </form>
      )}
      <p className="mt-3 font-mono text-[8.5px] tracking-[0.1em] text-inksoft">
        * OPENS WHATSAPP — THE NUMBER IS A PLACEHOLDER UNTIL THE OFFICIAL ONE GOES
        LIVE ({BRAND.whatsapp})
      </p>
    </div>
  );
}
