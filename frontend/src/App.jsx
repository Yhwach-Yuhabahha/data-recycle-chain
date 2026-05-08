import { useMemo, useState } from "react";
import { connectWallet } from "./web3";
import { getRecord, saveRecord } from "./api";

const sample = JSON.stringify(
  { title: "Invoice #1042", amount: 2400, status: "draft", tags: ["finance", "audit"] },
  null,
  2
);

export default function App() {
  const [jsonText, setJsonText] = useState(sample);
  const [recordId, setRecordId] = useState("");
  const [status, setStatus] = useState("");
  const [result, setResult] = useState(null);
  const [wallet, setWallet] = useState("");

  const parsed = useMemo(() => {
    try {
      return JSON.parse(jsonText);
    } catch {
      return null;
    }
  }, [jsonText]);

  const onConnect = async () => {
    try {
      const { signer } = await connectWallet();
      setWallet(await signer.getAddress());
      setStatus("Wallet connected");
    } catch (e) {
      setStatus(e.message);
    }
  };

  const onSave = async () => {
    if (!parsed) return setStatus("Invalid JSON");
    setStatus("Saving...");
    const data = await saveRecord(parsed);
    setResult(data);
    setStatus(data.ok ? "Saved to IPFS + Sepolia" : data.error || "Failed");
  };

  const onLoad = async () => {
    if (!recordId) return setStatus("Enter a record id");
    setStatus("Loading...");
    const data = await getRecord(recordId);
    setResult(data);
    setStatus(data.ok ? "Loaded from Sepolia" : data.error || "Failed");
  };

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8 flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-blue-300">Data Recycle Chain</p>
            <h1 className="text-2xl font-semibold text-white">Blockchain-verified data versioning</h1>
          </div>
          <button
            onClick={onConnect}
            className="rounded-full bg-blue-500 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-blue-500/30 transition hover:bg-blue-400"
          >
            {wallet ? "Connected" : "Connect MetaMask"}
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <section className="card rounded-[28px] p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-medium">Create a record</h2>
              <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1 text-xs text-blue-200">
                Sepolia + IPFS ready
              </span>
            </div>
            <textarea
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
              className="h-96 w-full rounded-2xl border border-white/10 bg-slate-950/70 p-4 font-mono text-sm text-slate-100 outline-none ring-0"
            />
            <div className="mt-4 flex gap-3">
              <button
                onClick={onSave}
                className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Save to chain
              </button>
              <button
                onClick={() => setJsonText(sample)}
                className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/5"
              >
                Load sample
              </button>
            </div>
          </section>

          <aside className="space-y-6">
            <div className="card rounded-[28px] p-6">
              <h2 className="text-lg font-medium">Lookup record</h2>
              <div className="mt-4 flex gap-2">
                <input
                  value={recordId}
                  onChange={(e) => setRecordId(e.target.value)}
                  placeholder="Record ID"
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 outline-none"
                />
                <button
                  onClick={onLoad}
                  className="rounded-2xl bg-blue-500 px-4 py-3 font-medium text-white transition hover:bg-blue-400"
                >
                  Fetch
                </button>
              </div>
            </div>

            <div className="card rounded-[28px] p-6">
              <h2 className="text-lg font-medium">Status</h2>
              <p className="mt-2 text-sm text-slate-300">{status || "Ready"}</p>
              {result && (
                <pre className="mt-4 overflow-auto rounded-2xl border border-white/10 bg-slate-950/80 p-4 text-xs text-slate-200">
{JSON.stringify(result, null, 2)}
                </pre>
              )}
            </div>

            <div className="card rounded-[28px] p-6">
              <h2 className="text-lg font-medium">Product snapshot</h2>
              <div className="mt-4 space-y-3 text-sm text-slate-300">
                <p>Immutable record history</p>
                <p>IPFS storage for payloads</p>
                <p>Sepolia contract anchor</p>
                <p>Professional SaaS dashboard</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
