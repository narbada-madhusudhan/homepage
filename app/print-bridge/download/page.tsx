const GITHUB_RELEASES = "https://github.com/narbada-madhusudhan/print-bridge/releases/latest/download";

const DOWNLOADS = [
  {
    os: "Windows",
    icon: "🪟",
    file: "print-bridge-windows-amd64.exe",
    desc: "Windows 10/11 (64-bit)",
    instructions: "Download and double-click to run. Windows may show a SmartScreen warning — click 'More info' → 'Run anyway'.",
  },
  {
    os: "macOS (Apple Silicon)",
    icon: "🍎",
    file: "print-bridge-mac-arm64",
    desc: "M1/M2/M3/M4 Mac",
    instructions: "Download, open Terminal, run: chmod +x print-bridge-mac-arm64 && ./print-bridge-mac-arm64",
  },
  {
    os: "macOS (Intel)",
    icon: "🍏",
    file: "print-bridge-mac-amd64",
    desc: "Intel Mac (pre-2020)",
    instructions: "Download, open Terminal, run: chmod +x print-bridge-mac-amd64 && ./print-bridge-mac-amd64",
  },
  {
    os: "Linux",
    icon: "🐧",
    file: "print-bridge-linux-amd64",
    desc: "Linux x86_64",
    instructions: "Download, run: chmod +x print-bridge-linux-amd64 && ./print-bridge-linux-amd64",
  },
];

export default function DownloadPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <header className="border-b border-gray-700">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="/" className="text-xl font-bold hover:text-blue-400">Narbada Madhusudhan</a>
          <nav className="flex gap-6 text-sm">
            <a href="/print-bridge" className="hover:text-blue-400">Print Bridge</a>
            <a href="/print-bridge/download" className="text-blue-400">Download</a>
          </nav>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold mb-2 text-center">Download Print Bridge</h1>
        <p className="text-gray-400 text-center mb-10">
          Free, open source. ~8MB, no installation required.
        </p>

        <div className="space-y-4">
          {DOWNLOADS.map((d) => (
            <a
              key={d.file}
              href={`${GITHUB_RELEASES}/${d.file}`}
              className="block p-5 bg-gray-800 rounded-xl border border-gray-700 hover:border-blue-500 transition group"
            >
              <div className="flex items-center gap-4">
                <div className="text-3xl">{d.icon}</div>
                <div className="flex-1">
                  <h3 className="font-semibold group-hover:text-blue-400">{d.os}</h3>
                  <p className="text-sm text-gray-400">{d.desc}</p>
                </div>
                <div className="text-blue-400 font-semibold text-sm">Download ↓</div>
              </div>
              <p className="text-xs text-gray-500 mt-3 ml-12">{d.instructions}</p>
            </a>
          ))}
        </div>

        {/* Setup */}
        <div className="mt-12 p-6 bg-gray-800 rounded-xl border border-gray-700">
          <h2 className="text-xl font-bold mb-4">After Download</h2>
          <ol className="list-decimal list-inside space-y-3 text-gray-300 text-sm">
            <li>Run the downloaded file (see instructions above for your OS)</li>
            <li>
              Configure your hotel ID:
              <code className="block mt-1 p-2 bg-gray-900 rounded text-blue-400 text-xs">
                ./print-bridge --hotel-id your-hotel-id
              </code>
            </li>
            <li>Open your POS web app — Print Bridge connects automatically</li>
            <li>Go to Printer Management to add your thermal printers</li>
          </ol>
        </div>

        <p className="text-center text-sm text-gray-500 mt-8">
          Source code:{" "}
          <a href="https://github.com/narbada-madhusudhan/print-bridge"
            className="text-blue-400 hover:underline">
            github.com/narbada-madhusudhan/print-bridge
          </a>
        </p>
      </main>
    </div>
  );
}
