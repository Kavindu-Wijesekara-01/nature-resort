"use client";

import { useState } from "react";
import { Field } from "@/components/forms/field";
import { RequestReady } from "@/components/forms/request-ready";

const subjects = ["Room availability", "Airport transfer", "Group or family stay", "Something else"];

export function ContactForm() {
  const [ready, setReady] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(subjects[0]);
  const [message, setMessage] = useState("");

  const body = [message, "", `Name: ${name}`, `Email: ${email}`, ...(phone ? [`Phone: ${phone}`] : [])].join("\n");

  if (ready) {
    return (
      <RequestReady
        heading="Message ready to send"
        subject={`${subject} - ${name}`}
        body={body}
        onEdit={() => setReady(false)}
        lines={[
          ["Name", name],
          ["Email", email],
          ["Topic", subject],
        ]}
      />
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setReady(true);
      }}
      className="card p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" htmlFor="contact-name">
          <input id="contact-name" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} className="field" />
        </Field>
        <Field label="Email" htmlFor="contact-email">
          <input id="contact-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="field" />
        </Field>
        <Field label="Phone or WhatsApp (optional)" htmlFor="contact-phone">
          <input id="contact-phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="field" />
        </Field>
        <Field label="Topic" htmlFor="contact-subject">
          <select id="contact-subject" value={subject} onChange={(e) => setSubject(e.target.value)} className="field">
            {subjects.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </Field>
        <Field label="Message" htmlFor="contact-message" className="sm:col-span-2">
          <textarea id="contact-message" required rows={6} value={message} onChange={(e) => setMessage(e.target.value)} className="field resize-y" />
        </Field>
      </div>
      <button
        type="submit"
        className="mt-6 inline-flex h-12 items-center justify-center rounded-sm bg-charcoal px-7 text-sm font-medium text-ivory transition-colors hover:bg-obsidian"
      >
        Prepare message
      </button>
    </form>
  );
}
