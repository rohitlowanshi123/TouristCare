export default function Home() {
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

            <a
  href="/health-passport"
  className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium hover:bg-gray-50"
>
  Health Passport
</a>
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
        Find trusted hospitals, get directions, connect with healthcare
        providers, and securely share essential health information —
        all from one place.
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

        <a
          href="/health-passport"
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-7 py-4 font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50"
        >
          🪪 Health Passport
        </a>

      </div>

      {/* Trust points */}
      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-600">
        <span className="flex items-center gap-2">
          <span className="text-green-600">✓</span>
          Verified providers
        </span>

        <span className="flex items-center gap-2">
          <span className="text-green-600">✓</span>
          Multilingual support
        </span>

        <span className="flex items-center gap-2">
          <span className="text-green-600">✓</span>
          Secure sharing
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
                Healthcare near you
              </h3>
            </div>

          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-lg">
            ✓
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


        {/* Provider card */}
        <div className="mt-5 rounded-2xl border border-slate-200 p-4">

          <div className="flex items-start justify-between">

            <div className="flex gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                🏥
              </div>

              <div>

                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-slate-900">
                    CityCare Hospital
                  </h4>

                  <span className="rounded-full bg-green-100 px-2 py-1 text-[10px] font-bold text-green-700">
                    VERIFIED
                  </span>
                </div>

                <p className="mt-1 text-sm text-slate-500">
                  General & Emergency Healthcare
                </p>

                <div className="mt-2 flex gap-2 text-xs text-slate-500">
                  <span>🗣️ English</span>
                  <span>•</span>
                  <span>🚑 Emergency</span>
                </div>

              </div>

            </div>

            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600">
              2.3 km
            </span>

          </div>


          {/* Provider actions */}
          <div className="mt-4 grid grid-cols-2 gap-3">

            <a
              href="/hospital/1"
              className="rounded-xl bg-blue-600 py-3 text-center text-sm font-bold text-white transition hover:bg-blue-700"
            >
              View Hospital
            </a>

            <a
              href="https://www.google.com/maps/search/?api=1&query=CityCare+Multispeciality+Hospital+Delhi"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-200 py-3 text-center text-sm font-bold text-slate-700 transition hover:bg-slate-50"
            >
              Directions
            </a>

          </div>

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

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-lg">
            🔒
          </div>

          <div>
            <p className="text-xs text-slate-400">
              Health Passport
            </p>

            <p className="text-sm font-bold text-slate-900">
              Secure sharing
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
        <p className="text-2xl font-extrabold text-slate-900">24/7</p>
        <p className="mt-1 text-sm text-slate-500">
          Emergency support
        </p>
      </div>

      <div className="border-b border-slate-100 p-5 text-center md:border-b-0 md:border-r">
        <p className="text-2xl font-extrabold text-slate-900">Verified</p>
        <p className="mt-1 text-sm text-slate-500">
          Healthcare providers
        </p>
      </div>

      <div className="border-b border-slate-100 p-5 text-center md:border-b-0 md:border-r">
        <p className="text-2xl font-extrabold text-slate-900">Secure</p>
        <p className="mt-1 text-sm text-slate-500">
          Health information sharing
        </p>
      </div>

      <div className="p-5 text-center">
        <p className="text-2xl font-extrabold text-slate-900">Global</p>
        <p className="mt-1 text-sm text-slate-500">
          Traveler-focused care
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
              Everything a traveler needs when healthcare becomes
              difficult to navigate.
            </p>

          </div>


          <div className="mt-12 grid gap-6 md:grid-cols-3">

            <ServiceCard
              icon="🏥"
              title="Find Healthcare"
              description="Discover verified hospitals and clinics near your location."
            />

            <ServiceCard
              icon="🗣️"
              title="Language Assistance"
              description="Connect with healthcare providers who support your language."
            />

            <ServiceCard
              icon="💰"
              title="Cost Information"
              description="View available estimated consultation and treatment costs."
            />

            <ServiceCard
              icon="🚨"
              title="Emergency Assistance"
              description="Quickly find appropriate emergency healthcare support."
            />

            <ServiceCard
              icon="👨‍⚕️"
              title="Verified Providers"
              description="Find healthcare providers verified through our platform."
            />

            <ServiceCard
              icon="🌍"
              title="Tourist Support"
              description="Get healthcare assistance designed specifically for travelers."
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
              Get healthcare assistance in 3 steps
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
              title="Choose a verified provider"
              description="Compare nearby healthcare providers, languages and services."
            />

            <Step
              number="03"
              title="Get assistance"
              description="Call, navigate or request assistance from the provider."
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
            Quickly access appropriate emergency healthcare information
            and assistance when you're away from home.
          </p>

          <button className="mt-8 rounded-xl bg-white px-8 py-4 font-bold text-red-600 hover:bg-red-50">
            Get Emergency Assistance
          </button>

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
      From finding healthcare to securely sharing essential health
      information, TouristCare helps travellers navigate healthcare
      in unfamiliar places.
    </p>
  </div>

  <div className="mt-10 grid gap-6 md:grid-cols-3">

    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="text-3xl">🏥</div>
      <h3 className="mt-4 text-xl font-bold">
        Find Healthcare
      </h3>
      <p className="mt-2 text-gray-600">
        Search healthcare providers using location, language,
        emergency care and other useful filters.
      </p>
    </div>

    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="text-3xl">🪪</div>
      <h3 className="mt-4 text-xl font-bold">
        Health Passport
      </h3>
      <p className="mt-2 text-gray-600">
        Choose exactly which essential health information you
        want to share with a healthcare provider.
      </p>
    </div>

    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="text-3xl">🚨</div>
      <h3 className="mt-4 text-xl font-bold">
        Emergency Mode
      </h3>
      <p className="mt-2 text-gray-600">
        Quickly access emergency healthcare, directions,
        assistance and your Health Passport.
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
              Helping travelers find trusted healthcare when they
              are away from home.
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