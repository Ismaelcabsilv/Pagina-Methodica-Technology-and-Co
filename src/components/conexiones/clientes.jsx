import { useNavigate } from "react-router-dom";

export default function ClientesPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#0A0B14] text-white px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => navigate("/")}
          className="mb-8 px-4 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10"
        >
          ← Volver
        </button>
        <h1 className="text-4xl font-bold">Clientes</h1>
        <p className="text-white/70 mt-3">Casos reales</p>
      </div>
    </div>
  );
}
