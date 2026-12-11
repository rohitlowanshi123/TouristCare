"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
function ProviderViewContent() {
  const searchParams = useSearchParams();
  const hospitalId = searchParams.get("hospital");

  const [sharedData, setSharedData] = useState(null);

  const hospitalName =
    hospitalId === "1"
      ? "CityCare Multispeciality Hospital"
      : "Selected Healthcare Provider";

  useEffect(() => {
    const data = sessionStorage.getItem("touristcareSharedData");

    if (data) {
      setSharedData(JSON.parse(data));
    }
  }, []);

  if (!sharedData) {
    return (
      <main className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 text-center shadow">
          <h1 className="text-2xl font-bold text-gray-900">
            No Shared Information
          </h1>

          <p className="mt-3 text-gray-600">
            The tourist has not shared any Health Passport information yet.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">

      {/* Header */}
      <header className="bg-blue-700 px-6 py-6 text-white">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold">
            🏥 TouristCare Provider Portal
          </p>

          <h1 className="mt-2 text-3xl font-bold">
            Health Passport
          </h1>

          <p className="mt-1 text-blue-100">
            Information shared by the tourist
          </p>
        </div>
      </header>

      {/* Provider */}
      <section className="mx-auto max-w-4xl px-6 py-8">

        <div className="rounded-2xl border border-green-200 bg-green-50 p-5">
          <p className="text-sm font-semibold text-green-700">
            🏥 Healthcare Provider
          </p>

          <h2 className="mt-1 text-xl font-bold text-green-900">
            {hospitalName}
          </h2>

          <p className="mt-1 text-sm text-green-700">
            This information was shared by the tourist through TouristCare.
          </p>
        </div>

        {/* Shared Information */}
        <div className="mt-6 rounded-2xl bg-white p-6 shadow">

          <h2 className="text-xl font-bold text-gray-900">
            📋 Shared Information
          </h2>

          <div className="mt-5 space-y-4">

            {sharedData.language && (
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-sm text-gray-500">
                  Preferred Language
                </p>

                <p className="mt-1 font-semibold text-gray-900">
                  {sharedData.language}
                </p>
              </div>
            )}

            {sharedData.allergies && (
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-sm text-gray-500">
                  Allergies
                </p>

                <p className="mt-1 font-semibold text-gray-900">
                  {sharedData.allergies}
                </p>
              </div>
            )}

            {sharedData.medications && (
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-sm text-gray-500">
                  Current Medications
                </p>

                <p className="mt-1 font-semibold text-gray-900">
                  {sharedData.medications}
                </p>
              </div>
            )}

            {sharedData.bloodGroup && (
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-sm text-gray-500">
                  Blood Group
                </p>

                <p className="mt-1 font-semibold text-gray-900">
                  {sharedData.bloodGroup}
                </p>
              </div>
            )}

            {sharedData.emergencyContact && (
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-sm text-gray-500">
                  Emergency Contact
                </p>

                <p className="mt-1 font-semibold text-gray-900">
                  {sharedData.emergencyContact}
                </p>
              </div>
            )}

            {sharedData.insurance && (
              <div className="rounded-xl bg-gray-50 p-4">
                <p className="text-sm text-gray-500">
                  Insurance Information
                </p>

                <p className="mt-1 font-semibold text-gray-900">
                  {sharedData.insurance}
                </p>
              </div>
            )}

          </div>

          {/* Privacy */}
          <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4">
            <p className="text-sm text-blue-800">
              🔒 Only information selected by the tourist has been shared.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}
export default function ProviderView() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProviderViewContent />
    </Suspense>
  );
}