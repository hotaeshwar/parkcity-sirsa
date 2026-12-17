"use client";

import { useState } from "react";
import { CheckCircle2, ArrowUpRight, MapPin, PhoneCall, Send } from "lucide-react";

const LOCATION_MAPS = [
  {
    id: "mall-map",
    label: "Parkcity Mall",
    address: "Delhi Pull, Hisar Road, Sirsa",
    src: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3470.3831360978015!2d75.0346717755355!3d29.563453675168997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjnCsDMzJzQ4LjQiTiA3NcKwMDInMTQuMSJF!5e0!3m2!1sen!2snl!4v1797521807452!5m2!1sen!2snl",
  },
  {
    id: "parkcity-map",
    label: "Parkcity Township",
    address: "Sant Nagar, Opp. Amritsari Haveli, Hisar Road, Sirsa",
    src: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3471.5932357770594!2d75.07271957553401!3d29.528213475187982!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjnCsDMxJzQxLjYiTiA3NcKwMDQnMzEuMSJF!5e0!3m2!1sen!2snl!4v1797521865549!5m2!1sen!2snl",
  },
  {
    id: "anantam-map",
    label: "Anantam Homes",
    address: "Near Delhi Pull, Hisar Road, Sirsa, Haryana",
    src: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3470.3831360978015!2d75.0346717755355!3d29.563453675168997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjnCsDMzJzQ4LjQiTiA3NcKwMDInMTQuMSJF!5e0!3m2!1sen!2snl!4v1797521904648!5m2!1sen!2snl",
  },
];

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

              <div className="mt-6">
                <a
                  href="tel:9542970000"
                  className="inline-flex items-center gap-2 rounded-full border border-ashar-gold bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-ashar-dark transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-ashar-gold hover:text-ashar-navy hover:shadow-md active:scale-95"
                >
                  <PhoneCall className="h-4 w-4 shrink-0 text-ashar-gold group-hover:text-ashar-navy" />
                  <span>Call Now · 9542970000</span>
                </a>
              </div>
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
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-ashar-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ashar-navy transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-ashar-gold-dark hover:shadow-md active:scale-95"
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
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-ashar-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-ashar-navy transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-ashar-gold-dark hover:shadow-md active:scale-95"
                  >
                    <Send className="h-4 w-4 shrink-0" />
                    <span>Send Enquiry</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Responsive Google Maps Locations */}
        <div className="mt-14 border-t border-ashar-dark/10 pt-12">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-ashar-gold">
              Visit Our Sites
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-ashar-dark">
              Site Locations in Sirsa
            </h3>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {LOCATION_MAPS.map((loc, idx) => (
              <div
                key={loc.id}
                className={`overflow-hidden rounded-xl border border-ashar-dark/10 border-t-4 border-t-ashar-gold bg-white shadow-sm ${
                  idx === 2 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="p-4 sm:p-5 border-b border-ashar-dark/10">
                  <p className="flex items-center gap-1.5 font-display text-lg font-bold text-ashar-dark">
                    <MapPin className="h-4 w-4 shrink-0 text-ashar-gold" />
                    <span>{loc.label}</span>
                  </p>
                  <p className="mt-1 text-xs text-ashar-muted">{loc.address}</p>
                </div>
                <div className="h-[260px] sm:h-[300px] lg:h-[320px] w-full bg-ashar-light">
                  <iframe
                    src={loc.src}
                    title={`${loc.label} Google Map`}
                    className="h-full w-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
