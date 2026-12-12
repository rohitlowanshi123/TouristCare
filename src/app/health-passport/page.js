"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

function HealthPassportContent() {
    const searchParams = useSearchParams();
const hospitalId = searchParams.get("hospital");
const hospitalName =
  hospitalId === "1"
    ? "Healthcare Provider — Not Verified"
    : "Selected Healthcare Provider";


  const [form, setForm] = useState({
    name: "",
    language: "English",
    allergies: "",
    medications: "",
    bloodGroup: "",
    emergencyContact: "",
    insurance: "",
  });

  const [saved, setSaved] = useState(false);

  const [sharedFields, setSharedFields] = useState({
  language: true,
  allergies: true,
  medications: true,
  bloodGroup: false,
  emergencyContact: true,
  insurance: false,
});

const [showPreview, setShowPreview] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setSaved(false);
  };
  const toggleShare = (field) => {
  setSharedFields({
    ...sharedFields,
    [field]: !sharedFields[field],
  });

  setShowPreview(false);
};

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
  };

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
        <div className="mx-auto max-w-4xl px-6 py-12">

          <div className="mb-4 inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
            🪪 Your private health information
          </div>

          <h2 className="text-4xl font-bold tracking-tight">
            TouristCare Health Passport
          </h2>

          <p className="mt-4 text-lg leading-8 text-gray-600">
            Store important health information that can help you
            communicate with healthcare providers while traveling.
          </p>

        </div>
      </section>

{/* Selected Healthcare Provider */}
{hospitalId && (
  <section className="mx-auto max-w-4xl px-6 pt-8">

    <div className="rounded-2xl border border-green-100 bg-green-50 p-5">

      <p className="text-sm font-semibold text-green-700">
        🏥 Sharing information with
      </p>

      <h3 className="mt-1 text-xl font-bold text-green-900">
        {hospitalName}
      </h3>

      <p className="mt-1 text-sm text-green-700">
        You choose exactly what information this provider can receive.
      </p>

    </div>

  </section>
)}
      {/* Privacy Notice */}
      <section className="mx-auto max-w-4xl px-6 pt-8">

        <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">

          <h3 className="font-bold text-blue-900">
            🔐 You control your information
          </h3>

          <p className="mt-2 text-sm leading-6 text-blue-800">
            TouristCare should never automatically share your health
            information with a healthcare provider. You choose what
            information you want to share.
          </p>

        </div>

      </section>


      {/* Form */}
      <section className="mx-auto max-w-4xl px-6 py-8">

        <form
          onSubmit={handleSave}
          className="rounded-3xl border bg-white p-6 shadow-sm md:p-8"
        >

          <h3 className="text-2xl font-bold">
            Health information
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Add only information you are comfortable storing.
          </p>


          <div className="mt-8 space-y-6">

            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                Full name
              </label>

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>


            {/* Language */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                🗣️ Preferred language
              </label>

              <select
                name="language"
                value={form.language}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              >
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


            {/* Allergies */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                ⚠️ Allergies
              </label>

              <textarea
                name="allergies"
                value={form.allergies}
                onChange={handleChange}
                placeholder="Example: Penicillin, peanuts"
                rows="3"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>


            {/* Medications */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                💊 Current medications
              </label>

              <textarea
                name="medications"
                value={form.medications}
                onChange={handleChange}
                placeholder="List important current medications"
                rows="3"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>


            {/* Blood Group */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                🩸 Blood group
              </label>

              <select
                name="bloodGroup"
                value={form.bloodGroup}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="">Select blood group</option>
                <option>A+</option>
                <option>A-</option>
                <option>B+</option>
                <option>B-</option>
                <option>AB+</option>
                <option>AB-</option>
                <option>O+</option>
                <option>O-</option>
                <option>Unknown</option>
              </select>
            </div>


            {/* Emergency Contact */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                📞 Emergency contact
              </label>

              <input
                name="emergencyContact"
                value={form.emergencyContact}
                onChange={handleChange}
                placeholder="Name and phone number"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>


            {/* Insurance */}
            <div>
              <label className="mb-2 block text-sm font-semibold">
                🛡️ Insurance information
              </label>

              <input
                name="insurance"
                value={form.insurance}
                onChange={handleChange}
                placeholder="Optional"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

          </div>

{/* Choose what to share */}
<div className="mt-10 border-t pt-8">

  <div className="mb-5">
    <h3 className="text-2xl font-bold">
      🔐 Choose what to share
    </h3>

    <p className="mt-1 text-sm text-gray-500">
      You decide which information a healthcare provider can receive.
    </p>
  </div>


  <div className="space-y-3">

    {/* Language */}
    <label className="flex cursor-pointer items-center justify-between rounded-xl border p-4 hover:bg-gray-50">

      <div>
        <p className="font-semibold">
          🗣️ Preferred language
        </p>

        <p className="text-sm text-gray-500">
          {form.language}
        </p>
      </div>

      <input
        type="checkbox"
        checked={sharedFields.language}
        onChange={() => toggleShare("language")}
        className="h-5 w-5"
      />

    </label>


    {/* Allergies */}
    <label className="flex cursor-pointer items-center justify-between rounded-xl border p-4 hover:bg-gray-50">

      <div>
        <p className="font-semibold">
          ⚠️ Allergies
        </p>

        <p className="text-sm text-gray-500">
          {form.allergies || "No information added"}
        </p>
      </div>

      <input
        type="checkbox"
        checked={sharedFields.allergies}
        onChange={() => toggleShare("allergies")}
        className="h-5 w-5"
      />

    </label>


    {/* Medications */}
    <label className="flex cursor-pointer items-center justify-between rounded-xl border p-4 hover:bg-gray-50">

      <div>
        <p className="font-semibold">
          💊 Current medications
        </p>

        <p className="text-sm text-gray-500">
          {form.medications || "No information added"}
        </p>
      </div>

      <input
        type="checkbox"
        checked={sharedFields.medications}
        onChange={() => toggleShare("medications")}
        className="h-5 w-5"
      />

    </label>


    {/* Blood Group */}
    <label className="flex cursor-pointer items-center justify-between rounded-xl border p-4 hover:bg-gray-50">

      <div>
        <p className="font-semibold">
          🩸 Blood group
        </p>

        <p className="text-sm text-gray-500">
          {form.bloodGroup || "Not selected"}
        </p>
      </div>

      <input
        type="checkbox"
        checked={sharedFields.bloodGroup}
        onChange={() => toggleShare("bloodGroup")}
        className="h-5 w-5"
      />

    </label>


    {/* Emergency Contact */}
    <label className="flex cursor-pointer items-center justify-between rounded-xl border p-4 hover:bg-gray-50">

      <div>
        <p className="font-semibold">
          📞 Emergency contact
        </p>

        <p className="text-sm text-gray-500">
          {form.emergencyContact || "No information added"}
        </p>
      </div>

      <input
        type="checkbox"
        checked={sharedFields.emergencyContact}
        onChange={() => toggleShare("emergencyContact")}
        className="h-5 w-5"
      />

    </label>


    {/* Insurance */}
    <label className="flex cursor-pointer items-center justify-between rounded-xl border p-4 hover:bg-gray-50">

      <div>
        <p className="font-semibold">
          🛡️ Insurance information
        </p>

        <p className="text-sm text-gray-500">
          {form.insurance || "No information added"}
        </p>
      </div>

      <input
        type="checkbox"
        checked={sharedFields.insurance}
        onChange={() => toggleShare("insurance")}
        className="h-5 w-5"
      />

    </label>

  </div>


  {/* Preview Button */}
  <button
    type="button"
    onClick={() => setShowPreview(true)}
    className="mt-6 w-full rounded-xl border border-blue-600 py-3 font-semibold text-blue-600 hover:bg-blue-50"
  >
    👁️ Preview information to share
  </button>


  {/* Preview */}
  {showPreview && (
    <div className="mt-6 rounded-2xl bg-blue-50 p-5">

      <h4 className="font-bold text-blue-900">
        👨‍⚕️ Healthcare provider will receive
      </h4>

      <div className="mt-4 space-y-2 text-sm text-blue-900">

        {sharedFields.language && (
          <p>
            ✓ Preferred language: {form.language}
          </p>
        )}

        {sharedFields.allergies && (
          <p>
            ✓ Allergies: {form.allergies || "Not provided"}
          </p>
        )}

        {sharedFields.medications && (
          <p>
            ✓ Medications: {form.medications || "Not provided"}
          </p>
        )}

        {sharedFields.bloodGroup && (
          <p>
            ✓ Blood group: {form.bloodGroup || "Not provided"}
          </p>
        )}

        {sharedFields.emergencyContact && (
          <p>
            ✓ Emergency contact: {form.emergencyContact || "Not provided"}
          </p>
        )}

        {sharedFields.insurance && (
          <p>
            ✓ Insurance: {form.insurance || "Not provided"}
          </p>
        )}

      </div>


      <div className="mt-5 rounded-xl bg-white p-4 text-sm text-gray-600">
        🔐 <strong>Privacy:</strong> In the final version,
        TouristCare will ask for your confirmation before
        sharing this information with a healthcare provider.
      </div>


      <button
  type="button"
  onClick={() => {
    const sharedData = {};

    Object.keys(sharedFields).forEach((field) => {
      if (sharedFields[field]) {
        sharedData[field] = form[field];
      }
    });

    sessionStorage.setItem("touristcareSharedData", JSON.stringify(sharedData));

    window.location.href = `/provider-view?hospital=${hospitalId}`;
  }}
  className="mt-4 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
>
  🔒 Share Securely
</button>

    </div>
  )}

</div>
          {/* Save */}
          <div className="mt-8">

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 py-4 font-semibold text-white hover:bg-blue-700"
            >
              💾 Save Health Passport
            </button>

          </div>


          {/* Saved message */}
          {saved && (
            <div className="mt-5 rounded-xl bg-green-50 p-4 text-center text-sm font-medium text-green-700">
              ✅ Health Passport saved in this prototype.
            </div>
          )}

        </form>

      </section>


      {/* Important limitation */}
      <section className="mx-auto max-w-4xl px-6 pb-12">

        <div className="rounded-2xl border bg-white p-6">

          <h3 className="font-bold">
            ⚠️ Prototype note
          </h3>

          <p className="mt-2 text-sm leading-6 text-gray-600">
            This prototype does not yet store your information in
            a secure online database. Later, we will add proper
            authentication, encryption and controlled sharing before
            using real health information.
          </p>

        </div>

      </section>


      {/* Footer */}
      <footer className="border-t bg-white">

        <div className="mx-auto max-w-4xl px-6 py-8 text-center text-sm text-gray-500">

          © 2026 TouristCare · Healthcare assistance for travelers

        </div>

      </footer>

    </main>
  );
}

export default function HealthPassport() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">

      {/* Navbar */}
      <nav className="border-b bg-white px-6 py-5">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <h1 className="text-xl font-bold text-blue-600">
            🏥 TouristCare
          </h1>

          <a href="/" className="font-medium text-gray-600">
            ← Back to Home
          </a>
        </div>
      </nav>

      {/* Header */}
      <section className="bg-gradient-to-r from-blue-50 to-cyan-50 px-6 py-12">
        <div className="mx-auto max-w-4xl">

          <span className="rounded-full bg-yellow-100 px-4 py-2 text-sm font-semibold text-yellow-800">
            Under Development
          </span>

          <h2 className="mt-6 text-4xl font-bold">
            🪪 TouristCare Health Passport
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            A planned feature to help travelers manage and
            communicate essential health information.
          </p>

        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-4xl space-y-6 px-6 py-10">

        <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-6">

          <h3 className="text-xl font-bold text-yellow-800">
            🔐 Your Privacy Comes First
          </h3>

          <p className="mt-3 leading-7 text-yellow-800">
            Health Passport is temporarily unavailable while
            we develop appropriate privacy and security safeguards.
            Do not enter or share real personal or medical information.
          </p>

        </div>

        <div className="rounded-2xl border bg-white p-6 shadow-sm">

          <h3 className="text-2xl font-bold">
            Planned Features
          </h3>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">

            {[
              "🗣️ Preferred language",
              "⚠️ Allergy information",
              "💊 Medication information",
              "🩸 Blood group",
              "📞 Emergency contact",
              "🛡️ Insurance information",
              "🔐 Controlled information sharing",
              "👨‍⚕️ Authorized provider access"
            ].map((feature) => (
              <div
                key={feature}
                className="rounded-xl bg-gray-50 p-4 font-medium text-gray-700"
              >
                {feature}
              </div>
            ))}

          </div>

        </div>

        <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6">

          <h3 className="text-xl font-bold text-blue-800">
            Security Development
          </h3>

          <p className="mt-3 leading-7 text-blue-700">
            Authentication, encryption, consent management
            and authorized healthcare provider access must
            be implemented and tested before this feature
            accepts real health information.
          </p>

        </div>

        <div className="grid gap-4 sm:grid-cols-2">

          <a
            href="/"
            className="rounded-xl bg-blue-600 py-4 text-center font-bold text-white hover:bg-blue-700"
          >
            Back to Home
          </a>

          <a
            href="/emergency"
            className="rounded-xl bg-red-600 py-4 text-center font-bold text-white hover:bg-red-700"
          >
            Emergency Assistance
          </a>

        </div>

      </section>

      <footer className="border-t bg-white px-6 py-8 text-center text-sm text-gray-500">
        © 2026 TouristCare · Healthcare assistance for travelers
      </footer>

    </main>
  );
}
