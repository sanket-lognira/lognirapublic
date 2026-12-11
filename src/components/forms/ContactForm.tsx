import { cloneElement, isValidElement, useState, type ReactElement, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { z } from "zod";
import { site } from "@/config/site";
import { serviceInterestOptions } from "@/data/navigation";

const schema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name."),
  company: z.string().trim().min(2, "Enter your company name."),
  email: z.string().trim().email("Enter a valid business email."),
  phone: z
    .string()
    .trim()
    .refine((value) => {
      const digits = value.replace(/\D/g, "");
      return digits.length >= 8 && digits.length <= 15;
    }, "Enter a valid phone number with 8 to 15 digits."),
  country: z.string().trim().min(2, "Enter your country."),
  service: z.string().min(1, "Select a service."),
  budget: z.string().optional(),
  description: z.string().trim().min(20, "Describe the project in at least a few sentences.").max(4000, "Please keep the description under 4000 characters."),
  consent: z.boolean().refine((value) => value, "Please agree to the privacy notice before sending."),
  companyWebsite: z.string().max(0, "This enquiry could not be sent."),
});

type FormValues = z.infer<typeof schema>;

type SubmitState =
  | { kind: "idle" }
  | { kind: "validated" }
  | { kind: "sent" }
  | { kind: "error"; message: string };

const budgets = ["Not specified", "To be discussed", "Under 25,000 USD", "25,000–100,000 USD", "Over 100,000 USD"];

export function ContactForm({ topic }: { topic?: string | null }) {
  const [state, setState] = useState<SubmitState>({ kind: "idle" });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      company: "",
      email: "",
      phone: "",
      country: "",
      service: "",
      budget: "",
      description: "",
      consent: false,
      companyWebsite: "",
    },
  });

  async function onSubmit(values: FormValues) {
    setState({ kind: "idle" });
    if (values.companyWebsite) {
      setState({ kind: "error", message: "This enquiry could not be sent." });
      return;
    }

    const payload = {
      fullName: values.fullName,
      company: values.company,
      email: values.email,
      phone: values.phone,
      country: values.country,
      service: values.service,
      budget: values.budget || undefined,
      description: values.description,
      consent: true,
      topic: topic || undefined,
    };

    if (!site.contactEndpoint) {
      setState({ kind: "validated" });
      reset();
      return;
    }

    try {
      const response = await fetch(site.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        throw new Error("Request failed");
      }
      setState({ kind: "sent" });
      reset();
    } catch {
      setState({
        kind: "error",
        message: "We could not submit your enquiry. Please try again in a moment.",
      });
    }
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
      {topic ? (
        <p className="rounded-xl bg-mist px-4 py-3 text-sm text-ink">
          Enquiry topic: <span className="font-semibold">{topic}</span>
        </p>
      ) : null}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Company website
          <input tabIndex={-1} autoComplete="off" {...register("companyWebsite")} />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" error={errors.fullName?.message} id="fullName">
          <input id="fullName" autoComplete="name" className={inputClass} {...register("fullName")} />
        </Field>
        <Field label="Company name" error={errors.company?.message} id="company">
          <input id="company" autoComplete="organization" className={inputClass} {...register("company")} />
        </Field>
        <Field label="Business email" error={errors.email?.message} id="email">
          <input id="email" type="email" autoComplete="email" className={inputClass} {...register("email")} />
        </Field>
        <Field label="Phone number" error={errors.phone?.message} id="phone">
          <input id="phone" type="tel" autoComplete="tel" className={inputClass} {...register("phone")} />
        </Field>
        <Field label="Country" error={errors.country?.message} id="country">
          <input id="country" autoComplete="country-name" className={inputClass} {...register("country")} />
        </Field>
        <Field label="Service interested in" error={errors.service?.message} id="service">
          <select id="service" className={inputClass} defaultValue="" {...register("service")}>
            <option value="" disabled>
              Select a service
            </option>
            {serviceInterestOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Project budget (optional)" error={errors.budget?.message} id="budget">
        <select id="budget" className={inputClass} defaultValue="" {...register("budget")}>
          {budgets.map((option) => (
            <option key={option} value={option === "Not specified" ? "" : option}>
              {option}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Project description" error={errors.description?.message} id="description">
        <textarea id="description" rows={6} className={inputClass} {...register("description")} />
      </Field>
      <div>
        <div className="flex items-start gap-3">
          <input id="consent" type="checkbox" className="mt-1 h-4 w-4" {...register("consent")} />
          <label htmlFor="consent" className="text-sm leading-6 text-ink">
            I agree that this enquiry may be used to respond to me, as described in the{" "}
            <Link to="/privacy" className="font-semibold text-accent">
              Privacy Policy
            </Link>
            .
          </label>
        </div>
        {errors.consent ? <p className="mt-2 text-sm text-red-700">{errors.consent.message}</p> : null}
      </div>
      {state.kind === "validated" ? (
        <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          Your enquiry is valid. This website is not connected to a message service yet, so nothing was emailed or saved. The team will not receive it until that connection is turned on.
        </div>
      ) : null}
      {state.kind === "sent" ? (
        <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
          Thank you. Your enquiry was submitted. The team will review it.
        </div>
      ) : null}
      {state.kind === "error" ? (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {state.message}
        </div>
      ) : null}
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-11 items-center justify-center rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
      >
        {isSubmitting ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}

const inputClass =
  "mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm text-ink outline-none focus:border-accent";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  const control = isValidElement(children)
    ? cloneElement(children as ReactElement<{ "aria-invalid"?: boolean; "aria-describedby"?: string }>, {
        "aria-invalid": Boolean(error) || undefined,
        "aria-describedby": error ? `${id}-error` : undefined,
      })
    : children;

  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-navy">
        {label}
      </label>
      {control}
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}
