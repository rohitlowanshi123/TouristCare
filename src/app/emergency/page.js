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
            Quick access to emergency healthcare while travelling.
          </p>
        </div>
      </header>

      {/* Emergency Alert */}
      <section className="mx-auto max-w-4xl px-6 py-8">

        <div className="rounded-2xl border border-red-200 bg-white p-6 shadow-sm">

          <h2 className="text-xl font-bold text-red-700">
            🚑 Need urgent medical help?
          </h2>

          <p className="mt-2 text-gray-600">
            Find nearby emergency healthcare providers and quickly access
            your Health Passport.
          </p>

          {/* Emergency Services */}
          <div className="mt-6 grid gap-4 md:grid-cols-2">

            <button
  type="button"
  onClick={() => {
    if (!window.isSecureContext) {
      alert(
        "Location access requires HTTPS. It will work after TouristCare is deployed."
      );
      return;
    }

    if (!navigator.geolocation) {
      alert("Location is not supported on this device.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        alert(
          `Location detected!\nLatitude: ${position.coords.latitude}\nLongitude: ${position.coords.longitude}`
        );
      },
      () => {
        alert(
          "Location access was denied. Please allow location permission."
        );
      }
    );
  }}
  className="mb-4 w-full rounded-xl border-2 border-blue-200 bg-blue-50 py-4 font-semibold text-blue-700 hover:bg-blue-100"
>
  📍 Use My Location
</button>

            <a
  href="/find?emergency=true"
  className="rounded-xl bg-red-600 p-5 text-left text-white hover:bg-red-700"
>
  <div className="text-2xl">🚑</div>

  <h3 className="mt-2 text-lg font-bold">
    Find Emergency Hospital
  </h3>

  <p className="mt-1 text-sm text-red-100">
    Find hospitals that provide emergency care.
  </p>
</a>

            <button
              className="rounded-xl border-2 border-red-200 bg-red-50 p-5 text-left hover:bg-red-100"
            >
              <div className="text-2xl">🪪</div>
              <h3 className="mt-2 text-lg font-bold text-red-800">
                Open Health Passport
              </h3>
              <p className="mt-1 text-sm text-red-700">
                Quickly access your essential health information.
              </p>
            </button>

          </div>

          {/* Emergency Provider */}
          <div className="mt-8 rounded-2xl bg-gray-50 p-5">

            <p className="text-sm font-semibold text-gray-500">
              🏥 Emergency Provider
            </p>

            <h3 className="mt-1 text-xl font-bold text-gray-900">
              CityCare Multispeciality Hospital
            </h3>

            <p className="mt-2 text-gray-600">
              📍 Delhi
            </p>

            <p className="mt-1 text-gray-600">
              🌐 English • Hindi
            </p>

            <p className="mt-1 text-gray-600">
              🕐 Emergency Care Available
            </p>

            <div className="mt-4 rounded-xl border border-yellow-200 bg-yellow-50 p-3">
              <p className="text-sm text-yellow-800">
                ⚠️ Verification status: Verification pending
              </p>
            </div>

          </div>

          {/* Health Passport */}
          <a
            href="/health-passport?hospital=1"
            className="mt-6 flex w-full items-center justify-center rounded-xl bg-blue-600 py-4 font-semibold text-white hover:bg-blue-700"
          >
            🪪 Open Health Passport for Provider
          </a>

          {/* Emergency Assistance */}
<div className="mt-6 rounded-2xl border border-red-200 bg-white p-6">

  <h2 className="text-xl font-bold text-red-700">
    📞 Emergency Assistance
  </h2>

  <p className="mt-2 text-gray-600">
    If you need immediate help, use the emergency services or contact the hospital.
  </p>

  <div className="mt-5 grid gap-4 md:grid-cols-2">

    <a
  href="tel:112"
  className="flex flex-col items-center justify-center rounded-xl bg-red-600 py-4 font-bold text-white hover:bg-red-700"
>
  <span>🚨 Call Emergency Services</span>
  <span className="mt-1 text-sm font-normal">112</span>
</a>

    <a
      href="tel:+911234567890"
      className="flex items-center justify-center rounded-xl border-2 border-red-300 py-4 font-bold text-red-700 hover:bg-red-50"
    >
      📞 Call Hospital
    </a>

  </div>

  <p className="mt-4 text-xs text-gray-500">
    Emergency number shown here is for the current prototype. 
    The production version should use the traveler's location.
  </p>

</div>

          {/* Important Notice */}
          <div className="mt-6 rounded-xl border border-gray-200 bg-white p-4">
            <p className="text-sm text-gray-600">
              ℹ️ TouristCare is a navigation and information tool.
              In a life-threatening emergency, contact the local emergency
              services immediately.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}