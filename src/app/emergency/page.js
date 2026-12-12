
"use client";

export default function Emergency() {
  return (
    <main className="min-h-screen bg-red-50">

      {/* Header */}
      <header className="bg-red-600 px-6 py-8 text-white">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold">
            🚨 TouristCare Emergency Mode
          </p>

          <h1 className="mt-2 text-3xl font-bold">
            Get Emergency Healthcare
          </h1>

          <p className="mt-2 text-red-100">
            Quick access to emergency assistance while travelling.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-6 py-8">
        <div className="rounded-2xl border border-red-200 bg-white p-6 shadow-sm">

          <h2 className="text-xl font-bold text-red-700">
            🚑 Need urgent medical help?
          </h2>

          <p className="mt-2 text-gray-600">
            In a medical emergency, contact local emergency
            services immediately.
          </p>

          {/* Emergency Assistance */}
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-5">

            <h2 className="text-xl font-bold text-red-700">
              📞 Emergency Assistance
            </h2>

            <p className="mt-2 text-gray-600">
              Emergency helpline for people currently in India.
            </p>

            <a
              href="tel:112"
              className="mt-5 flex flex-col items-center justify-center rounded-xl bg-red-600 py-4 font-bold text-white hover:bg-red-700"
            >
              <span>🚨 Call Emergency Services (India)</span>
              <span className="mt-1 text-lg">112</span>
            </a>

            <a
              href="https://112.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block text-center text-sm text-blue-700 underline"
            >
              Official Emergency Response Support System
            </a>

            <p className="mt-3 text-xs text-gray-600">
              Outside India, contact the local emergency number.
            </p>

          </div>

          {/* Location Detection */}
          <div className="mt-6 grid gap-4 md:grid-cols-2">

            <button
              type="button"
              onClick={() => {
                if (!window.isSecureContext) {
                  alert("Location access requires a secure connection.");
                  return;
                }

                if (!navigator.geolocation) {
                  alert("Location is not supported on this device.");
                  return;
                }

                navigator.geolocation.getCurrentPosition(
                  (position) => {
                    alert(
                      `Location detected!\nLatitude: ${position.coords.latitude}\nLongitude: ${position.coords.longitude}\n\nYour location has not been sent to emergency services.`
                    );
                  },
                  () => {
                    alert("Unable to access your location.");
                  }
                );
              }}
              className="rounded-xl border-2 border-blue-200 bg-blue-50 p-5 font-semibold text-blue-700 hover:bg-blue-100"
            >
              📍 Use My Location
            </button>

            {/* Hospital Search */}
            <button
              type="button"
              disabled
              className="cursor-not-allowed rounded-xl bg-gray-100 p-5 text-left text-gray-500"
            >
              <div className="text-2xl">🏥</div>

              <h3 className="mt-2 text-lg font-bold">
                Find Emergency Hospital
              </h3>

              <p className="mt-1 text-sm">
                Available after hospital data verification.
              </p>
            </button>

          </div>

          {/* Hospital Verification Status */}
          <div className="mt-8 rounded-2xl border border-yellow-200 bg-yellow-50 p-5">

            <h3 className="text-lg font-bold text-yellow-800">
              🛡️ Hospital Data Verification
            </h3>

            <p className="mt-2 text-sm text-yellow-800">
              We are currently collecting and verifying hospital
              information from official sources.
            </p>

            <p className="mt-2 text-sm text-yellow-800">
              No verified emergency hospital listings are currently
              available on TouristCare.
            </p>

          </div>

          {/* Health Passport */}
          <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50 p-5">

            <h3 className="font-bold text-blue-800">
              🪪 Health Passport
            </h3>

            <p className="mt-2 text-sm text-blue-700">
              This feature is currently under development.
              Do not enter or share sensitive medical information.
            </p>

          </div>

          {/* Important Notice */}
          <div className="mt-6 rounded-xl border border-gray-200 bg-white p-4">
            <p className="text-sm text-gray-600">
              ℹ️ TouristCare is a healthcare navigation and information
              platform. It does not provide medical advice,
              diagnosis, ambulance dispatch or emergency treatment.
              Do not delay seeking emergency medical help.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}
