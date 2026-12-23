"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { MAX_SAMPLES, needs, options, type Need } from "@/lib/request";

type State = "idle" | "sending" | "sent" | { error: string };
type ListKey = "sampleSizes" | "sampleTypes";

const Optional = () => <span className="font-normal text-soft"> (optional)</span>;

/** Quotes, samples and bids in one form. `start` or `?type=` decides what is ticked first. */
export function QuoteForm({ email, start = "quote" }: { email: string; start?: Need }) {
  const params = useSearchParams();
  const estimate = params.get("estimate")?.slice(0, 600) ?? "";
  const size = params.get("size") ?? "";
  const asked = needs.find((n) => n.id === params.get("type"))?.id ?? start;
  const [state, setState] = useState<State>("idle");
  const [chosen, setChosen] = useState<Need[]>([asked]);
  const [lists, setLists] = useState<Record<ListKey, string[]>>({ sampleSizes: options.sampleSizes.filter((s) => s === size), sampleTypes: [] });
  const has = (n: Need) => chosen.includes(n);
  const priced = has("quote") || has("bid");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!chosen.length) return setState({ error: "Choose a quote, samples or a bid at the top of the form." });
    if (has("samples") && (!lists.sampleSizes.length || !lists.sampleTypes.length)) return setState({ error: "Choose at least one sample size and one sample type." });
    const data = { ...Object.fromEntries(new FormData(e.currentTarget)), needs: chosen, ...(has("samples") ? lists : {}) };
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
        <p className="mt-2 text-soft">
          We will reply by email.{has("samples") && " For samples, we confirm what is available and any cost before we send them."} Send {has("bid") ? "your bid documents" : "a photo or drawing of your current box"} to <a className="link" href={`mailto:${email}`}>{email}</a>.
        </p>
      </div>
    );

  const text = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div><label className="label" htmlFor={name}>{label}{!props.required && <Optional />}</label><input className="field" id={name} name={name} maxLength={200} {...props} /></div>
  );
  const select = (name: string, label: string, list: readonly string[], required = true) => (
    <div><label className="label" htmlFor={name}>{label}{!required && <Optional />}</label><select className="field" id={name} name={name} required={required} defaultValue=""><option value="" disabled={required}>Choose one</option>{list.map((o) => <option key={o}>{o}</option>)}</select></div>
  );
  const tick = "flex min-h-11 cursor-pointer items-center gap-3 rounded border border-[#8c95a4] px-3 py-2 has-checked:border-blue has-checked:bg-board has-disabled:cursor-default has-disabled:opacity-50";
  const checks = (name: ListKey, label: string, max = Infinity) => (
    <fieldset className="md:col-span-2">
      <legend className="label">{label}</legend>
      <div className={`grid gap-2 lg:grid-cols-3 ${name === "sampleSizes" ? "grid-cols-2" : "sm:grid-cols-2"}`}>
        {options[name].map((o) => {
          const on = lists[name].includes(o);
          return (
            <label key={o} className={tick}>
              <input type="checkbox" className="size-4 shrink-0 accent-blue" checked={on} disabled={!on && lists[name].length >= max}
                onChange={() => setLists({ ...lists, [name]: on ? lists[name].filter((x) => x !== o) : [...lists[name], o] })} />
              {o}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
  const legend = (t: string) => <legend className="mb-4 text-xl font-bold">{t}</legend>;

  return (
    <form onSubmit={submit} className="space-y-10">
      <fieldset>
        {legend("What should we send you?")}
        <div className="grid gap-2 md:grid-cols-3">
          {needs.map((n) => (
            <label key={n.id} className={`${tick} font-semibold`}>
              <input type="checkbox" className="size-4 shrink-0 accent-blue" checked={has(n.id)} onChange={() => setChosen(has(n.id) ? chosen.filter((x) => x !== n.id) : [...chosen, n.id])} />
              {n.label}
            </label>
          ))}
        </div>
        <p className="mt-2 text-sm text-soft">You can choose more than one.</p>
      </fieldset>

      {has("samples") && (
        <fieldset className="grid gap-5 md:grid-cols-2">
          {legend("Your samples")}
          {checks("sampleSizes", "Sizes")}
          {checks("sampleTypes", `Types, up to ${MAX_SAMPLES}`, MAX_SAMPLES)}
          <div className="md:col-span-2">
            <label className="label" htmlFor="sampleAddress">Delivery address for samples</label>
            <textarea className="field" id="sampleAddress" name="sampleAddress" rows={3} maxLength={400} required autoComplete="street-address" placeholder="Street, city, state and ZIP code" />
          </div>
          {text("sampleDate", "Date you need them", { type: "date" })}
        </fieldset>
      )}

      {has("bid") && (
        <fieldset className="grid gap-5 md:grid-cols-2">
          {legend("Your RFP or tender")}
          {text("bidDue", "Bid due date", { type: "date", required: true })}
          {text("contractStart", "Contract start", { type: "date" })}
          {select("vendorRole", "Role you want to fill", options.vendorRole)}
          {select("term", "Contract length", options.term)}
          <div className="md:col-span-2">{text("bidLink", "Bid portal or document link", { type: "url", maxLength: 500, placeholder: "https://" })}</div>
        </fieldset>
      )}

      <fieldset className="grid gap-5 md:grid-cols-2">
        {legend(priced ? "What you need" : "Your volume")}
        {priced && <>
          {select("product", "Product", options.product)}
          {has("quote") && select("supply", "How you want it supplied", options.supply)}
          {text("sizes", "Sizes or dimensions", { required: true, placeholder: "14 and 16 inch, B-flute" })}
        </>}
        {text("quantity", "Quantity per month", { required: true, placeholder: "40,000 boxes" })}
        {priced && <>
          {text("destination", "Destination port or ZIP code", { required: true, placeholder: "Newark, or 08810" })}
          {select("problem", "Main problem with your current supply", options.problem, false)}
          {has("quote") && text("currentPrice", "Current price per box", { placeholder: "$0.42 delivered" })}
        </>}
      </fieldset>

      <fieldset className="grid gap-5 md:grid-cols-2">
        {legend("Who to reply to")}
        {text("name", "Your name", { required: true, autoComplete: "name" })}
        {text("company", "Company", { required: true, autoComplete: "organization" })}
        {text("email", "Work email", { required: true, type: "email", autoComplete: "email" })}
        {text("phone", "Phone", { type: "tel", autoComplete: "tel" })}
        <div className="md:col-span-2">{select("role", "Type of business", options.role)}</div>
        <div className="md:col-span-2">
          <label className="label" htmlFor="message">Print, deadline or anything else<Optional /></label>
          <textarea className="field" id="message" name="message" rows={5} maxLength={3000} defaultValue={estimate && `My calculator estimate: ${estimate}`} />
        </div>
        <div aria-hidden className="absolute -left-[9999px]"><label>Leave empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      </fieldset>
      {typeof state === "object" && (
        <p role="alert" className="border-l-4 border-red bg-board p-4">{state.error} You can also email us at <a className="link" href={`mailto:${email}`}>{email}</a>.</p>
      )}
      <div>
        <button className="btn btn-red" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Send request"}</button>
        <p className="mt-3 text-sm text-soft">We use these details to answer your request. See the <Link className="link" href="/privacy">privacy page</Link>.</p>
      </div>
    </form>
  );
}
