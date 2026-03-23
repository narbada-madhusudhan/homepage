import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <header className="border-b border-gray-700">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Narbada Madhusudhan</h1>
          <nav className="flex gap-6 text-sm">
            <Link href="/print-bridge" className="hover:text-blue-400">Print Bridge</Link>
            <Link href="/print-bridge/download" className="hover:text-blue-400">Download</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h2 className="text-5xl font-bold mb-6">Technology for Hospitality</h2>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
          We build software solutions for hotels and restaurants.
          POS systems, booking management, and operational tools.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <Link href="/print-bridge"
            className="block p-6 bg-gray-800 rounded-xl border border-gray-700 hover:border-blue-500 transition">
            <div className="text-3xl mb-3">🖨️</div>
            <h3 className="text-lg font-semibold mb-2">Print Bridge</h3>
            <p className="text-sm text-gray-400">
              Connect web apps to thermal printers. Free, open source, zero setup.
            </p>
          </Link>

          <div className="p-6 bg-gray-800 rounded-xl border border-gray-700 opacity-50">
            <div className="text-3xl mb-3">🏨</div>
            <h3 className="text-lg font-semibold mb-2">Hotel POS</h3>
            <p className="text-sm text-gray-400">Coming soon.</p>
          </div>
        </div>
      </main>

      <footer className="border-t border-gray-700 mt-24">
        <div className="max-w-6xl mx-auto px-6 py-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Narbada Madhusudhan
        </div>
      </footer>
    </div>
  );
}
