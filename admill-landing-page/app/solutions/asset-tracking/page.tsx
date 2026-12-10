import type { Metadata } from "next";
import Link from "next/link";
import Media from "@/components/media-frame";

export const metadata: Metadata = {
  title: "Asset Tracking & GPS Fleet Monitoring in Zimbabwe",
  description: "GPS vehicle and equipment tracking, geofencing, fuel and driver monitoring, telematics dashboards and alarm integration for fleets and remote assets in Zimbabwe.",
  alternates: { canonical: "/solutions/asset-tracking" },
};

const services = ["GPS vehicle and fleet tracking", "Equipment and plant tracking", "Geofencing and zone alerts", "Fuel and driver behaviour monitoring", "Telematics dashboards and reporting", "Security and alarm integration"];

export default function AssetTrackingPage() {
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <section className="relative overflow-hidden bg-neutral-950 px-6 py-24 text-white"><div className="absolute inset-0"><Media ratio={null} tone="dark" label="Asset Tracking" hint="asset-tracking.jpg" className="h-full w-full" /></div><div className="absolute inset-0 bg-neutral-950/80" /><div className="relative mx-auto max-w-6xl"><p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-400">Asset Tracking</p><h1 className="mt-5 max-w-4xl text-4xl font-bold md:text-6xl">Know where your assets are, and what they are doing.</h1><p className="mt-7 max-w-3xl text-lg leading-8 text-neutral-300">Admill deploys GPS and telematics tracking for vehicles, plant and high-value equipment — giving operators live location, movement history, geofence alerts and operational reporting across the fleet.</p><Link href="/#contact" className="mt-9 inline-block rounded-md bg-red-600 px-6 py-3 font-semibold">Discuss a Tracking Requirement</Link></div></section>
      <section className="px-6 py-20"><div className="mx-auto max-w-6xl"><h2 className="text-3xl font-bold">Tracking capabilities</h2><div className="mt-8 grid gap-4 md:grid-cols-3">{services.map((x) => <div key={x} className="border-l-2 border-red-600 bg-neutral-50 p-6"><h3 className="font-semibold">{x}</h3><p className="mt-2 text-sm leading-6 text-neutral-600">Device selection, installation, platform configuration and commissioning.</p></div>)}</div></div></section>
      <section className="bg-neutral-50 px-6 py-20"><div className="mx-auto max-w-6xl"><h2 className="text-3xl font-bold">Visibility grounded in the fleet.</h2><p className="mt-5 max-w-3xl text-lg leading-8 text-neutral-600">Tracking is most useful when it answers operational questions: which vehicles are where, how assets are being used, when equipment leaves an approved area and where costs are rising. We configure the platform around your reporting needs, then integrate alerts into the wider security and monitoring environment where required.</p></div></section>
      <section className="px-6 py-20"><div className="mx-auto max-w-6xl rounded-2xl bg-neutral-950 p-8 text-white md:p-12"><h2 className="text-3xl font-bold">Need visibility across your fleet and equipment?</h2><p className="mt-4 max-w-2xl text-neutral-300">Tell us about the assets to be tracked, the reporting objectives and any existing security or monitoring systems and we can scope the deployment.</p><Link href="/#contact" className="mt-7 inline-block rounded-md bg-red-600 px-6 py-3 font-semibold">Request Engineering Consultation</Link></div></section>
    </main>
  );
}
