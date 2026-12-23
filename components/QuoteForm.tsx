"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

const products = ["Pizza boxes, plain", "Pizza boxes, printed", "Produce or fruit boxes", "Seedling or plant boxes", "A-box / RSC cartons", "Paper in rolls or sheets", "Several of these"];
const supply = ["Full container to a US port", "Full container delivered to our door", "Pallets from New Jersey stock", "Second approved supplier", "Backup / emergency supply", "EU-made alternative to Türkiye or China", "Not sure yet"];
const problems = ["Quality changes between orders", "Damaged deliveries", "Late or short deliveries", "Print minimums too high", "Tariff or antidumping risk", "Price", "No problem, just comparing"];
const roles = ["Pizza chain or franchise", "Distributor or importer", "Food manufacturer", "Grower, packer or nursery", "Independent pizzeria", "Other"];

type State = "idle" | "sending" | "sent" | { error: string };

export function QuoteForm({ email }: { email: string }) {
  const params = useSearchParams();
  const estimate = params.get("estimate")?.slice(0, 600) ?? "";
  const [state, setState] = useState<State>("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState("sending");
    try {
      const res = await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (res.ok) return setState("sent");
      const body = await res.json().catch(() => ({}));
      setState({ error: body.error ?? "Your request was not sent." });
    } catch {
      setState({ error: "Your request was not sent because the connection failed." });
    }
  }

  if (state === "sent")
    return (
      <div role="status" className="border-l-4 border-blue bg-board p-6">
        <p className="text-xl font-bold">Your request has been sent.</p>
        <p className="mt-2 text-soft">We will reply by email with questions or a price. If you have a photo or drawing of your current box, send it to <a className="link" href={`mailto:${email}`}>{email}</a>.</p>
      </div>
    );

  const text = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div><label className="label" htmlFor={name}>{label}{!props.required && <span className="font-normal text-soft"> (optional)</span>}</label><input className="field" id={name} name={name} maxLength={200} {...props} /></div>
  );
  const select = (name: string, label: string, options: string[]) => (
    <div><label className="label" htmlFor={name}>{label}</label><select className="field" id={name} name={name} required defaultValue=""><option value="" disabled>Choose one</option>{options.map((o) => <option key={o}>{o}</option>)}</select></div>
  );

  return (
    <form onSubmit={submit} className="space-y-8">
      <fieldset className="grid gap-5 md:grid-cols-2">
        <legend className="mb-4 text-xl font-bold">What you need</legend>
        {select("product", "Product", products)}
        {select("supply", "How you want it supplied", supply)}
        {text("sizes", "Sizes or dimensions", { required: true, placeholder: "14 and 16 inch, B-flute" })}
        {text("quantity", "Quantity per month", { required: true, placeholder: "40,000 boxes" })}
        {text("destination", "Destination port or ZIP code", { required: true, placeholder: "Newark, or 08810" })}
        <div><label className="label" htmlFor="problem">Main problem with your current supply<span className="font-normal text-soft"> (optional)</span></label><select className="field" id="problem" name="problem" defaultValue=""><option value="">Choose one</option>{problems.map((o) => <option key={o}>{o}</option>)}</select></div>
        {text("currentPrice", "Current price per box", { placeholder: "$0.42 delivered" })}
      </fieldset>
      <fieldset className="grid gap-5 md:grid-cols-2">
        <legend className="mb-4 text-xl font-bold">Who to reply to</legend>
        {text("name", "Your name", { required: true, autoComplete: "name" })}
        {text("company", "Company", { required: true, autoComplete: "organization" })}
        {text("email", "Work email", { required: true, type: "email", autoComplete: "email" })}
        {text("phone", "Phone", { type: "tel", autoComplete: "tel" })}
        <div className="md:col-span-2">{select("role", "Type of business", roles)}</div>
        <div className="md:col-span-2">
          <label className="label" htmlFor="message">Print, deadline or anything else <span className="font-normal text-soft">(optional)</span></label>
          <textarea className="field" id="message" name="message" rows={5} maxLength={3000} defaultValue={estimate && `My calculator estimate: ${estimate}`} />
        </div>
        <div aria-hidden className="absolute -left-[9999px]"><label>Leave empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      </fieldset>
      {typeof state === "object" && (
        <p role="alert" className="border-l-4 border-red bg-board p-4">{state.error} Please email us at <a className="link" href={`mailto:${email}`}>{email}</a>.</p>
      )}
      <div>
        <button className="btn btn-red" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Send request"}</button>
        <p className="mt-3 text-sm text-soft">We use these details to answer your request. See the <Link className="link" href="/privacy">privacy page</Link>.</p>
      </div>
    </form>
  );
}
