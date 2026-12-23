"use client";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { translate, type Lang } from "@/lib/i18n";
import { MAX_SAMPLES, needs, options, type Need } from "@/lib/request";
import { actions } from "@/lib/site";

type State = "idle" | "sending" | "sent" | { error: string };
type ListKey = "sampleSizes" | "sampleTypes";

// Reading the address this way keeps the form in the static page. useSearchParams would leave a gap that jumps when it loads.
const useQuery = () => new URLSearchParams(useSyncExternalStore(() => () => {}, () => window.location.search, () => ""));

/** Quotes, samples and bids in one form. `start` or `?type=` decides what is ticked first. */
export function QuoteForm({ email, start = "quote", lang = "en" }: { email: string; start?: Need; lang?: Lang }) {
  const t = translate(lang);
  const optional = <span className="font-normal text-soft"> {t("(optional)")}</span>;
  const params = useQuery();
  const estimate = params.get("estimate")?.slice(0, 600) ?? "";
  const size = params.get("size") ?? "";
  const asked = needs.find((n) => n.id === params.get("type"))?.id ?? start;
  const [state, setState] = useState<State>("idle");
  const [picked, setChosen] = useState<Need[] | null>(null);
  const chosen = picked ?? [asked];
  const [edited, setLists] = useState<Record<ListKey, string[]> | null>(null);
  const lists = edited ?? { sampleSizes: options.sampleSizes.filter((s) => s === size), sampleTypes: [] };
  const has = (n: Need) => chosen.includes(n);
  const priced = has("quote") || has("bid");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!chosen.length) return setState({ error: t("Choose a quote, samples or a bid at the top of the form.") });
    if (has("samples") && (!lists.sampleSizes.length || !lists.sampleTypes.length)) return setState({ error: t("Choose at least one sample size and one sample type.") });
    const data = { ...Object.fromEntries(new FormData(e.currentTarget)), lang, needs: chosen, ...(has("samples") ? lists : {}) };
    setState("sending");
    try {
      const res = await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (res.ok) return setState("sent");
      const body = await res.json().catch(() => ({}));
      setState({ error: lang === "en" && body.error ? body.error : t(res.status === 400 ? "Please check the form and the email address." : "Your request was not sent.") });
    } catch {
      setState({ error: t("Your request was not sent because the connection failed.") });
    }
  }

  if (state === "sent")
    return (
      <div role="status" className="border-l-4 border-blue bg-board p-6">
        <p className="text-xl font-bold">{t("Your request has been sent.")}</p>
        <p className="mt-2 text-soft">
          {t("We will reply by email.")}{has("samples") && " " + t("For samples, we confirm what is available and any cost before we send them.")} {t(has("bid") ? "Send your bid documents to" : "Send a photo or drawing of your current box to")} <a className="link" href={`mailto:${email}`}>{email}</a>.
        </p>
      </div>
    );

  const text = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div><label className="label" htmlFor={name}>{t(label)}{!props.required && optional}</label><input className="field" id={name} name={name} maxLength={200} {...props} placeholder={props.placeholder && t(props.placeholder)} /></div>
  );
  const select = (name: string, label: string, list: readonly string[], required = true) => (
    <div><label className="label" htmlFor={name}>{t(label)}{!required && optional}</label><select className="field" id={name} name={name} required={required} defaultValue=""><option value="" disabled={required}>{t("Choose one")}</option>{list.map((o) => <option key={o} value={o}>{t(o)}</option>)}</select></div>
  );
  const tick = "flex min-h-11 cursor-pointer items-center gap-3 rounded border border-[#8c95a4] px-3 py-2 has-checked:border-blue has-checked:bg-board has-disabled:cursor-default has-disabled:opacity-50";
  const checks = (name: ListKey, label: string, max = Infinity) => (
    <fieldset className="md:col-span-2">
      <legend className="label">{t(label)}</legend>
      <div className={`grid gap-2 lg:grid-cols-3 ${name === "sampleSizes" ? "grid-cols-2" : "sm:grid-cols-2"}`}>
        {options[name].map((o) => {
          const on = lists[name].includes(o);
          return (
            <label key={o} className={tick}>
              <input type="checkbox" className="size-4 shrink-0 accent-blue" checked={on} disabled={!on && lists[name].length >= max}
                onChange={() => setLists({ ...lists, [name]: on ? lists[name].filter((x) => x !== o) : [...lists[name], o] })} />
              {t(o)}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
  const legend = (s: string) => <legend className="mb-4 text-xl font-bold">{t(s)}</legend>;

  return (
    <form onSubmit={submit} className="space-y-10">
      <fieldset>
        {legend("What should we send you?")}
        <div className="grid gap-2 md:grid-cols-3">
          {needs.map((n) => (
            <label key={n.id} className={`${tick} font-semibold`}>
              <input type="checkbox" className="size-4 shrink-0 accent-blue" checked={has(n.id)} onChange={() => setChosen(has(n.id) ? chosen.filter((x) => x !== n.id) : [...chosen, n.id])} />
              {t(n.label)}
            </label>
          ))}
        </div>
        <p className="mt-2 text-sm text-soft">{t("You can choose more than one.")}</p>
      </fieldset>

      {has("samples") && (
        <fieldset className="grid gap-5 md:grid-cols-2">
          {legend("Your samples")}
          {checks("sampleSizes", "Sizes")}
          {checks("sampleTypes", "Types, up to 4", MAX_SAMPLES)}
          <div className="md:col-span-2">
            <label className="label" htmlFor="sampleAddress">{t("Delivery address for samples")}</label>
            <textarea className="field" id="sampleAddress" name="sampleAddress" rows={3} maxLength={400} required autoComplete="street-address" placeholder={t("Street, city, state and ZIP code")} />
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
          <div className="md:col-span-2">{text("bidLink", "Bid portal or document link", { type: "url", maxLength: 500, title: "https://" })}</div>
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
          <label className="label" htmlFor="message">{t("Print, deadline or anything else")}{optional}</label>
          <textarea key={estimate} className="field" id="message" name="message" rows={5} maxLength={3000} defaultValue={estimate && `${t("My calculator estimate:")} ${estimate}`} />
        </div>
        <div aria-hidden className="absolute -left-[9999px]"><label>Leave empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      </fieldset>
      {typeof state === "object" && (
        <p role="alert" className="border-l-4 border-red bg-board p-4">{state.error} {t("You can also email us at")} <a className="link" href={`mailto:${email}`}>{email}</a>.</p>
      )}
      <div>
        <button className="btn btn-red" disabled={state === "sending"}>{state === "sending" ? t("Sending") : t("Send request")}</button>
        <p className="mt-3 text-sm text-soft">{t("We use these details to answer your request. See the")} <Link className="link" href={actions[lang].privacy}>{t("privacy page")}</Link>.</p>
      </div>
    </form>
  );
}
