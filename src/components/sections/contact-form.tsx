"use client";

import { FormEvent, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { leadFormEndpoint } from "@/lib/config";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

function isConfiguredEndpoint(endpoint: string) {
  const normalizedEndpoint = endpoint.trim();

  return (
    normalizedEndpoint.length > 0 &&
    !normalizedEndpoint.includes("your_new_endpoint") &&
    !normalizedEndpoint.toLowerCase().includes("placeholder")
  );
}

export function ContactForm() {
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const { t } = useLanguage();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitStatus("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      fullName: String(formData.get("fullName") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      service: String(formData.get("service") || ""),
      source: "Noa Beauty Landing Page",
      status: "חדש",
      lastContactDate: "",
      nextFollowUpDate: "",
      appointmentBooked: "לא",
      notes: String(formData.get("notes") || ""),
    };

    console.log("Lead payload:", payload);
    console.log("Lead endpoint:", leadFormEndpoint);

    if (!isConfiguredEndpoint(leadFormEndpoint)) {
      console.error("Lead endpoint is empty or still a placeholder.");
      setSubmitStatus("error");
      return;
    }

    try {
      await fetch(leadFormEndpoint, {
        method: "POST",
        // no-cors lets the browser send to Apps Script, but the response is opaque and cannot be verified here.
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(payload),
      });

      setSubmitStatus("success");
      form.reset();
    } catch (error) {
      console.error(error);
      setSubmitStatus("error");
    }
  }

  return (
    <section id="contact" className="bg-white px-5 py-16 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <Reveal>
          <SectionHeader
            align="start"
            eyebrow={t.contact.eyebrow}
            title={t.contact.title}
            description={t.contact.description}
          />
        </Reveal>
        <Reveal delay={0.08}>
          <form
            onSubmit={handleSubmit}
            className="rounded-[32px] border border-[#efdcd4] bg-[#fffaf7] p-5 shadow-[0_24px_70px_rgba(84,55,45,0.12)] sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-semibold text-[#5b3b31]">
                <span>{t.contact.fullName}</span>
                <input
                  required
                  name="fullName"
                  className="min-h-12 w-full rounded-2xl border border-[#e2c9bf] bg-white px-4 text-[#3d2a22] outline-none transition focus:border-[#a96f60]"
                />
              </label>
              <label className="space-y-2 text-sm font-semibold text-[#5b3b31]">
                <span>{t.contact.phone}</span>
                <input
                  required
                  name="phone"
                  inputMode="tel"
                  className="min-h-12 w-full rounded-2xl border border-[#e2c9bf] bg-white px-4 text-[#3d2a22] outline-none transition focus:border-[#a96f60]"
                />
              </label>
              <label className="space-y-2 text-sm font-semibold text-[#5b3b31]">
                <span>{t.contact.email}</span>
                <input
                  required
                  name="email"
                  type="email"
                  className="min-h-12 w-full rounded-2xl border border-[#e2c9bf] bg-white px-4 text-[#3d2a22] outline-none transition focus:border-[#a96f60]"
                />
              </label>
            </div>
            <label className="mt-5 block space-y-2 text-sm font-semibold text-[#5b3b31]">
              <span>{t.contact.treatment}</span>
              <select
                required
                name="service"
                defaultValue=""
                className="min-h-12 w-full rounded-2xl border border-[#e2c9bf] bg-white px-4 text-[#3d2a22] outline-none transition focus:border-[#a96f60]"
              >
                <option value="" disabled>
                  {t.contact.treatmentPlaceholder}
                </option>
                {t.contact.treatments.map((treatment) => (
                  <option key={treatment} value={treatment}>
                    {treatment}
                  </option>
                ))}
              </select>
            </label>
            <label className="mt-5 block space-y-2 text-sm font-semibold text-[#5b3b31]">
              <span>{t.contact.message}</span>
              <textarea
                name="notes"
                rows={5}
                className="w-full resize-none rounded-2xl border border-[#e2c9bf] bg-white px-4 py-3 text-[#3d2a22] outline-none transition focus:border-[#a96f60]"
              />
            </label>
            <button
              type="submit"
              disabled={submitStatus === "submitting"}
              className="mt-6 min-h-12 w-full rounded-full bg-[#6f4638] px-6 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(111,70,56,0.22)] transition hover:bg-[#59372d] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitStatus === "submitting" ? t.contact.submitting : t.contact.submit}
            </button>
            {submitStatus === "success" ? (
              <p className="mt-4 rounded-2xl bg-[#edf7ef] px-4 py-3 text-sm font-semibold text-[#3d6b45]">
                {t.contact.success}
              </p>
            ) : null}
            {submitStatus === "error" ? (
              <p className="mt-4 rounded-2xl bg-[#fff0ee] px-4 py-3 text-sm font-semibold text-[#8a3428]">
                {t.contact.error}
              </p>
            ) : null}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
