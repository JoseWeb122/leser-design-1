import { useEffect, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Lock } from "lucide-react";
import { SPECIALTY_OPTIONS, US_STATES } from "../data";

type Values = {
  name: string;
  practice: string;
  email: string;
  phone: string;
  state: string;
  specialty: string;
  message: string;
};
type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = { name: "", practice: "", email: "", phone: "", state: "", specialty: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[0-9+()\-.\s]{7,20}$/;

export function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Please enter your full name.";
  else if (v.name.trim().length < 2) e.name = "Name should be at least 2 characters.";
  if (!v.practice.trim()) e.practice = "Please enter your practice name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter a valid email, such as name@practice.com.";
  if (v.phone.trim() && !PHONE_RE.test(v.phone.trim())) e.phone = "Enter a valid phone number, or leave it blank.";
  if (!v.state) e.state = "Select your state.";
  if (!v.specialty) e.specialty = "Select a specialty.";
  if (v.message.length > 600) e.message = "Please keep your message under 600 characters.";
  return e;
}

function Label({ htmlFor, children, required }: { htmlFor: string; children: React.ReactNode; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 flex items-center gap-1 text-sm font-semibold text-snow">
      {children}
      {required ? <span className="text-red" aria-hidden="true">*</span> : <span className="text-xs font-normal text-muted">(optional)</span>}
    </label>
  );
}

export default function BookDemo() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [formError, setFormError] = useState("");

  // Prefill from event cards / CTAs
  useEffect(() => {
    const handler = (e: Event) => {
      const d = (e as CustomEvent<{ message?: string; specialty?: string }>).detail;
      setValues((v) => ({ ...v, message: d.message ?? v.message, specialty: d.specialty ?? v.specialty }));
      setStatus("idle");
    };
    window.addEventListener("prefill-demo", handler);
    return () => window.removeEventListener("prefill-demo", handler);
  }, []);

  const update = (k: keyof Values) => (ev: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...values, [k]: ev.target.value };
    setValues(next);
    if (touched[k]) setErrors(validate(next));
  };
  const blur = (k: keyof Values) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(values));
  };

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, practice: true, email: true, phone: true, state: true, specialty: true, message: true });
    if (Object.keys(errs).length) {
      setFormError("Please correct the highlighted fields.");
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }
    setFormError("");
    setStatus("loading");
    // Front-end simulation only. No request is sent and nothing is delivered.
    window.setTimeout(() => setStatus("success"), 1600);
  };

  const invalid = (k: keyof Values) => (touched[k] && errors[k] ? true : undefined);
  const errorMsg = (k: keyof Values) =>
    touched[k] && errors[k] ? (
      <p id={`${k}-error`} className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-300">
        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> {errors[k]}
      </p>
    ) : null;
  const fieldClass = (k: keyof Values) => `field-dark ${touched[k] && errors[k] ? "!border-red-400/70 focus:!ring-red-400/20" : ""}`;
  const describe = (k: keyof Values) => (touched[k] && errors[k] ? `${k}-error` : undefined);

  return (
    <section id="demo" aria-labelledby="demo-title" className="relative overflow-hidden bg-charcoal py-24 lg:py-32">
      <div className="grid-bg absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="glow-pulse absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-red/15 blur-[120px]" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-5 lg:pt-6" data-reveal>
          <p className="eyebrow">Book a demo</p>
          <h2 id="demo-title" className="h-section mt-4 text-white">See What Advanced Laser Technology Can <span className="text-red">Do for Your Practice.</span></h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">Explore the technology, ask questions, and experience the possibilities through a personalized demonstration.</p>
          <ul className="mt-10 space-y-4 text-sm text-snow/90">
            {["Review applications for your specialty", "Ask about research and clinical protocols", "Discuss format options for your team or study club"].map((t) => (
              <li key={t} className="flex items-start gap-3"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red" aria-hidden="true" />{t}</li>
            ))}
          </ul>
          <p className="mt-10 flex items-start gap-2 text-xs leading-relaxed text-muted/80">
            <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            This is a front-end demonstration form. Submitting it does not send a request or store your details.
          </p>
        </div>

        <div className="lg:col-span-7" data-reveal>
          <div className="glass relative overflow-hidden rounded-[28px] p-6 sm:p-10">
            {status === "success" ? (
              <div role="status" className="py-10 text-center">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-red/15 text-red"><CheckCircle2 className="h-9 w-9" aria-hidden="true" /></div>
                <h3 className="mt-6 font-display text-2xl font-semibold text-white">Demo request received (demo mode)</h3>
                <p className="mx-auto mt-3 max-w-md text-muted">This is a simulated success state. No request has been delivered. Connect this form to your CRM or email service to go live.</p>
                <button type="button" onClick={() => { setValues(EMPTY); setErrors({}); setTouched({}); setStatus("idle"); }} className="btn-ghost mt-8">Submit another request</button>
              </div>
            ) : (
              <form noValidate onSubmit={submit} aria-label="Request a demonstration">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="name" required>Full name</Label>
                    <input id="name" name="name" autoComplete="name" value={values.name} onChange={update("name")} onBlur={blur("name")} aria-invalid={invalid("name")} aria-describedby={describe("name")} className={fieldClass("name")} placeholder="Jane Smith" />
                    {errorMsg("name")}
                  </div>
                  <div>
                    <Label htmlFor="practice" required>Practice name</Label>
                    <input id="practice" name="practice" autoComplete="organization" value={values.practice} onChange={update("practice")} onBlur={blur("practice")} aria-invalid={invalid("practice")} aria-describedby={describe("practice")} className={fieldClass("practice")} placeholder="Practice name" />
                    {errorMsg("practice")}
                  </div>
                  <div>
                    <Label htmlFor="email" required>Email</Label>
                    <input id="email" name="email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={update("email")} onBlur={blur("email")} aria-invalid={invalid("email")} aria-describedby={describe("email")} className={fieldClass("email")} placeholder="you@practice.com" />
                    {errorMsg("email")}
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={update("phone")} onBlur={blur("phone")} aria-invalid={invalid("phone")} aria-describedby={describe("phone")} className={fieldClass("phone")} placeholder="(555) 555-5555" />
                    {errorMsg("phone")}
                  </div>
                  <div>
                    <Label htmlFor="state" required>State</Label>
                    <select id="state" name="state" value={values.state} onChange={update("state")} onBlur={blur("state")} aria-invalid={invalid("state")} aria-describedby={describe("state")} className={fieldClass("state")}>
                      <option value="">Select a state</option>
                      {US_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {errorMsg("state")}
                  </div>
                  <div>
                    <Label htmlFor="specialty" required>Specialty</Label>
                    <select id="specialty" name="specialty" value={values.specialty} onChange={update("specialty")} onBlur={blur("specialty")} aria-invalid={invalid("specialty")} aria-describedby={describe("specialty")} className={fieldClass("specialty")}>
                      <option value="">Select a specialty</option>
                      {SPECIALTY_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {errorMsg("specialty")}
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="message">Message</Label>
                    <textarea id="message" name="message" rows={4} value={values.message} onChange={update("message")} onBlur={blur("message")} aria-invalid={invalid("message")} aria-describedby={describe("message")} className={`${fieldClass("message")} resize-y`} placeholder="Tell us what you'd like to explore." />
                    <div className="mt-2 flex justify-between text-xs text-muted">
                      {errorMsg("message") ?? <span />}
                      <span className="tabular-nums">{values.message.length}/600</span>
                    </div>
                  </div>
                </div>

                {formError && (
                  <p role="alert" className="mt-6 flex items-center gap-2 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                    <AlertCircle className="h-4 w-4" aria-hidden="true" /> {formError}
                  </p>
                )}

                <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-muted"><span className="text-red">*</span> Required fields</p>
                  <button type="submit" disabled={status === "loading"} className="btn-primary disabled:cursor-wait disabled:opacity-80 disabled:hover:translate-y-0">
                    {status === "loading" ? (<><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending request…</>) : "Request a Demonstration"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
