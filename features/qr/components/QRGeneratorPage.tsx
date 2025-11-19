"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchGenerateUrl } from "../lib/api";
import QRCodeWithLogo from "./QRCodeWithLogo";

export default function QRGeneratorPage() {
  // Run fetch ONLY when clicking the button
  const { data, isFetching, error, refetch } = useQuery({
    queryKey: ["generate-url"],
    queryFn: fetchGenerateUrl,
    enabled: false, // React Query: do NOT run automatically
  });

  const handleGenerate = () => {
    refetch();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-8 p-6">
      {/* Card container */}
      <div className="w-full max-w-md bg-card-bg border border-border rounded-xl p-6 shadow-md">
        <h1 className="text-2xl font-semibold text-text-primary mb-4">
          QR Generator
        </h1>

        <button
          onClick={handleGenerate}
          disabled={isFetching}
          className="w-full py-3 rounded-lg bg-green-light text-text-primary font-medium hover:opacity-80 transition"
        >
          {isFetching ? "Generating..." : "Generate"}
        </button>

        {error && (
          <p className="text-error text-sm mt-3">
            Something went wrong. Try again.
          </p>
        )}

        {/* QR Result */}
        {data && (
          <div className="mt-6 flex flex-col items-center">
            <QRCodeWithLogo code={data} logoSrc="/file.svg" size={200} />

            <p className="text-text-secondary text-sm mt-3 text-center">
              {data}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
