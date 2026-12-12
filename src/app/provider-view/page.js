
"use client";

import { useEffect } from "react";

export default function ProviderView() {

  // Remove previously stored prototype health information
  useEffect(() => {
    try {
      sessionStorage.removeItem("touristcareSharedData");
    } catch {
      // Browser storage may be unavailable.
    }
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">

      {/* Header */}
      <header className="bg-blue-700 px-6 py-8 text-white">
        <div className="mx-auto max-w-4xl">

          <p className="text-sm font-semibold">
            🏥 TouristCare Provider Portal
          </p>

          <h1 className="mt-2 text-3xl font-bold">
            Healthcare Provider Access
          </h1>

          <p className="mt-2 text-blue-100">
            Planned healthcare information sharing platform.
          </p>

        </div>
      </header>

      {/* Main Content */}
      <section className="mx-auto max-w-4xl space-y-6 px-6 py-10">

        {/* Access Status */}
        <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-6">

          <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-800">
            Under Development
          </span>

          <h2 className="mt-4 text-2xl font-bold text-yellow-900">
            🔒 Provider Access Temporarily Disabled
          </h2>

          <p className="mt-3 leading-7 text-yellow-800">
            TouristCare is developing appropriate security
            and privacy safeguards before allowing healthcare
            providers to access patient information.
          </p>

        </div>

        {/* Information Status */}
        <div className="rounded-2xl border bg-white p-6 shadow-sm">

          <h2 className="text-xl font-bold">
            📋 Patient Information
          </h2>

          <p className="mt-3 text-gray-600">
            Patient information cannot be accessed through
            this portal at present.
          </p>

          <div className="mt-5 rounded-xl bg-gray-100 p-5 text-center text-gray-500">
            No patient information displayed.
          </div>

        </div>

        {/* Planned Security Features */}
        <div className="rounded-2xl border bg-white p-6 shadow-sm">

          <h2 className="text-xl font-bold">
            🛡️ Planned Security Features
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">

            {[
              "Healthcare provider authentication",
              "Provider identity verification",
              "Patient consent management",
              "Encrypted health information",
              "Time-limited information access",
              "Access history and audit logs"
            ].map((feature) => (
              <div
                key={feature}
                className="rounded-xl bg-blue-50 p-4 font-medium text-blue-800"
              >
                {feature}
              </div>
            ))}

          </div>

        </div>

        {/* Privacy Notice */}
        <div className="rounded-xl border border-red-200 bg-red-50 p-5">

          <h3 className="font-bold text-red-800">
            Important Privacy Notice
          </h3>

          <p className="mt-2 text-sm leading-6 text-red-700">
            Do not enter, upload or share real patient
            information through this prototype.
            Secure provider access has not yet been implemented.
          </p>

        </div>

        {/* Navigation */}
        <div className="grid gap-4 sm:grid-cols-2">

          <a
            href="/"
            className="rounded-xl bg-blue-600 py-4 text-center font-bold text-white hover:bg-blue-700"
          >
            Back to Home
          </a>

          <a
            href="/health-passport"
            className="rounded-xl border border-blue-600 py-4 text-center font-bold text-blue-600 hover:bg-blue-50"
          >
            Health Passport Status
          </a>

        </div>

      </section>

      {/* Footer */}
      <footer className="border-t bg-white px-6 py-8 text-center text-sm text-gray-500">
        © 2026 TouristCare · Healthcare assistance for travelers
      </footer>

    </main>
  );
}
