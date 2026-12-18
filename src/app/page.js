"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Home() {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadHospitals() {
      try {
        const { data, error } = await supabase.rpc("get_published_hospitals");
        if (error) throw error;
        if (active) setHospitals(data || []);
      } catch (err) {
        console.error(err);
        if (active) setError(true);
      } finally {
        if (active) setLoading(false);
      }
    }
    loadHospitals();
    return () => { active = false; };
  }, []);

  const count = hospitals.length;
  const featured = hospitals[0];
  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* Navigation */}
      <nav className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl text-white">
              🏥
            </div>

            <div>
              <h1 className="text-xl font-bold text-gray-900">
                TouristCare
              </h1>
              <p className="text-xs text-gray-500">
                Healthcare wherever you travel
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-8 md:flex">
            <a
              href="/find"
              className="text-sm text-gray-600 hover:text-blue-600"
            >
              Services
            </a>

            <a
              href="#how-it-works"
              className="text-sm text-gray-600 hover:text-blue-600"
            >
              How It Works
            </a>

            <a
              href="#about"
              className="text-sm text-gray-600 hover:text-blue-600"
            >
              About
            </a>

            <span
  className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium hover:bg-gray-50"
>
  Health Passport (planned)
</span>
          </div>

        </div>
      </nav>


      {/* Hero Section */}
<section className="relative overflow-hidden bg-slate-50">
  {/* Background decoration */}
  <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl" />
  <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-cyan-200/40 blur-3xl" />

  <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 md:grid-cols-2 md:py-24 lg:py-28">

    {/* LEFT SIDE */}
    <div>

      {/* Badge */}
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
        <span className="flex h-2 w-2 rounded-full bg-green-500" />
        Healthcare support for travelers
      </div>

      {/* Heading */}
      <h2 className="max-w-3xl text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-950 md:text-6xl lg:text-7xl">
        Healthcare
        <span className="block bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
          wherever you travel.
        </span>
      </h2>

      {/* Description */}
      <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 md:text-xl">
        TouristCare is a healthcare navigation prototype for travelers. Hospital listings and language information are being verified. Do not enter or share sensitive medical information.
      </p>

      {/* Main buttons */}
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">

        <a
          href="/find"
          className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-7 py-4 font-bold text-white shadow-xl shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700"
        >
          Find Healthcare
          <span className="transition group-hover:translate-x-1">
            →
          </span>
        </a>

        <span
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-7 py-4 font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50"
        >
          🪪 Health Passport (planned)
        </span>

      </div>

      {/* Trust points */}
      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-600">
        <span className="flex items-center gap-2">
          <span className="text-amber-600">•</span>
          Verification in progress
        </span>

        <span className="flex items-center gap-2">
          <span className="text-amber-600">•</span>
          Language support planned
        </span>

        <span className="flex items-center gap-2">
          <span className="text-amber-600">•</span>
          Sharing under development
        </span>
      </div>

    </div>


    {/* RIGHT SIDE */}
    <div className="relative">

      {/* Main dashboard card */}
      <div className="relative rounded-[2rem] border border-white bg-white p-5 shadow-2xl shadow-slate-300/60 sm:p-7">

        {/* Top bar */}
        <div className="mb-6 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-xl text-white shadow-lg">
              🏥
            </div>

            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                TouristCare
              </p>

              <h3 className="font-bold text-slate-900">
                Healthcare directory
              </h3>
            </div>

          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 text-lg">
            {loading ? "⏳" : error || count === 0 ? "ℹ️" : "✓"}
          </div>

        </div>


        {/* Search */}
        <a
          href="/find"
          className="group block rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:border-blue-300 hover:bg-blue-50"
        >

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
              🔍
            </div>

            <div className="flex-1">
              <p className="text-xs font-medium text-slate-400">
                Search destination
              </p>

              <p className="font-semibold text-slate-800">
                Find healthcare in your city
              </p>
            </div>

            <span className="text-xl text-blue-600 transition group-hover:translate-x-1">
              →
            </span>

          </div>

        </a>


        {/* Location */}
        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-blue-50 px-4 py-3">

          <div className="text-xl">
            📍
          </div>

          <div>
            <p className="text-xs text-blue-500">
              Current destination
            </p>

            <p className="font-semibold text-slate-800">
              Select your city
            </p>
          </div>

        </div>


        {/* Live directory status */}
        <div className={`mt-5 rounded-2xl border p-5 ${
          !loading && !error && count > 0
            ? "border-green-200 bg-green-50"
            : "border-amber-200 bg-amber-50"
        }`}>
          <h4 className="font-bold text-slate-900">Live healthcare directory</h4>
          <div aria-live="polite">
            {loading ? (
              <p className="mt-2 text-sm text-slate-600">Loading hospital listings...</p>
            ) : error ? (
              <p className="mt-2 text-sm text-slate-600">Directory information is temporarily unavailable.</p>
            ) : count === 0 ? (
              <p className="mt-2 text-sm text-slate-600">No approved hospital listings are currently available.</p>
            ) : (
              <>
                <p className="mt-2 text-3xl font-extrabold text-green-700">{count}</p>
                <p className="text-sm text-slate-600">Approved hospital {count === 1 ? "listing" : "listings"}</p>
                <a href={`/hospital/${encodeURIComponent(featured.hospital_code)}`} className="mt-3 block font-bold text-slate-900 hover:text-blue-600">
                  {featured.name}
                </a>
                <p className="text-sm text-slate-600">{featured.city}, {featured.state}</p>
                <p className="mt-2 text-xs text-slate-600">Identity reviewed. Medical services and language support are not yet confirmed.</p>
              </>
            )}
          </div>
          <a href="/find" className="mt-4 block rounded-xl bg-blue-600 py-3 text-center text-sm font-bold text-white hover:bg-blue-700">Find Healthcare</a>
        </div>

        {/* Mini features */}
        <div className="mt-5 grid grid-cols-3 gap-3">

          <div className="rounded-2xl bg-slate-50 p-3 text-center">
            <div className="text-xl">🗣️</div>
            <p className="mt-1 text-xs font-medium text-slate-600">
              Languages
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-3 text-center">
            <div className="text-xl">🪪</div>
            <p className="mt-1 text-xs font-medium text-slate-600">
              Health Passport
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-3 text-center">
            <div className="text-xl">🚑</div>
            <p className="mt-1 text-xs font-medium text-slate-600">
              Emergency
            </p>
          </div>

        </div>

      </div>


      {/* Floating emergency card */}
      <a
  href="/emergency"
  className="absolute bottom-[-25px] left-[-25px] rounded-2xl bg-white px-5 py-4 shadow-xl border hover:shadow-2xl hover:scale-105 transition"
>

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-xl">
            🚨
          </div>

          <div>
            <p className="text-xs font-medium text-slate-400">
              Need urgent help?
            </p>

            <p className="font-bold text-slate-900">
              Emergency assistance
            </p>
          </div>

        </div>


      </a>


      {/* Floating secure card */}
      <div className="absolute -right-4 -top-5 hidden rounded-2xl border border-white bg-white p-4 shadow-xl md:block">

        <div className="flex items-center gap-3">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-lg">
            🪪
          </div>

          <div>
            <p className="text-xs text-slate-400">
              Health Passport
            </p>

            <p className="text-sm font-bold text-slate-900">
              Sharing under development
            </p>
          </div>

        </div>

      </div>

    </div>

  </div>


  {/* Stats strip */}
  <div className="relative mx-auto max-w-7xl px-6 pb-10">

    <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg sm:grid-cols-2 md:grid-cols-4">

      <div className="border-b border-slate-100 p-5 text-center md:border-b-0 md:border-r">
        <p className="text-2xl font-extrabold text-slate-900">112</p>
        <p className="mt-1 text-sm text-slate-500">
          Emergency helpline (India)
        </p>
      </div>

      <div className="border-b border-slate-100 p-5 text-center md:border-b-0 md:border-r">
        <p className="text-2xl font-extrabold text-slate-900">{loading ? "…" : error ? "Unavailable" : count}</p>
        <p className="mt-1 text-sm text-slate-500">
          Approved hospital listings
        </p>
      </div>

      <div className="border-b border-slate-100 p-5 text-center md:border-b-0 md:border-r">
        <p className="text-2xl font-extrabold text-slate-900">Prototype</p>
        <p className="mt-1 text-sm text-slate-500">
          Health Passport
        </p>
      </div>

      <div className="p-5 text-center">
        <p className="text-2xl font-extrabold text-slate-900">India</p>
        <p className="mt-1 text-sm text-slate-500">
          Initial pilot region
        </p>
      </div>

    </div>

  </div>

</section>
      {/* Services */}
      <section id="services" className="py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-2xl text-center">

            <p className="font-semibold text-blue-600">
              OUR SERVICES
            </p>

            <h2 className="mt-3 text-4xl font-bold">
              Medical assistance made simple
            </h2>

            <p className="mt-4 text-gray-600">
              Explore our healthcare directory. Additional provider information is being reviewed.
            </p>

          </div>


          <div className="mt-12 grid gap-6 md:grid-cols-3">

            <ServiceCard
              icon="🏥"
              title="Find Healthcare"
              description="Search approved hospital identity listings by city or hospital name."
            />

            <ServiceCard
              icon="🗣️"
              title="Language Assistance"
              description="Language support information will be checked separately."
            />

            <ServiceCard
              icon="💰"
              title="Cost Information"
              description="Cost information will be published when confirmed."
            />

            <ServiceCard
              icon="🚨"
              title="Emergency Assistance"
              description="Access emergency helpline information for India."
            />

            <ServiceCard
              icon="👨‍⚕️"
              title="Provider Verification"
              description="Provider records will be reviewed before publication."
            />

            <ServiceCard
              icon="🌍"
              title="Tourist Support"
              description="Healthcare navigation features designed for travelers."
            />

          </div>

        </div>

      </section>


      {/* How It Works */}
      <section id="how-it-works" className="bg-gray-50 py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="text-center">

            <p className="font-semibold text-blue-600">
              HOW IT WORKS
            </p>

            <h2 className="mt-3 text-4xl font-bold">
              Healthcare navigation in 3 steps
            </h2>

          </div>


          <div className="mt-12 grid gap-8 md:grid-cols-3">

            <Step
              number="01"
              title="Tell us what you need"
              description="Select your healthcare requirement and location."
            />

            <Step
              number="02"
              title="Review approved listings"
              description="View reviewed hospital identity information and clearly labelled unconfirmed details."
            />

            <Step
              number="03"
              title="Get assistance"
              description="Contact providers directly once approved contact information is available."
            />

          </div>

        </div>

      </section>


      {/* Emergency CTA */}
      <section className="px-6 py-20">

        <div className="mx-auto max-w-6xl rounded-3xl bg-red-600 px-8 py-14 text-center text-white shadow-xl">

          <div className="text-4xl">
            🚨
          </div>

          <h2 className="mt-4 text-4xl font-bold">
            Need urgent medical assistance?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-red-100">
            Access emergency helpline information. In an emergency, contact local emergency services immediately.
          </p>

          <a href="/emergency" className="mt-8 inline-block rounded-xl bg-white px-8 py-4 font-bold text-red-600 hover:bg-red-50">
            Get Emergency Assistance
          </a>

        </div>

      </section>


{/* Why TouristCare */}
<section className="mx-auto max-w-6xl px-6 py-16">

  <div className="text-center">
    <p className="font-semibold text-blue-600">
      WHY TOURISTCARE?
    </p>

    <h2 className="mt-2 text-3xl font-bold text-gray-900">
      Healthcare support designed for travellers
    </h2>

    <p className="mx-auto mt-3 max-w-2xl text-gray-600">
      TouristCare is developing tools to help travellers navigate healthcare in unfamiliar places.
    </p>
  </div>

  <div className="mt-10 grid gap-6 md:grid-cols-3">

    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="text-3xl">🏥</div>
      <h3 className="mt-4 text-xl font-bold">
        Find Healthcare
      </h3>
      <p className="mt-2 text-gray-600">
        Search reviewed hospital listings while additional provider information is being verified.
      </p>
    </div>

    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="text-3xl">🪪</div>
      <h3 className="mt-4 text-xl font-bold">
        Health Passport
      </h3>
      <p className="mt-2 text-gray-600">
        Prototype under development. Do not enter or share sensitive medical information.
      </p>
    </div>

    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="text-3xl">🚨</div>
      <h3 className="mt-4 text-xl font-bold">
        Emergency Mode
      </h3>
      <p className="mt-2 text-gray-600">
        Access emergency helpline information and safety guidance.
      </p>
    </div>

  </div>

</section>
      {/* Footer */}
      <footer id="about" className="border-t bg-gray-950 text-gray-300">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-10 md:flex-row">

          <div>

            <h3 className="text-xl font-bold text-white">
              🏥 TouristCare
            </h3>

            <p className="mt-2 max-w-md text-sm text-gray-400">
              A healthcare navigation prototype for travelers. Provider verification is in progress.
            </p>

          </div>

          <div className="text-sm text-gray-400">
            © 2026 TouristCare. All rights reserved.
          </div>

        </div>

      </footer>

    </main>
  );
}


function ServiceCard({ icon, title, description }) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-2xl">
        {icon}
      </div>

      <h3 className="mt-5 text-xl font-bold">
        {title}
      </h3>

      <p className="mt-2 leading-7 text-gray-600">
        {description}
      </p>

    </div>
  );
}


function Step({ number, title, description }) {
  return (
    <div className="text-center">

      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
        {number}
      </div>

      <h3 className="mt-5 text-xl font-bold">
        {title}
      </h3>

      <p className="mx-auto mt-2 max-w-sm leading-7 text-gray-600">
        {description}
      </p>

    </div>
  );
}