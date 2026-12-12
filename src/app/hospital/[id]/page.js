
"use client";

export default function HospitalDetails() {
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

      {/* Hospital Header */}
      <section className="bg-gradient-to-br from-blue-50 to-white px-6 py-12">

        <div className="mx-auto max-w-6xl">

          <div className="flex flex-col gap-6 md:flex-row md:items-center">

            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-blue-100 text-5xl">
              🏥
            </div>

            <div>
              <h2 className="text-3xl font-bold">
                Hospital Details
              </h2>

              <span className="mt-3 inline-block rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-700">
                Information unavailable
              </span>

              <p className="mt-3 text-gray-600">
                No approved hospital record is available for this page.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* Main Content */}
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-10 lg:grid-cols-3">

        {/* Left Side */}
        <div className="space-y-6 lg:col-span-2">

          {/* Verification Notice */}
          <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-6 shadow-sm">

            <h3 className="text-xl font-bold text-yellow-800">
              🛡️ Hospital Verification in Progress
            </h3>

            <p className="mt-3 leading-7 text-yellow-800">
              TouristCare is collecting healthcare provider
              information from official sources.
              Hospital details will be published only after
              appropriate review and approval.
            </p>

          </div>

          {/* Information Sections */}
          {[
            {
              title: "About this hospital",
              description: "No approved hospital profile is available."
            },
            {
              title: "Medical Services",
              description: "Medical services have not been confirmed."
            },
            {
              title: "Languages Supported",
              description: "Language support has not been confirmed."
            },
            {
              title: "Verification Sources",
              description: "Official sources and verification dates will be displayed when approved information is available."
            }
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border bg-white p-6 shadow-sm"
            >
              <h3 className="text-xl font-bold">
                {item.title}
              </h3>

              <p className="mt-3 leading-7 text-gray-600">
                {item.description}
              </p>
            </div>
          ))}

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
            </p>

            <a
              href="/emergency"
              className="mt-4 block rounded-xl bg-red-600 py-3 text-center font-bold text-white hover:bg-red-700"
            >
              Emergency Assistance
            </a>

          </div>

          {/* Disabled Actions */}
          <div className="space-y-3">

            <button
              type="button"
              disabled
              className="w-full cursor-not-allowed rounded-xl bg-gray-200 py-4 font-bold text-gray-500"
            >
              📞 Call Hospital — Unavailable
            </button>

            <button
              type="button"
              disabled
              className="w-full cursor-not-allowed rounded-xl bg-gray-200 py-4 font-bold text-gray-500"
            >
              📍 Get Directions — Unavailable
            </button>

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

      {/* Footer */}
      <footer className="bg-gray-950 px-6 py-8 text-center text-sm text-gray-400">

        © 2026 TouristCare — Healthcare wherever you travel.

      </footer>

    </main>
  );
}
