"use client";

import { useState } from "react";
import { CheckCircle2, ArrowUpRight } from "lucide-react";

export default function EnquirySection({ defaultProject = "Parkcity Mall" }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    project: defaultProject,
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="enquiry"
      className="relative border-t border-ashar-dark/10 bg-ashar-cream py-20 sm:py-24 lg:py-28 text-ashar-dark"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
                Enquire With Us
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-ashar-dark">
                Let&apos;s Find Your{" "}
                <span className="font-serif italic font-normal text-ashar-gold">
                  Perfect Space.
                </span>
              </h2>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-ashar-muted">
                Register your interest in{" "}
                <span className="font-semibold text-ashar-dark">
                  Parkcity Mall
                </span>{" "}
                or{" "}
                <span className="font-semibold text-ashar-dark">
                  Anantam Homes, Sirsa
                </span>
                . Our team will share official release updates as specifications
                are published.
              </p>
            </div>

            <div className="mt-10 rounded-lg border-l-4 border-ashar-gold bg-white p-6 shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-ashar-gold">
                Preview Notice
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ashar-muted">
                This enquiry form is configured for showcase demonstration. No
                commercial commitments, RERA claims, or finalized unit quotes
                are issued from this preview.
              </p>
            </div>
          </div>

          {/* Form Right Column */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-ashar-dark/10 bg-white p-6 sm:p-8 md:p-10 shadow-sm">
              {submitted ? (
                <div className="flex flex-col items-start py-10">
                  <CheckCircle2 className="h-10 w-10 text-ashar-gold" />
                  <h3 className="mt-5 font-display text-2xl sm:text-3xl font-bold text-ashar-dark">
                    Enquiry Received (Demo Preview)
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-ashar-muted">
                    Thank you,{" "}
                    <span className="font-semibold text-ashar-dark">
                      {formData.fullName || "Guest"}
                    </span>
                    . Your interest in{" "}
                    <span className="font-semibold text-ashar-gold">
                      {formData.project}
                    </span>{" "}
                    has been recorded in this interactive preview.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: "",
                        email: "",
                        phone: "",
                        project: defaultProject,
                        message: "",
                      });
                    }}
                    className="mt-8 inline-flex items-center gap-2 rounded-sm bg-ashar-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-ashar-gold-dark"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ashar-dark"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="mt-2 w-full rounded-sm border border-ashar-dark/15 bg-ashar-cream/60 px-4 py-3 text-sm text-ashar-dark placeholder:text-ashar-muted/60 focus:border-ashar-gold focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ashar-dark"
                      >
                        Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-sm border border-ashar-dark/15 bg-ashar-cream/60 px-4 py-3 text-sm text-ashar-dark placeholder:text-ashar-muted/60 focus:border-ashar-gold focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ashar-dark"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-2 w-full rounded-sm border border-ashar-dark/15 bg-ashar-cream/60 px-4 py-3 text-sm text-ashar-dark placeholder:text-ashar-muted/60 focus:border-ashar-gold focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="project"
                        className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ashar-dark"
                      >
                        Interested Project *
                      </label>
                      <select
                        id="project"
                        name="project"
                        value={formData.project}
                        onChange={handleChange}
                        className="mt-2 w-full rounded-sm border border-ashar-dark/15 bg-ashar-cream/60 px-4 py-3 text-sm text-ashar-dark focus:border-ashar-gold focus:bg-white focus:outline-none"
                      >
                        <option value="Parkcity Mall">Parkcity Mall</option>
                        <option value="Anantam Homes, Sirsa">
                          Anantam Homes, Sirsa
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ashar-dark"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your spatial or investment requirements..."
                      className="mt-2 w-full rounded-sm border border-ashar-dark/15 bg-ashar-cream/60 px-4 py-3 text-sm text-ashar-dark placeholder:text-ashar-muted/60 focus:border-ashar-gold focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-sm bg-ashar-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-ashar-gold-dark"
                  >
                    <span>Send Enquiry</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
