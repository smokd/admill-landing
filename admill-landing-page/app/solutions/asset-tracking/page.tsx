import type { Metadata } from "next";
import Link from "next/link";
import Media from "@/components/media-frame";

export const metadata: Metadata = {
  title: "Asset Tracking & RFID Systems in Zimbabwe",
  description: "UHF RFID, LoRa IoT and handheld asset-tracking systems for warehouses, government departments, tobacco and agricultural operations in Zimbabwe.",
  alternates: { canonical: "/solutions/asset-tracking" },
};

const services = ["UHF RFID antenna and reader systems", "Warehouse and store inventory visibility", "Handheld UHF stocktaking and audits", "LoRa IoT asset and sensor tracking", "Government asset registers and custody", "Yard, depot and field asset tracking"];

const environments = ["Warehouses & distribution", "Government departments", "Tobacco & agriculture", "Retail & stores", "Manufacturing & plant", "Healthcare & institutions"];

export default function AssetTrackingPage() {
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <section className="relative overflow-hidden bg-neutral-950 px-6 py-24 text-white"><div className="absolute inset-0"><Media ratio={null} tone="dark" label="Asset Tracking" hint="asset-tracking.jpg" className="h-full w-full" /></div><div className="absolute inset-0 bg-neutral-950/80" /><div className="relative mx-auto max-w-6xl"><p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-400">Asset Tracking</p><h1 className="mt-5 max-w-4xl text-4xl font-bold md:text-6xl">Track every asset, from the warehouse floor to the field.</h1><p className="mt-7 max-w-3xl text-lg leading-8 text-neutral-300">Admill designs asset-tracking systems built around UHF RFID antennas, fixed and handheld readers, and LoRa IoT sensors — giving warehouses, government departments and agricultural operations dependable visibility of inventory, equipment and stock across stores, yards and remote sites.</p><Link href="/#contact" className="mt-9 inline-block rounded-md bg-red-600 px-6 py-3 font-semibold">Discuss an Asset Tracking Project</Link></div></section>
      <section className="px-6 py-20"><div className="mx-auto max-w-6xl"><h2 className="text-3xl font-bold">Asset tracking capabilities</h2><div className="mt-8 grid gap-4 md:grid-cols-3">{services.map((x) => <div key={x} className="border-l-2 border-red-600 bg-neutral-50 p-6"><h3 className="font-semibold">{x}</h3><p className="mt-2 text-sm leading-6 text-neutral-600">System design, device selection, installation, configuration and commissioning.</p></div>)}</div></div></section>
      <section className="bg-neutral-50 px-6 py-20"><div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2"><div><h2 className="text-3xl font-bold">Visibility from goods-in to dispatch.</h2><p className="mt-5 leading-7 text-neutral-600">Whether it is cartons moving through a warehouse, graded tobacco bales, departmental assets or equipment spread across a site, tracking works when the technology matches the operation. We design fixed UHF RFID portals and antenna coverage for controlled read zones, handheld readers for stocktakes and audits, and LoRa IoT sensors for assets that are remote or mobile.</p><p className="mt-5 leading-7 text-neutral-600">Where road vehicles need to be included, GPS vehicle tracking is available as a supporting capability within the wider deployment — not a separate bolt-on.</p></div><div className="rounded-xl bg-white p-7 shadow-sm"><p className="text-sm font-semibold uppercase tracking-wider text-red-600">Typical environments</p><ul className="mt-4 grid gap-2 font-medium leading-8">{environments.map((x) => <li key={x} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-red-600" />{x}</li>)}</ul></div></div></section>
      <section className="px-6 py-20"><div className="mx-auto max-w-6xl rounded-2xl bg-neutral-950 p-8 text-white md:p-12"><h2 className="text-3xl font-bold">Need visibility across stores, sites and assets?</h2><p className="mt-4 max-w-2xl text-neutral-300">Tell us what you need to track, where it moves and how you currently account for it, and we can scope the RFID, IoT and reader architecture around your operation.</p><Link href="/#contact" className="mt-7 inline-block rounded-md bg-red-600 px-6 py-3 font-semibold">Request Engineering Consultation</Link></div></section>
    </main>
  );
}
