"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { supabase } from "../../../lib/supabase";

export default function HospitalDetails() {
  const params = useParams();
  const id = params.id;

  const [hospital, setHospital] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchHospital() {
      setLoading(true);
      setError("");
      setHospital(null);

      try {
        const { data, error } = await supabase.rpc(
          "get_published_hospitals"
        );

        if (error) throw error;

        const selectedHospital = (data || []).find(
          (item) => item.hospital_code === id
        );

        if (active) {
          setHospital(selectedHospital || null);
        }
      } catch (err) {
        if (active) {
          setError("Unable to load hospital information.");
        }
        console.error(err);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    if (id) fetchHospital();

    return () => {
      active = false;
    };
  }, [id]);

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">

      {/* Navbar */}
      <nav className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

          <a href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl">
              🏥
            </div>

            <div>
              <h1 className="text-xl font-bold">
                TouristCare
              </h1>

              <p className="text-xs text-gray-500">
                Healthcare wherever you travel
              </p>
            </div>
          </a>

          <a
            href="/find"
            className="font-medium text-gray-600 hover:text-blue-600"
          >
            ← Back to Hospitals
          </a>

        </div>
      </nav>

      {/* Loading */}
      {loading ? (
        <section className="mx-auto max-w-6xl px-6 py-20 text-center">
          <div className="text-5xl">⏳</div>

          <h2 className="mt-5 text-2xl font-bold">
            Loading hospital information...
          </h2>

          <p className="mt-3 text-gray-500">
            Retrieving approved information from TouristCare.
          </p>
        </section>

      ) : error || !hospital ? (

        <section className="mx-auto max-w-6xl px-6 py-20 text-center">

          <div className="text-5xl">🔍</div>

          <h2 className="mt-5 text-2xl font-bold">
            Hospital information unavailable
          </h2>

          <p className="mt-3 text-gray-600">
            {error ||
              "No approved hospital record is available for this page."}
          </p>

          {error && (
            <button
              onClick={() => window.location.reload()}
              className="mt-6 rounded-xl bg-gray-200 px-6 py-3 font-semibold"
            >
              Try Again
            </button>
          )}

          <a
            href="/find"
            className="mx-2 mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white"
          >
            Back to Hospitals
          </a>

          <a
            href="/emergency"
            className="mx-2 mt-6 inline-block rounded-xl bg-red-600 px-6 py-3 font-semibold text-white"
          >
            Emergency Assistance
          </a>

        </section>

      ) : (

        <>

          {/* Hospital Header */}
          <section className="bg-gradient-to-br from-blue-50 to-white px-6 py-12">

            <div className="mx-auto max-w-6xl">

              <div className="flex flex-col gap-6 md:flex-row md:items-center">

                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-5xl">
                  🏥
                </div>

                <div>
                  <h2 className="text-3xl font-bold">
                    {hospital.name}
                  </h2>

                  <span className="mt-3 inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                    ✓ Identity reviewed
                  </span>

                  <p className="mt-3 text-gray-600">
                    📍 {hospital.city}, {hospital.state},
                    {" "}{hospital.country}
                  </p>

                  {hospital.last_verified_at && (
                    <p className="mt-2 text-sm text-gray-500">
                      Last reviewed:{" "}
                      {new Date(
                        hospital.last_verified_at
                      ).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  )}
                </div>

              </div>

            </div>

          </section>

          {/* Main Content */}
          <section className="mx-auto grid max-w-6xl gap-6 px-6 py-10 lg:grid-cols-3">

            {/* Left Side */}
            <div className="space-y-6 lg:col-span-2">

              {/* Verification Notice */}
              <div className="rounded-2xl border border-green-200 bg-green-50 p-6 shadow-sm">

                <h3 className="text-xl font-bold text-green-800">
                  🛡️ Hospital Identity Reviewed
                </h3>

                <p className="mt-3 leading-7 text-green-800">
                  This hospital's basic identity information
                  has been reviewed against official sources
                  and approved for publication by TouristCare.
                </p>

                <p className="mt-3 text-sm text-green-800">
                  This does not confirm medical quality,
                  emergency availability, language support,
                  treatment costs or current operating status.
                </p>

              </div>

              {/* About Hospital */}
              <div className="rounded-2xl border bg-white p-6 shadow-sm">

                <h3 className="text-xl font-bold">
                  🏥 About this hospital
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  {hospital.name} is listed in {hospital.city},
                  {" "}{hospital.state}, {hospital.country}.
                </p>

                <div className="mt-5 space-y-3 text-sm">

                  <div className="flex justify-between gap-4">
                    <span className="text-gray-500">
                      Hospital name
                    </span>
                    <span className="text-right font-semibold">
                      {hospital.name}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">
                      City
                    </span>
                    <span className="font-semibold">
                      {hospital.city}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">
                      State
                    </span>
                    <span className="font-semibold">
                      {hospital.state}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">
                      Country
                    </span>
                    <span className="font-semibold">
                      {hospital.country}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">
                      Full address
                    </span>
                    <span className="font-semibold">
                      Not confirmed
                    </span>
                  </div>

                </div>

              </div>

              {/* Medical Services */}
              <div className="rounded-2xl border bg-white p-6 shadow-sm">

                <h3 className="text-xl font-bold">
                  🩺 Medical Services
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  Medical services and available specialists
                  have not yet been confirmed by TouristCare.
                </p>

              </div>

              {/* Language */}
              <div className="rounded-2xl border bg-white p-6 shadow-sm">

                <h3 className="text-xl font-bold">
                  🗣️ Languages Supported
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  Doctor languages, translators and
                  communication support are not yet confirmed.
                </p>

              </div>

              {/* Verification Sources */}
              <div className="rounded-2xl border bg-white p-6 shadow-sm">

                <h3 className="text-xl font-bold">
                  🔎 Verification Information
                </h3>

                <p className="mt-3 leading-7 text-gray-600">
                  Basic hospital identity information has been
                  reviewed against official sources.
                </p>

                <p className="mt-3 text-sm text-gray-500">
                  Individual source links will be displayed
                  after the public source information feature
                  is implemented.
                </p>

                {hospital.last_verified_at && (
                  <p className="mt-3 text-sm font-semibold text-green-700">
                    Last reviewed:{" "}
                    {new Date(
                      hospital.last_verified_at
                    ).toLocaleDateString("en-IN")}
                  </p>
                )}

              </div>

            </div>

            {/* Right Side */}
            <div className="space-y-6">

              {/* Cost */}
              <div className="rounded-2xl border bg-white p-6 shadow-sm">

                <p className="text-sm text-gray-500">
                  Consultation Cost
                </p>

                <p className="mt-2 text-xl font-bold text-gray-700">
                  Not confirmed
                </p>

              </div>

              {/* Opening Hours */}
              <div className="rounded-2xl border bg-white p-6 shadow-sm">

                <h3 className="font-bold">
                  🕐 Opening Hours
                </h3>

                <p className="mt-3 text-gray-600">
                  Not confirmed
                </p>

              </div>

              {/* Emergency */}
              <div className="rounded-2xl border border-red-200 bg-red-50 p-6">

                <h3 className="font-bold text-red-700">
                  🚨 Emergency Care
                </h3>

                <p className="mt-2 text-sm text-red-600">
                  Emergency care availability is not confirmed.
                  Do not rely on this listing for urgent medical help.
                  In an emergency in India, call 112.
                </p>

                <a
                  href="tel:112"
                  className="mt-4 block rounded-xl bg-red-600 py-3 text-center font-bold text-white hover:bg-red-700"
                >
                  📞 Call 112
                </a>

                <a
                  href="/emergency"
                  className="mt-3 block rounded-xl border border-red-200 bg-white py-3 text-center font-semibold text-red-700"
                >
                  Emergency Assistance
                </a>

              </div>

              {/* Actions */}
              <div className="space-y-3">

                <button
                  type="button"
                  disabled
                  className="w-full cursor-not-allowed rounded-xl bg-gray-200 py-4 font-bold text-gray-500"
                >
                  📞 Call Hospital — Unavailable
                </button>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    hospital.name +
                    ", " +
                    hospital.city +
                    ", " +
                    hospital.country
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-blue-200 bg-blue-50 py-4 text-center font-bold text-blue-700 hover:bg-blue-100"
                >
                  📍 Search on Google Maps
                </a>

                <p className="text-center text-xs text-gray-500">
                  Exact map location is not independently verified.
                </p>

                <button
                  type="button"
                  disabled
                  className="w-full cursor-not-allowed rounded-xl bg-gray-200 py-4 font-bold text-gray-500"
                >
                  🪪 Health Passport — Under Development
                </button>

                <a
                  href="/find"
                  className="block rounded-xl bg-blue-600 py-4 text-center font-bold text-white hover:bg-blue-700"
                >
                  Back to Healthcare Search
                </a>

              </div>

            </div>

          </section>

        </>

      )}

      {/* Footer */}
      <footer className="bg-gray-950 px-6 py-8 text-center text-sm text-gray-400">

        © 2026 TouristCare — Healthcare wherever you travel.

      </footer>

    </main>
  );
}