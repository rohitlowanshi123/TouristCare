"use client";

export default function HospitalDetails() {
  return (
    <main className="min-h-screen bg-gray-50">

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

              <div className="flex flex-wrap items-center gap-3">

                <h2 className="text-3xl font-bold">
                  CityCare Multispeciality Hospital
                </h2>

                <span className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-semibold text-yellow-700">
  ⏳ Verification Pending
</span>
              </div>

              <p className="mt-2 text-gray-600">
                General & Emergency Healthcare
              </p>

              <p className="mt-2 text-gray-500">
                📍 Delhi, India
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* Main Content */}
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-10 lg:grid-cols-3">

        {/* Left */}
        <div className="space-y-6 lg:col-span-2">

          {/* About */}
          <div className="rounded-2xl border bg-white p-6 shadow-sm">

            <h3 className="text-xl font-bold">
              About this hospital
            </h3>

            <p className="mt-3 leading-7 text-gray-600">
              CityCare Multispeciality Hospital provides healthcare
              services for both local residents and travelers.
              International and domestic tourists can receive
              assistance from verified healthcare professionals.
            </p>

          </div>


          {/* Services */}
          <div className="rounded-2xl border bg-white p-6 shadow-sm">

            <h3 className="text-xl font-bold">
              Medical Services
            </h3>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">

              {[
                "General Medicine",
                "Emergency Care",
                "Internal Medicine",
                "Diagnostic Services",
                "Pharmacy",
                "Health Consultation",
              ].map((service) => (

                <div
                  key={service}
                  className="rounded-xl bg-gray-50 p-4 font-medium"
                >
                  ✓ {service}
                </div>

              ))}

            </div>

          </div>


          {/* Languages */}
          <div className="rounded-2xl border bg-white p-6 shadow-sm">

            <h3 className="text-xl font-bold">
              Languages Supported
            </h3>

            <div className="mt-4 flex flex-wrap gap-3">

              {["English", "Hindi", "Tamil"].map((language) => (

                <span
                  key={language}
                  className="rounded-full bg-blue-50 px-4 py-2 font-medium text-blue-700"
                >
                  🗣️ {language}
                </span>

              ))}

            </div>

          </div>

        </div>


        {/* Right */}
        <div className="space-y-6">

          {/* Cost */}
          <div className="rounded-2xl border bg-white p-6 shadow-sm">

            <p className="text-sm text-gray-500">
              Estimated consultation
            </p>

            <p className="mt-2 text-3xl font-bold text-blue-600">
              ₹500 - ₹1,500
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Actual cost may vary depending on treatment.
            </p>

          </div>


          {/* Hours */}
          <div className="rounded-2xl border bg-white p-6 shadow-sm">

            <h3 className="font-bold">
              🕐 Opening Hours
            </h3>

            <div className="mt-4 space-y-3 text-sm">

              <div className="flex justify-between">
                <span>Monday - Friday</span>
                <span className="font-semibold">24 Hours</span>
              </div>

              <div className="flex justify-between">
                <span>Saturday</span>
                <span className="font-semibold">24 Hours</span>
              </div>

              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="font-semibold">24 Hours</span>
              </div>

            </div>

          </div>


          {/* Emergency */}
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6">

            <div className="text-2xl">
              🚨
            </div>

            <h3 className="mt-2 font-bold text-red-700">
              Emergency Care Available
            </h3>

            <p className="mt-2 text-sm text-red-600">
              Emergency healthcare is available 24/7.
            </p>

          </div>


          {/* Buttons */}
          <div className="space-y-3">

            <button className="w-full rounded-xl bg-blue-600 py-4 font-bold text-white hover:bg-blue-700">
              📞 Call Hospital
            </button>

           <a
  href="https://www.google.com/maps/search/?api=1&query=CityCare+Multispeciality+Hospital+Delhi"
  target="_blank"
  rel="noopener noreferrer"
  className="flex w-full items-center justify-center rounded-xl border border-gray-300 py-4 font-semibold hover:bg-gray-50"
>
  📍 Get Directions
</a>
            
  <a
  href="/health-passport?hospital=1"
  className="mt-4 flex w-full items-center justify-center rounded-xl border-2 border-blue-600 py-4 font-semibold text-blue-600 hover:bg-blue-50"
>
  🪪 Share Health Passport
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