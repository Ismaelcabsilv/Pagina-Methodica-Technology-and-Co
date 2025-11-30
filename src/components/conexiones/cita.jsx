import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const cx = (...a) => a.filter(Boolean).join(" ");

export default function CitaPage() {
  const navigate = useNavigate();

  // ✅ Cambia aquí tu info real cuando quieras
  const contact = useMemo(
    () => ({
      company: "Methodica Technology & Co.",
      email: "methodicatechnology@gmail.com",
      // WhatsApp en formato internacional sin + ni espacios: 1809xxxxxxx
      whatsappNumber: "18090000000",
      location: "Santo Domingo, República Dominicana",
    }),
    []
  );

  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "Demo / Presentación",
    when: "Esta semana",
    message: "",
  });

  const update = (k) => (e) => setForm((s) => ({ ...s, [k]: e.target.value }));

  const composedText = useMemo(() => {
    const lines = [
      `Hola ${contact.company},`,
      "",
      "Quiero agendar una cita.",
      "",
      `Nombre: ${form.name || "-"}`,
      `Empresa/Proyecto: ${form.company || "-"}`,
      `Correo: ${form.email || "-"}`,
      `Teléfono: ${form.phone || "-"}`,
      `Servicio: ${form.service || "-"}`,
      `Preferencia: ${form.when || "-"}`,
      "",
      "Detalle:",
      form.message?.trim() ? form.message.trim() : "-",
      "",
      "Gracias.",
    ];
    return lines.join("\n");
  }, [form, contact.company]);

  const mailtoHref = useMemo(() => {
    const subject = `Solicitud de cita — ${form.service}`;
    const body = composedText;
    return `mailto:${contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }, [contact.email, composedText, form.service]);

  const whatsappHref = useMemo(() => {
    const txt = composedText;
    // wa.me requiere número sin + ni espacios
    return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
      txt
    )}`;
  }, [contact.whatsappNumber, composedText]);

  const isValid = useMemo(() => {
    // mínimo: nombre + (email o phone)
    const hasContact = Boolean(form.email.trim()) || Boolean(form.phone.trim());
    return Boolean(form.name.trim()) && hasContact;
  }, [form.email, form.name, form.phone]);

  return (
    <div className="min-h-screen bg-[#0A0B14] text-white">
      {/* BG simple */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(196,255,133,0.10),transparent_55%)]" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[980px] h-[620px] bg-white/[0.03] blur-[120px] rounded-full" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-12">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
          >
            ← Volver
          </button>

          <div className="hidden sm:flex items-center gap-2 text-xs text-white/50">
            <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">
              {contact.location}
            </span>
            <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5">
              Respuesta &lt; 24h
            </span>
          </div>
        </div>

        {/* Header */}
        <div className="mt-10">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Agendar una cita
          </h1>
          <p className="mt-3 text-white/60 text-lg max-w-2xl">
            Completa lo básico y envíalo por Email o WhatsApp. (Luego lo conectamos a
            backend / calendario si quieres).
          </p>
        </div>

        {/* Content */}
        <div className="mt-10 grid lg:grid-cols-12 gap-6">
          {/* Form card */}
          <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:p-7">
            <div className="text-white/90 font-semibold text-lg">
              Datos para la reunión
            </div>
            <div className="text-xs text-white/45 mt-1">
              Requerido: Nombre + (Correo o Teléfono)
            </div>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm text-white/70">Nombre *</label>
                <input
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Tu nombre"
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-[#C4FF85]/40"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-white/70">Empresa / Proyecto</label>
                <input
                  value={form.company}
                  onChange={update("company")}
                  placeholder="Nombre de la empresa o marca"
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-[#C4FF85]/40"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-white/70">Correo</label>
                <input
                  value={form.email}
                  onChange={update("email")}
                  placeholder="correo@ejemplo.com"
                  type="email"
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-[#C4FF85]/40"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-white/70">Teléfono</label>
                <input
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="+1 (809)..."
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-[#C4FF85]/40"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-white/70">Servicio</label>
                <select
                  value={form.service}
                  onChange={update("service")}
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-[#C4FF85]/40"
                >
                  <option>Demo / Presentación</option>
                  <option>Cloud & DevOps</option>
                  <option>Amazon Connect / Contact Center</option>
                  <option>Chatbots / IA</option>
                  <option>Facturación electrónica</option>
                  <option>Software a la medida</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm text-white/70">¿Cuándo?</label>
                <select
                  value={form.when}
                  onChange={update("when")}
                  className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-[#C4FF85]/40"
                >
                  <option>Hoy</option>
                  <option>Esta semana</option>
                  <option>La próxima semana</option>
                  <option>Flexible</option>
                </select>
              </div>

              <div className="sm:col-span-2 space-y-2">
                <label className="text-sm text-white/70">Mensaje</label>
                <textarea
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Ej: Necesito un chatbot para WhatsApp con handoff a humano + panel de métricas..."
                  className="w-full min-h-[140px] resize-none rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-[#C4FF85]/40"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={mailtoHref}
                className={cx(
                  "flex-1 text-center rounded-2xl px-5 py-3 text-sm font-semibold transition",
                  isValid
                    ? "bg-[#C4FF85] text-black hover:brightness-110"
                    : "bg-white/10 text-white/40 pointer-events-none"
                )}
                title={!isValid ? "Completa Nombre y (Correo o Teléfono)" : ""}
              >
                Enviar por Email
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className={cx(
                  "flex-1 text-center rounded-2xl border px-5 py-3 text-sm font-semibold transition",
                  isValid
                    ? "border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white"
                    : "border-white/10 bg-white/5 text-white/35 pointer-events-none"
                )}
                title={!isValid ? "Completa Nombre y (Correo o Teléfono)" : ""}
              >
                Enviar por WhatsApp
              </a>
            </div>

            <div className="mt-4 text-xs text-white/40 leading-relaxed">
              Nota: esto no “envía” a un servidor; abre tu Email/WhatsApp con el mensaje listo.
              Es lo más estable para que no se buguee.
            </div>
          </div>

          {/* Side info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:p-7">
              <div className="text-white/90 font-semibold text-lg">
                Contacto rápido
              </div>
              <div className="mt-4 space-y-2 text-sm text-white/70">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                  <span className="truncate">{contact.email}</span>
                  <span className="text-xs text-white/40">Email</span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3">
                  <span className="truncate">+{contact.whatsappNumber}</span>
                  <span className="text-xs text-white/40">WhatsApp</span>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-5">
                <div className="text-xs text-white/45 uppercase tracking-widest">
                  Qué cubrimos en la cita
                </div>
                <ul className="mt-3 space-y-2 text-sm text-white/70">
                  {[
                    "Entender tu objetivo y flujo",
                    "Recomendación técnica",
                    "Roadmap (MVP → producción)",
                    "Estimación inicial (desde)",
                  ].map((x) => (
                    <li key={x} className="flex gap-3">
                      <span className="mt-2 w-2 h-2 rounded-full bg-[#C4FF85]" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-7">
              <div className="text-white/80 font-semibold">Tip</div>
              <p className="mt-2 text-sm text-white/60 leading-relaxed">
                Si algo “no se ve”, revisa que tu ruta en <span className="font-mono text-white/80">App.jsx</span> esté
                apuntando al componente correcto y que el archivo tenga el mismo nombre que el import.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center text-xs text-white/35">
          © {new Date().getFullYear()} {contact.company}. Santo Domingo, RD.
        </div>
      </div>
    </div>
  );
}
