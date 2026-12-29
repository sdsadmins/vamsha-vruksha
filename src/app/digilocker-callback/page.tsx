import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DigiLocker verification — Daivajna Samaja",
  robots: { index: false },
};

/**
 * Landing page for the DigiLocker redirect (SUREPASS_REDIRECT_URL). The mobile
 * app's WebView intercepts this URL and closes itself, so it normally never
 * renders there; it exists so a browser that lands here sees a message, not a 404.
 */
export default function DigilockerCallbackPage() {
  return (
    <main
      className="min-h-screen flex items-center justify-center px-5"
      style={{ background: "#FAF7F2" }}
    >
      <div
        className="max-w-md w-full rounded-2xl border bg-white p-8 text-center"
        style={{ borderColor: "#DFC5A0" }}
      >
        <h1
          className="text-2xl font-bold mb-2"
          style={{ fontFamily: "'Playfair Display', serif", color: "#0D2B1E" }}
        >
          DigiLocker consent received
        </h1>
        <p className="text-gray-600 text-[15px]">
          You can close this page and return to the Daivajna Samaj app to
          finish verification.
        </p>
      </div>
    </main>
  );
}
