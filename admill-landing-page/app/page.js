// app/page.js
'use client';

import React, { useEffect, useState } from "react";
import NextImage from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowRight, FiCheck, FiChevronDown } from "react-icons/fi";
import Media from "@/components/media-frame";

const solutionIcons = {
  "Electrical Engineering": "/icons/electrical-engineering.svg",
  "Power & Energy": "/icons/renewable-energy.svg",
  "Building Automation & BMS": "/icons/building-management.svg",
  "Industrial Automation": "/icons/industrial-automation.svg",
  "Electronic Security": "/icons/electronic-security.svg",
  "Systems Integration": "/icons/systems-integration.svg",
  "Fire & Life Safety": "/icons/fire-safety.svg",
  "Automatic Door Systems": "/icons/automatic-door-systems.svg",
  "Lead & Lag Controllers": "/icons/lead-lag-controllers.svg",
  "LoRa Telemetry Networks": "/icons/lora-telemetry-networks.svg",
  "Asset Tracking": "/icons/asset-tracking.svg",
};

const solutions = [
  {
    title: "Electrical Engineering",
    text: "Power distribution, LV systems, backup power, generators, ATS and electrical infrastructure for demanding facilities.",
    tags: ["LV Systems", "Generators", "ATS", "Power"], href: "/solutions/electrical-engineering"
  },
  {
    title: "Power & Energy",
    text: "Solar, energy monitoring and resilient power solutions designed around reliability, operating cost and continuity.",
    tags: ["Solar", "Energy Monitoring", "Backup Power"], href: "/solutions/power-energy"
  },
  {
    title: "Building Automation & BMS",
    text: "Integrated building control for HVAC, energy, lighting and critical services using open building protocols.",
    tags: ["BMS", "BACnet", "KNX", "HVAC"], href: "/solutions/building-automation"
  },
  {
    title: "Industrial Automation",
    text: "Control, monitoring and industrial communications for plants, production environments and critical processes.",
    tags: ["PLC", "SCADA", "Instrumentation"], href: "/solutions/industrial-automation"
  },
  {
    title: "Electronic Security",
    text: "CCTV, access control, intrusion detection and perimeter systems engineered as part of the wider facility infrastructure.",
    tags: ["CCTV", "Access Control", "Intrusion"], href: "/solutions/electronic-security"
  },
  {
    title: "Systems Integration",
    text: "We connect independent electrical, mechanical, security and building systems into a coordinated operational environment.",
    tags: ["Integration", "BACnet/IP", "Modbus", "IP"], href: "/solutions/systems-integration"
  },
  {
    title: "Fire & Life Safety",
    text: "Fire detection, alarm interfaces and life-safety systems integrated with wider facility infrastructure.",
    tags: ["Fire Detection", "Alarm Interfaces", "Emergency Systems"], href: "/solutions/fire-life-safety"
  },
  {
    title: "Automatic Door Systems",
    text: "Automatic sliding, swing and revolving entrances with access control, safety sensing and life-safety release.",
    tags: ["Sliding Doors", "Access Control", "Entrances"], href: "/solutions/automatic-door-systems"
  },
  {
    title: "Lead & Lag Controllers",
    text: "Custom-built pump and compressor sequencing controllers that balance runtime and protect plant equipment.",
    tags: ["Pump Control", "Duty / Standby", "Custom Panels"], href: "/solutions/lead-lag-controllers"
  },
  {
    title: "LoRa Telemetry Networks",
    text: "Long-range, low-power wireless telemetry connecting remote pumps, tanks and meters to central monitoring.",
    tags: ["LoRaWAN", "Telemetry", "Remote Monitoring"], href: "/solutions/lora-telemetry-networks"
  },
  {
    title: "Asset Tracking",
    text: "UHF RFID portals, handheld readers and LoRa IoT sensors for warehouse inventory, asset registers and field equipment.",
    tags: ["UHF RFID", "LoRa IoT", "Handheld Readers", "Inventory"], href: "/solutions/asset-tracking"
  }
];

const industries = [
  ["Mining & Resources", "Resilient power, monitoring, security and automation for demanding operating environments.", "/industries/mining", "/mining.jpg"],
  ["Manufacturing", "Electrical infrastructure, automation, controls and monitoring for production facilities.", "/industries/manufacturing", "/manufacturing.jpg"],
  ["Commercial Buildings", "Integrated electrical, BMS, security and energy systems for modern facilities.", "/industries/commercial", "/commercial.jpg"],
  ["Healthcare", "Critical power, life safety, security and building systems where reliability matters.", "/industries/healthcare", "/healthcare.jpg"],
  ["Education", "Campus-wide power, connectivity, security, automation and monitoring solutions.", "/industries/education", "/education.jpg"],
  ["Hospitality", "Guest safety, access, BMS and energy systems engineered around operational efficiency.", "/industries/hospitality", "/hospitality.jpg"]
];

const process = [
  ["01", "Understand", "We define the operational problem, site constraints and project requirements."],
  ["02", "Engineer", "We develop the system architecture, equipment selection and implementation approach."],
  ["03", "Integrate", "Electrical, automation, security and building systems are designed to work together."],
  ["04", "Commission", "We test, configure, commission and hand over a working system with the required documentation."],
  ["05", "Support", "We provide ongoing maintenance, troubleshooting and lifecycle support."]
];

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border-light">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full py-5 flex items-center justify-between text-left font-semibold text-primary-text"
        aria-expanded={open}
      >
        <span>{question}</span>
        <FiChevronDown className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <p className="pb-5 text-muted-text leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function HomePage() {
  const [formTimestamp, setFormTimestamp] = useState(0);
  const [canSubmit, setCanSubmit] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    setFormTimestamp(Date.now());
    const timer = setTimeout(() => setCanSubmit(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  async function submitForm(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      company: form.company.value.trim(),
      phone: form.phone.value.trim(),
      projectType: form.projectType.value,
      projectLocation: form.projectLocation.value.trim(),
      projectStage: form.projectStage.value,
      message: form.message.value.trim(),
      honeypot: form.honeypot.value,
      timestamp: form.timestamp.value
    };

    setIsSubmitting(true);
    setFormStatus("Sending your project enquiry…");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Unable to send enquiry.");
      setFormStatus("Your project enquiry has been sent. Our team will be in touch.");
      form.reset();
    } catch (error) {
      console.error(error);
      setFormStatus(error.message || "Unable to send enquiry right now.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="bg-primary-bg text-primary-text">
      <main id="top">
        <section className="relative min-h-[760px] pt-20 flex items-center overflow-hidden bg-[#0A1730]">
          <div className="absolute inset-0">
            <NextImage src="/eng.jpg" alt="" fill priority fetchPriority="high" sizes="100vw" className="object-cover" aria-hidden="true" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A1730]/95 via-[#0A1730]/85 to-[#0A1730]/65" />
          </div>
          <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 w-full text-white">
            <div className="max-w-4xl">
              <p className="text-red-400 font-bold uppercase tracking-[0.22em] text-sm mb-6">Electrical • Automation • Building Systems • Integration</p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tight mb-7">
                Engineering the systems behind <span className="text-red-400">resilient, intelligent facilities.</span>
              </h1>
              <p className="text-xl lg:text-2xl text-white/75 max-w-3xl leading-relaxed mb-9">
                Admill Systems designs, integrates and commissions electrical, energy, building automation, industrial control and electronic security systems for commercial, industrial and institutional facilities in Zimbabwe.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <a href="#contact" className="inline-flex justify-center items-center gap-2 bg-accent-red text-white px-8 py-4 rounded-full font-bold text-lg hover:opacity-90">Discuss a Project <FiArrowRight /></a>
                <a href="#projects" className="inline-flex justify-center items-center gap-2 border border-white/40 px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#0A1730]">View Our Work</a>
              </div>
              <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-white/80">
                {['Design & Engineering', 'Systems Integration', 'Testing & Commissioning', 'Lifecycle Support'].map(item => <span key={item} className="flex items-center gap-2"><FiCheck className="text-red-400" />{item}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-border-light bg-secondary-bg py-14">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-3 gap-10">
            <div><p className="text-accent-red font-bold uppercase tracking-widest text-xs mb-2">Engineering partner</p><h2 className="text-2xl font-bold">One partner across multiple systems.</h2></div>
            <p className="text-muted-text leading-relaxed">Complex facilities rarely have one problem. Power, controls, security, HVAC, networking and monitoring have to operate together. Our role is to engineer that relationship.</p>
            <p className="text-muted-text leading-relaxed">From a new installation to an existing facility upgrade, we focus on reliable infrastructure, clear documentation and commissioning—not simply equipment installation.</p>
          </div>
        </section>

        <section id="solutions" className="py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mb-14"><p className="text-accent-red font-bold uppercase tracking-widest text-sm mb-3">Core capabilities</p><h2 className="text-4xl lg:text-5xl font-bold mb-5">Engineering solutions built around the facility.</h2><p className="text-lg text-muted-text">We combine electrical, electronic and control disciplines to deliver infrastructure that is designed to work as a system.</p></div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border-light border border-border-light">
              {solutions.map((solution) => (
                <Link key={solution.title} href={solution.href} className="bg-primary-bg p-7 hover:bg-secondary-bg transition-colors">
                  <div className="flex items-center gap-4 mb-6">
                    <NextImage src={solutionIcons[solution.title]} alt="" width={36} height={36} className="w-9 h-9" />
                    <div className="w-8 h-1 bg-accent-red" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{solution.title}</h3>
                  <p className="text-muted-text leading-relaxed mb-7">{solution.text}</p>
                  <div className="flex flex-wrap gap-2">{solution.tags.map(tag => <span key={tag} className="text-xs font-semibold border border-border-light px-3 py-1.5 rounded-full">{tag}</span>)}</div>
                  <span className="mt-6 inline-block font-semibold text-accent-red">Explore capability →</span>
                </Link>
              ))}
            </div>
            <div className="mt-10 text-center"><Link href="/solutions" className="inline-flex items-center gap-2 font-semibold text-accent-red hover:opacity-80">See all engineering solutions <FiArrowRight /></Link></div>
          </div>
        </section>

        <section className="bg-secondary-bg py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mb-14"><p className="text-accent-red font-bold uppercase tracking-widest text-sm mb-3">In the field</p><h2 className="text-4xl lg:text-5xl font-bold mb-5">Engineered installations, documented.</h2><p className="text-lg text-muted-text">Representative photographs from electrical, energy and control projects across commercial and industrial facilities.</p></div>
            <div className="grid md:grid-cols-3 gap-7">
              {[
                ["Switchgear and distribution", "electrical-switchroom.jpg", "/electrical-switchroom.jpg"],
                ["Solar and battery storage", "solar-storage.jpg", "/solar-storage.jpg"],
                ["Control rooms and BMS", "bms-control-room.jpg", "/bms-control-room.jpg"]
              ].map(([label, hint, src]) => <figure key={hint}><Media src={src} alt={label} label={label} hint={hint} ratio="4/3" tone="dark" /><figcaption className="mt-4 text-sm font-semibold">{label}</figcaption></figure>)}
            </div>
          </div>
        </section>

        <section id="industries" className="bg-primary-text text-white py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mb-14"><p className="text-accent-red font-bold uppercase tracking-widest text-sm mb-3">Industries</p><h2 className="text-4xl lg:text-5xl font-bold mb-5">Built for environments where reliability matters.</h2><p className="text-white/65 text-lg">Our approach adapts to the operational, safety and continuity requirements of each facility.</p></div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {industries.map(([title, text, href, src]) => <Link href={href} key={title} className="group"><Media src={src} alt={title} label={title} hint={`${href.split("/").pop()}.jpg`} ratio="3/2" tone="dark" imgClassName="object-cover transition-transform duration-500 group-hover:scale-105" /><h3 className="mt-5 text-xl font-bold group-hover:text-red-300">{title}</h3><p className="mt-3 text-white/60 leading-relaxed">{text}</p><span className="mt-4 inline-block text-sm font-semibold">View sector capability →</span></Link>)}
            </div>
          </div>
        </section>

        <section id="approach" className="py-24 bg-secondary-bg">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mb-14"><p className="text-accent-red font-bold uppercase tracking-widest text-sm mb-3">Engineering approach</p><h2 className="text-4xl lg:text-5xl font-bold mb-5">From concept to commissioning.</h2><p className="text-lg text-muted-text">The value is not only in the equipment. It is in the engineering, integration and commissioning that makes the complete installation dependable.</p></div>
            <div className="grid md:grid-cols-5 gap-px bg-border-light border border-border-light">
              {process.map(([number, title, text]) => <div key={number} className="bg-primary-bg p-7"><span className="text-accent-red font-bold text-sm">{number}</span><h3 className="text-xl font-bold mt-5 mb-3">{title}</h3><p className="text-sm text-muted-text leading-relaxed">{text}</p></div>)}
            </div>
          </div>
        </section>

        <section id="projects" className="py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"><div><p className="text-accent-red font-bold uppercase tracking-widest text-sm mb-3">Project evidence</p><h2 className="text-4xl lg:text-5xl font-bold">Real facilities. Real systems. Real results.</h2></div><p className="max-w-xl text-muted-text leading-relaxed">Explore highlighted projects where Admill designed, integrated and commissioned the critical infrastructure.</p></div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              {[
                ["Harare Hippodrome", "Electrical and CCTV works delivered for one of Harare's most storied venues — keeping the lights on and the grounds watched.", "/hh.png", "Electrical · CCTV"],
                ["Custom BMS Solution", "Bespoke building management controls for a religious institution in Harare, tailored to its unique spaces and schedules.", "/lds.jpg", "Building Automation"],
                ["Commercial Facilities", "Integrated security, networking and building systems for multi-building environments.", "/turn.png", "Security · Networking"],
                ["Institutional Infrastructure", "Campus infrastructure combining connectivity, security and operational systems.", "/board.webp", "Connectivity · Security"],
                ["Systems Integration", "Connecting independent systems into a coordinated operational environment.", "/mtgs.jpg", "Integration"],
                ["BYD Harare", "Electrical installation and structured networking powering BYD's Harare showroom and service facility.", "/byd-600x338.webp", "Electrical · Networking"]
              ].map(([title, text, image, tag]) => <article key={title} className="group border border-border-light overflow-hidden bg-primary-bg transition-colors hover:border-accent-red"><Media src={image} alt={title} ratio="16/9" sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw" imgClassName="object-cover transition-transform duration-500 group-hover:scale-105" /><div className="p-7"><div className="flex items-center gap-3 mb-3"><p className="text-accent-red text-xs uppercase font-bold tracking-widest">Featured project</p><span className="text-xs font-semibold border border-border-light px-3 py-1 rounded-full">{tag}</span></div><h3 className="text-2xl font-bold mb-3">{title}</h3><p className="text-muted-text leading-relaxed">{text}</p></div></article>)}
            </div>
          </div>
        </section>

        <section className="bg-secondary-bg py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-wrap gap-3 items-center"><span className="font-bold mr-3">Technologies & protocols</span>{['BACnet/IP', 'KNX', 'Modbus', 'PLC', 'SCADA', 'BMS', 'IP Networking', 'CCTV', 'Access Control'].map(item => <span key={item} className="border border-border-light bg-primary-bg px-4 py-2 rounded-full text-sm font-semibold">{item}</span>)}</div>
        </section>

        <section className="py-24">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent-red font-bold uppercase tracking-widest text-sm mb-3">Technical questions</p><h2 className="text-4xl font-bold mb-10">Frequently asked questions</h2>
            <div>{[
              ["Can you integrate existing building systems?", "Yes. We can assess existing infrastructure and design an integration approach around supported equipment and protocols."],
              ["Do you provide design and commissioning?", "Our approach covers engineering, implementation, testing and commissioning, with project scope defined around the requirements."],
              ["Can you integrate third-party equipment?", "Where equipment exposes suitable interfaces or protocols, integration can be designed around the existing installation."],
              ["Do you work with consulting engineers and EPC contractors?", "Yes. We can support project teams with specialist engineering, systems integration, installation and commissioning scopes."],
              ["Do you provide maintenance and lifecycle support?", "Yes. Support can be structured around preventive maintenance, troubleshooting, system health and ongoing technical requirements."]
            ].map(([q, a]) => <FAQItem key={q} question={q} answer={a} />)}</div>
          </div>
        </section>

        <section id="contact" className="bg-primary-text text-white py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-accent-red font-bold uppercase tracking-widest text-sm mb-3">Start a project</p>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">Have a complex project? Let&apos;s engineer it.</h2>
              <p className="text-white/65 text-lg leading-relaxed mb-8">Tell us what you are building, upgrading or trying to solve. We will use the information to understand the opportunity before discussing scope.</p>
              <div className="space-y-3 text-white/75"><p><strong className="text-white">Harare, Zimbabwe</strong></p><p><a href="mailto:info@admill.co.zw" className="hover:text-white">info@admill.co.zw</a></p><p><a href="tel:+263715017744" className="hover:text-white">+263 715 017 744</a></p></div>
            </div>
            <form onSubmit={submitForm} className="bg-white text-primary-text p-7 md:p-9 grid gap-4" aria-label="Project enquiry form">
              <input type="text" name="honeypot" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <input type="hidden" name="timestamp" value={formTimestamp} />
              <div className="grid md:grid-cols-2 gap-4"><div className="grid gap-1"><label htmlFor="name">Your name *</label><input id="name" name="name" required minLength={2} maxLength={100} autoComplete="name" className="border border-border-light px-4 py-3 rounded-md" /></div><div className="grid gap-1"><label htmlFor="company">Company</label><input id="company" name="company" maxLength={150} autoComplete="organization" className="border border-border-light px-4 py-3 rounded-md" /></div></div>
              <div className="grid md:grid-cols-2 gap-4"><div className="grid gap-1"><label htmlFor="email">Email *</label><input id="email" name="email" type="email" required maxLength={254} autoComplete="email" className="border border-border-light px-4 py-3 rounded-md" /></div><div className="grid gap-1"><label htmlFor="phone">Phone / WhatsApp</label><input id="phone" name="phone" maxLength={50} autoComplete="tel" className="border border-border-light px-4 py-3 rounded-md" /></div></div>
              <div className="grid md:grid-cols-2 gap-4"><div className="grid gap-1"><label htmlFor="projectType">Project type</label><select id="projectType" name="projectType" className="border border-border-light px-4 py-3 rounded-md"><option value="">Select a project type</option>{['Electrical Engineering','Power & Energy','Generator / ATS','BMS / Building Automation','Industrial Automation','Electronic Security','Fire & Life Safety','Automatic Door Systems','Lead & Lag Controllers','LoRa Telemetry Networks','Asset Tracking','Systems Integration','Other'].map(x => <option key={x}>{x}</option>)}</select></div><div className="grid gap-1"><label htmlFor="projectStage">Project stage</label><select id="projectStage" name="projectStage" className="border border-border-light px-4 py-3 rounded-md"><option value="">Select a project stage</option>{['Concept','Design','Tender','Construction','Existing Facility Upgrade','Maintenance','Other'].map(x => <option key={x}>{x}</option>)}</select></div></div>
              <div className="grid gap-1"><label htmlFor="projectLocation">Project location</label><input id="projectLocation" name="projectLocation" maxLength={150} autoComplete="address-level2" className="border border-border-light px-4 py-3 rounded-md" /></div>
              <div className="grid gap-1"><label htmlFor="message">Project requirement *</label><textarea id="message" name="message" required minLength={10} maxLength={5000} rows={6} placeholder="Tell us about the project, problem or requirement" className="border border-border-light px-4 py-3 rounded-md" /></div>
              <button type="submit" disabled={!canSubmit || isSubmitting} className="bg-accent-red text-white px-6 py-4 rounded-full font-bold disabled:opacity-60">{isSubmitting ? "Sending…" : !canSubmit ? "Please wait…" : "Send Project Enquiry"}</button>
              <p role="status" aria-live="polite" className="min-h-6 text-sm">{formStatus}</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-primary-bg border-t border-border-light py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-3 gap-8"><div><NextImage src="/logo-02.png" alt="Admill Systems" width={58} height={48} className="h-10 w-auto mb-4" /><p className="text-sm text-muted-text max-w-sm">Electrical, electronic and building systems engineering and integration for commercial, industrial and institutional facilities.</p></div><div><h3 className="font-bold mb-4">Solutions</h3><p className="text-sm text-muted-text leading-7">{solutions.map((solution, index) => (<React.Fragment key={solution.href}>{index > 0 && <br />}<Link href={solution.href} className="hover:text-accent-red">{solution.title}</Link></React.Fragment>))}</p></div><div><h3 className="font-bold mb-4">Contact</h3><p className="text-sm text-muted-text leading-7">Hogerty Hill, Harare, Zimbabwe<br /><a href="mailto:info@admill.co.zw">info@admill.co.zw</a><br /><a href="tel:+263715017744">+263 715 017 744</a></p></div></div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-10 pt-6 border-t border-border-light text-xs text-muted-text">© {new Date().getFullYear()} Admill Systems. All rights reserved.</div>
      </footer>
    </div>
  );
}
