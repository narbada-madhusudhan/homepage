import Link from "next/link";

const GITHUB_REPO = "https://github.com/narbada-madhusudhan/print-bridge";

export default function PrintBridgePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <header className="border-b border-gray-700">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold hover:text-blue-400">Narbada Madhusudhan</Link>
          <nav className="flex gap-6 text-sm">
            <Link href="/print-bridge" className="text-blue-400">Print Bridge</Link>
            <Link href="/print-bridge/download" className="hover:text-blue-400">Download</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <div className="text-5xl mb-4">🖨️</div>
          <h1 className="text-4xl font-bold mb-4">Print Bridge</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Connect your web-based POS to thermal printers.
            Single file, zero setup, works on Windows and Mac.
          </p>
          <div className="mt-8 flex gap-4 justify-center">
            <Link href="/print-bridge/download"
              className="px-6 py-3 bg-blue-600 rounded-lg font-semibold hover:bg-blue-500 transition">
              Download Free
            </Link>
            <a href={GITHUB_REPO} target="_blank"
              className="px-6 py-3 bg-gray-700 rounded-lg font-semibold hover:bg-gray-600 transition">
              GitHub →
            </a>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { icon: "⚡", title: "Zero Setup", desc: "Download, run, done. No installation wizard, no certificates, no dialogs." },
            { icon: "🌐", title: "Network + USB", desc: "Print to network thermal printers (TCP) and USB printers via OS drivers." },
            { icon: "🔒", title: "Multi-Hotel", desc: "Certificate-based trust. One binary works for any hotel with a valid certificate." },
            { icon: "🖥️", title: "Cross-Platform", desc: "Native binaries for Windows, macOS (Intel + Apple Silicon), and Linux." },
            { icon: "🔄", title: "Auto-Discovery", desc: "Detect all installed printers. Test connectivity before printing." },
            { icon: "📡", title: "Hub Device", desc: "One device runs Print Bridge. All other devices print through it via the web." },
          ].map((f) => (
            <div key={f.title} className="p-5 bg-gray-800 rounded-xl border border-gray-700">
              <div className="text-2xl mb-2">{f.icon}</div>
              <h3 className="font-semibold mb-1">{f.title}</h3>
              <p className="text-sm text-gray-400">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* How it works */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 text-center">How It Works</h2>
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 font-mono text-sm">
            <p className="text-gray-400 mb-2"># 1. Download and run Print Bridge on your POS device</p>
            <p className="text-green-400 mb-4">$ ./print-bridge --hotel-id your-hotel</p>
            <p className="text-gray-400 mb-2"># 2. Your web app sends print jobs to localhost</p>
            <p className="text-blue-400 mb-4">{`fetch('http://localhost:9120/print/network', { body: { ip: '192.168.1.100', raw: escPosData } })`}</p>
            <p className="text-gray-400 mb-2"># 3. Print Bridge sends to the thermal printer</p>
            <p className="text-yellow-400">📄 Receipt printed!</p>
          </div>
        </div>

        {/* API */}
        <div>
          <h2 className="text-2xl font-bold mb-6 text-center">API</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-gray-700 text-left">
                  <th className="py-3 px-4">Endpoint</th>
                  <th className="py-3 px-4">Method</th>
                  <th className="py-3 px-4">Description</th>
                </tr>
              </thead>
              <tbody className="text-gray-400">
                {[
                  ["/health", "GET", "Health check"],
                  ["/printers", "GET", "List all installed printers"],
                  ["/print/network", "POST", "Print to network printer (TCP IP:port)"],
                  ["/print/usb", "POST", "Print to USB/OS printer by name"],
                  ["/test", "POST", "Test if a network printer is reachable"],
                ].map(([endpoint, method, desc]) => (
                  <tr key={endpoint} className="border-b border-gray-800">
                    <td className="py-3 px-4 font-mono text-blue-400">{endpoint}</td>
                    <td className="py-3 px-4">{method}</td>
                    <td className="py-3 px-4">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <footer className="border-t border-gray-700 mt-16">
        <div className="max-w-6xl mx-auto px-6 py-8 text-center text-sm text-gray-500">
          Open source — <a href={GITHUB_REPO} className="text-blue-400 hover:underline">{GITHUB_REPO}</a>
        </div>
      </footer>
    </div>
  );
}
