"use client";

import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";

export default function FindHealthcare() {
  const [city, setCity] = useState("");
  const [type, setType] = useState("Any");
  const [language, setLanguage] = useState("Any");
  const [support, setSupport] = useState("Any");
  const [emergency, setEmergency] = useState(false);
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Read search parameters
  useEffect(() => {
    const params = new URLSearchParams(
      window.location.search
    );

    if (params.get("emergency") === "true") {
      setEmergency(true);
    }

    if (params.get("city")) {
      setCity(params.get("city"));
    }
  }, []);

  // Fetch approved hospitals from Supabase
  useEffect(() => {
    async function fetchHospitals() {
      setLoading(true);
      setError("");

      try {
        const { data, error } = await supabase.rpc(
          "get_published_hospitals"
        );

        if (error) throw error;

        const records = (data || []).map((hospital) => ({
          id: hospital.hospital_code,
          name: hospital.name,
          city: hospital.city,
          state: hospital.state,
          country: hospital.country,
          distance: "Distance not calculated",
          verification: "Identity reviewed",
          source: "Official sources reviewed by TouristCare",
          lastVerified: hospital.last_verified_at,
          specialty: "Not confirmed",
          cost: "Not confirmed",
          languages: [],
          languageSupport: [],
          services: [],
          emergency: null,
        }));

        setHospitals(records);
      } catch (err) {
        setHospitals([]);
        setError("Unable to load hospital information. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchHospitals();
  }, []);

  // Filter hospital results
  const filteredHospitals = hospitals.filter((hospital) => {
    const search = city.trim().toLowerCase();

    const cityMatch =
  search !== "" &&
  (
    hospital.city.toLowerCase().includes(search) ||
    hospital.name.toLowerCase().includes(search) ||
    hospital.state.toLowerCase().includes(search) ||
    (
      hospital.id === "indore-myh-001" &&
      ["my hospital", "myh"].includes(search)
    )
  );

    const emergencyMatch =
      !(emergency || type === "Emergency") ||
      hospital.emergency === true;

    const languageMatch =
      language === "Any" ||
      hospital.languages.includes(language);

    const supportMatch =
      support === "Any" ||
      hospital.languageSupport.includes(support);

    const typeMatch =
      type === "Any" ||
      (type === "Emergency"
        ? hospital.emergency === true
        : hospital.services.includes(type));

    return (
      cityMatch &&
      emergencyMatch &&
      languageMatch &&
      supportMatch &&
      typeMatch
    );
  });

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">

      {/* Navbar */}
      <nav className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl text-white">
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
            href="/"
            className="text-sm font-medium text-gray-600 hover:text-blue-600"
          >
            ← Back to Home
          </a>

        </div>
      </nav>

      {/* Header */}
      <section className="bg-gradient-to-r from-blue-50 to-cyan-50">
        <div className="mx-auto max-w-7xl px-6 py-12">

          <div className="max-w-3xl">
            <div className="mb-4 inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
              🌍 Healthcare assistance for travelers
            </div>

            <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
              Find healthcare you can understand
            </h2>

            <p className="mt-4 text-lg leading-8 text-gray-600">
              Find healthcare providers based on your location,
              healthcare need and confirmed language support.
            </p>
          </div>

        </div>
      </section>

      {/* Search Section */}
      <section className="mx-auto max-w-7xl px-6 py-10">

        <div className="rounded-3xl border bg-white p-6 shadow-sm">

          <div className="mb-6">
            <h3 className="text-2xl font-bold">
              Tell us what you need
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              We will use these preferences to find suitable
              healthcare options.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">

            {/* City */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                📍 City or hospital
              </label>

              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Example: Indore or MY Hospital"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* Healthcare Type */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                🩺 What do you need?
              </label>

              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="Any">
                  Any healthcare type
                </option>
                <option>Doctor</option>
                <option>Emergency</option>
                <option>Pharmacy</option>
                <option>Diagnostic Test</option>
                <option>Specialist</option>
              </select>
            </div>

            {/* Language */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                🗣️ Your language
              </label>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="Any">Any language</option>
                <option>English</option>
                <option>Hindi</option>
                <option>Japanese</option>
                <option>Korean</option>
                <option>French</option>
                <option>German</option>
                <option>Spanish</option>
                <option>Chinese</option>
              </select>
            </div>

            {/* Communication Support */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                🌐 Communication support
              </label>

              <select
                value={support}
                onChange={(e) => setSupport(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              >
                <option>Any</option>
                <option>Doctor speaks language</option>
                <option>Hospital translator</option>
                <option disabled>
                  TouristCare translation — Coming soon
                </option>
              </select>
            </div>

          </div>

          {/* Emergency */}
          <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-red-50 p-5 md:flex-row md:items-center md:justify-between">

            <div>
              <h4 className="font-bold text-red-700">
                🚑 Do you need emergency care?
              </h4>

              <p className="mt-1 text-sm text-red-600">
                Show providers with confirmed emergency services.
                In an emergency in India, call 112.
              </p>

              <a
                href="tel:112"
                className="mt-2 inline-block font-semibold text-red-700 underline"
              >
                Call 112
              </a>
            </div>

            <button
              onClick={() => setEmergency(!emergency)}
              className={`rounded-xl px-5 py-3 font-semibold ${
                emergency
                  ? "bg-red-600 text-white"
                  : "border border-red-200 bg-white text-red-600"
              }`}
            >
              {emergency
                ? "Emergency: ON"
                : "Emergency: OFF"}
            </button>

          </div>

          {/* Search summary */}
          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

            <div className="text-sm text-gray-600">
              Searching for{" "}
              <span className="font-semibold text-gray-900">
                {type === "Any" ? "Any healthcare type" : type}
              </span>{" "}
              with{" "}
              <span className="font-semibold text-gray-900">
                {language === "Any"
                  ? "No language restriction"
                  : language + " support"}
              </span>
            </div>

            <div className="flex flex-wrap gap-3">

              <button
                onClick={() => {
                  setCity("");
                  setType("Any");
                  setLanguage("Any");
                  setSupport("Any");
                  setEmergency(false);
                }}
                className="rounded-xl border border-gray-300 px-5 py-3 font-semibold text-gray-600 hover:bg-gray-50"
              >
                Reset Filters
              </button>

              <button
                onClick={() =>
                  document
                    .getElementById("healthcare-results")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white shadow-lg shadow-blue-100 hover:bg-blue-700"
              >
                🔎 Find Healthcare
              </button>

            </div>
          </div>

        </div>
      </section>

      {/* Results */}
      <section
        id="healthcare-results"
        className="mx-auto max-w-7xl scroll-mt-6 px-6 pb-16"
      >

        <div className="mb-6 flex items-end justify-between">

          <div>
            <h3 className="text-2xl font-bold">
              Healthcare options
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              {loading
                ? "Loading hospital information..."
                : error
                ? "Hospital information unavailable"
                : `${filteredHospitals.length} option${
                    filteredHospitals.length !== 1 ? "s" : ""
                  } found`}
            </p>
          </div>

        </div>

        {loading ? (

          <div className="rounded-3xl border bg-white p-10 text-center">
            <div className="text-4xl">⏳</div>

            <h3 className="mt-4 text-xl font-bold">
              Loading hospital information...
            </h3>

            <p className="mt-2 text-gray-500">
              Retrieving approved hospital listings.
            </p>
          </div>

        ) : error ? (

          <div className="rounded-3xl border border-red-200 bg-red-50 p-10 text-center">

            <h3 className="text-xl font-bold text-red-700">
              Unable to load hospitals
            </h3>

            <p className="mt-2 text-red-600">
              {error}
            </p>

            <button
              onClick={() => window.location.reload()}
              className="mt-5 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white"
            >
              Try Again
            </button>

            <a
              href="/emergency"
              className="ml-3 mt-5 inline-block rounded-xl bg-red-600 px-6 py-3 font-semibold text-white"
            >
              Emergency Assistance
            </a>

          </div>

        ) : filteredHospitals.length === 0 ? (

          <div className="rounded-3xl border bg-white p-10 text-center">

            <div className="text-5xl">🔍</div>

            <h3 className="mt-4 text-xl font-bold">
              {city.trim() === ""
  ? "Search for healthcare near you"
  : "No matching verified listings"}
            </h3>

            <p className="mx-auto mt-2 max-w-lg text-gray-500">
              {city.trim() === ""
  ? "Enter a city or hospital name to find reviewed healthcare providers."
  : "No approved hospital listings match your selected preferences."}
            </p>

            <p className="mx-auto mt-2 max-w-lg text-sm text-gray-500">
              Try removing language or healthcare service filters
              to see hospitals with reviewed identity information.
            </p>

            <a
              href="/emergency"
              className="mt-5 inline-block rounded-xl bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700"
            >
              Emergency Assistance
            </a>

          </div>

        ) : (

          <div className="grid gap-6 lg:grid-cols-3">

            {filteredHospitals.map((hospital) => (

              <div
                key={hospital.id}
                className="rounded-3xl border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >

                {/* Hospital heading */}
                <div className="flex items-start justify-between gap-3">

                  <div>
                    <h4 className="text-xl font-bold">
                      {hospital.name}
                    </h4>

                    <p className="mt-1 text-sm text-gray-500">
                      📍 {hospital.city}, {hospital.state}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {hospital.country}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {hospital.distance}
                    </p>
                  </div>

                  <span className="shrink-0 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    {hospital.verification}
                  </span>

                </div>

                {/* Verification */}
                <div className="mt-5 rounded-2xl bg-gray-50 p-4">

                  <p className="text-sm font-bold">
                    🔎 Verification information
                  </p>

                  <p className="mt-1 text-sm text-gray-600">
                    Source: {hospital.source}
                  </p>

                  {hospital.lastVerified && (
                    <p className="mt-2 text-xs text-gray-500">
                      Last reviewed:{" "}
                      {new Date(
                        hospital.lastVerified
                      ).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  )}

                  <p className="mt-2 text-xs text-gray-500">
                    Hospital identity has been reviewed against
                    official sources. Medical services, language
                    support, emergency availability and treatment
                    costs are not yet confirmed.
                  </p>

                </div>

                {/* Details */}
                <div className="mt-5 space-y-3 text-sm">

                  <div className="flex justify-between gap-3">
                    <span className="text-gray-500">
                      Healthcare services
                    </span>

                    <span className="text-right font-medium">
                      {hospital.specialty}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-gray-500">
                      Consultation cost
                    </span>

                    <span className="font-semibold">
                      {hospital.cost}
                    </span>
                  </div>

                </div>

                {/* Language */}
                <div className="mt-5">

                  <p className="text-sm font-semibold">
                    🗣️ Language
                  </p>

                  <div className="mt-2 flex flex-wrap gap-2">

                    {hospital.languages.length > 0 ? (
                      hospital.languages.map((lang) => (
                        <span
                          key={lang}
                          className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"
                        >
                          {lang}
                        </span>
                      ))
                    ) : (
                      <p className="text-sm text-gray-500">
                        Not confirmed
                      </p>
                    )}

                  </div>
                </div>

                {/* Communication */}
                <div className="mt-5">

                  <p className="text-sm font-semibold">
                    🌐 Communication support
                  </p>

                  <div className="mt-2 space-y-1">

                    {hospital.languageSupport.length > 0 ? (
                      hospital.languageSupport.map((item) => (
                        <p
                          key={item}
                          className="text-sm text-gray-600"
                        >
                          ✓ {item}
                        </p>
                      ))
                    ) : (
                      <p className="text-sm text-gray-500">
                        Not confirmed
                      </p>
                    )}

                  </div>
                </div>

                {/* Emergency status */}
                <div className="mt-5 rounded-xl bg-gray-50 px-4 py-3">

                  <p className="text-sm font-semibold">
                    🚑 Emergency availability
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    {hospital.emergency === true
                      ? "Confirmed"
                      : hospital.emergency === false
                      ? "Not available"
                      : "Not confirmed"}
                  </p>

                </div>

                {/* Buttons */}
                <div className="mt-6 flex gap-3">

                  <a
  href={`/hospital/${hospital.id}`}
  className="flex-1 rounded-xl bg-blue-600 py-3 text-center font-semibold text-white hover:bg-blue-700"
>
  View Details
</a>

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
                    className="rounded-xl border border-gray-300 px-4 py-3 font-semibold hover:bg-gray-50"
                  >
                    📍 Map search
                  </a>

                </div>

                <p className="mt-3 text-xs text-gray-500">
                  Map location is not independently verified.
                </p>

              </div>

            ))}

          </div>

        )}

      </section>

      {/* Trust explanation */}
      <section className="border-t bg-white">

        <div className="mx-auto max-w-7xl px-6 py-12">

          <div className="mx-auto max-w-3xl text-center">

            <div className="text-4xl">🛡️</div>

            <h3 className="mt-3 text-2xl font-bold">
              Verification and language are different
            </h3>

            <p className="mt-3 leading-7 text-gray-600">
              TouristCare will never assume that a verified hospital
              automatically has doctors who speak your language.
              Provider identity and language support are checked
              separately.
            </p>

          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-50">

        <div className="mx-auto max-w-7xl px-6 py-8 text-center text-sm text-gray-500">

          <p>© 2026 TouristCare</p>

          <p className="mt-1">
            Healthcare assistance for travelers
          </p>

        </div>

      </footer>

    </main>
  );
}