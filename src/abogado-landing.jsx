import { useState } from "react";
import {
  Home, Users, ScrollText, FileText, Gavel, ShieldCheck,
  Phone, MessageCircle, MapPin, Clock, ChevronRight, Menu, X
} from "lucide-react";

const WA_LINK = "https://wa.link/qok9f4";
const PHONE = "+56 9 8161 1025";

const areas = [
  { icon: Home, title: "Derecho Civil", desc: "Compraventa de propiedades, contratos, posesión efectiva, cesión de derechos y testamentos." },
  { icon: Users, title: "Derecho de Familia", desc: "Divorcios, pensión de alimentos, medidas de protección, violencia intrafamiliar y tuición." },
  { icon: ScrollText, title: "Sucesiones y Herencias", desc: "Posesión efectiva, juicios de partición, trámites sucesorios intestados y testados." },
  { icon: FileText, title: "Contratos y Notarial", desc: "Redacción y revisión de contratos, escrituras públicas e instrumentos notariales." },
  { icon: Gavel, title: "Litigios Civiles", desc: "Representación en juicios sumarios, ejecutivos y ordinarios ante tribunales del Biobío." },
  { icon: ShieldCheck, title: "Medidas de Protección", desc: "Tramitación urgente de medidas cautelares y acciones de protección de derechos." },
];

const comunas = ["Lebu", "Cañete", "Arauco", "Curanilahue", "Los Álamos", "Tirúa"];

export default function AbogadoLanding() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#1a1a1a] font-['Inter',sans-serif]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,900;1,600&family=Inter:wght@300;400;500;600&display=swap');
        .font-playfair { font-family: 'Playfair Display', serif; }
        :root {
          --green: #2D5016;
          --green-mid: #3D6B20;
          --green-light: #EEF4E8;
          --green-accent: #4A7C24;
          --gray-dark: #1C1C1C;
          --gray-text: #4B5563;
          --gray-light: #F5F5F3;
          --border: #E5E7EB;
        }
        .bg-green { background-color: var(--green); }
        .bg-green-light { background-color: var(--green-light); }
        .bg-gray-light { background-color: var(--gray-light); }
        .text-green { color: var(--green); }
        .text-green-accent { color: var(--green-accent); }
        .text-gray { color: var(--gray-text); }
        .divider { width: 48px; height: 3px; background: var(--green); }
        .card-hover { transition: box-shadow 0.2s, transform 0.2s; }
        .card-hover:hover { box-shadow: 0 6px 24px rgba(45,80,22,0.12); transform: translateY(-2px); }
        .hero-overlay { background: linear-gradient(135deg, rgba(28,28,28,0.88) 0%, rgba(45,80,22,0.70) 100%); }
        .hero-bg {
          background-image: url('/images/hero-bg-mobile.webp');
          background-size: cover;
          background-position: center;
        }
        @media (min-width: 768px) {
          .hero-bg {
            background-image: url('/images/hero-bg.webp');
          }
        }
        nav a { transition: color 0.15s; }
        nav a:hover { color: var(--green); }
      `}</style>

      {/* TOP BAR */}
      <div className="bg-green text-white text-xs py-2 px-6 hidden md:flex justify-between items-center">
        <span>Lebu · Provincia de Arauco · Región del Biobío</span>
        <div className="flex gap-6">
          <a href={`tel:${PHONE.replace(/\s/g,"")}`} aria-label="Llamar a Aníbal Molina Flores" className="hover:opacity-80 transition-opacity flex items-center gap-1">
            <Phone size={11} /> {PHONE}
          </a>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp" className="hover:opacity-80 transition-opacity flex items-center gap-1">
            <MessageCircle size={11} /> WhatsApp
          </a>
        </div>
      </div>

      {/* NAV */}
      <nav className="sticky top-0 z-50 bg-white border-b border-[#E5E7EB] shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <span className="font-playfair text-xl font-bold text-[#1C1C1C] tracking-tight">
              Aníbal Molina Flores
            </span>
            <span className="hidden sm:inline text-xs text-gray-400 ml-3 tracking-widest uppercase">Abogado</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4B5563]">
            <a href="#nosotros">Nosotros</a>
            <a href="#servicios">Servicios</a>
            <a href="#cobertura">Cobertura</a>
            <a href="#contacto">Contacto</a>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green text-white px-5 py-2 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity"
              aria-label="Consultar por WhatsApp"
            >
              Consultar ahora
            </a>
          </div>
          <button className="md:hidden text-[#1C1C1C]" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-white px-6 pb-5 pt-2 flex flex-col gap-4 border-t border-[#E5E7EB] text-sm font-medium text-[#4B5563]">
            <a href="#nosotros" onClick={() => setMenuOpen(false)}>Nosotros</a>
            <a href="#servicios" onClick={() => setMenuOpen(false)}>Servicios</a>
            <a href="#cobertura" onClick={() => setMenuOpen(false)}>Cobertura</a>
            <a href="#contacto" onClick={() => setMenuOpen(false)}>Contacto</a>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" aria-label="Consultar por WhatsApp" className="bg-green text-white px-4 py-2 rounded-xl text-center font-semibold">
              Consultar ahora
            </a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="relative min-h-[88vh] flex items-center hero-bg">
        <div className="hero-overlay absolute inset-0" />
        <div className="relative max-w-6xl mx-auto px-6 py-24 w-full">
          <div className="max-w-2xl">
            <p className="text-white/60 text-xs tracking-[0.35em] uppercase font-medium mb-5">
              Estudio Jurídico · Lebu, Provincia de Arauco
            </p>
            <h1 className="font-playfair text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              Asesoría legal con<br />
              <span className="italic" style={{color:"#8BC34A"}}>raíces en Lebu.</span>
            </h1>
            <div className="divider mb-7" />
            <p className="text-white/70 text-lg leading-relaxed font-light mb-10 max-w-xl">
              Derecho Civil y de Familia para personas y empresas de la Provincia de Arauco,
              con atención cercana y compromiso real con la región.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green text-white px-8 py-4 rounded-xl font-semibold text-base hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                aria-label="Consultar por WhatsApp"
              >
                <MessageCircle size={18} /> Consultar por WhatsApp
              </a>
              <a
                href="#servicios"
                className="border border-white/40 text-white px-8 py-4 rounded-xl font-medium text-base hover:border-white transition-colors flex items-center justify-center gap-2"
              >
                Ver servicios <ChevronRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* NOSOTROS */}
      <section id="nosotros" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-green-accent text-xs tracking-[0.3em] uppercase font-medium mb-3">El estudio</p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-5 leading-tight">
              Abogacía con <span className="italic text-green">raíces en Lebu</span>
            </h2>
            <div className="divider mb-7" />
            <p className="text-gray leading-relaxed mb-5">
              El estudio jurídico de Aníbal Molina Flores nace con el objetivo de brindar asesoría legal de calidad
              a personas naturales, familias y pequeños emprendedores de la Provincia de Arauco — una zona
              que históricamente ha tenido acceso limitado a servicios jurídicos de primer nivel.
            </p>
            <p className="text-gray leading-relaxed mb-8">
              Aníbal combina el conocimiento técnico del derecho con un trato cercano y directo,
              adaptado a la realidad y contexto de sus clientes en la región.
            </p>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green text-white px-7 py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity"
                aria-label="Consultar por WhatsApp"
              >
                <MessageCircle size={16} /> Hablar con Aníbal Molina
            </a>
          </div>

          {/* Foto + cita */}
          <div className="bg-gray-light rounded-2xl overflow-hidden border border-[#E5E7EB]">
            <img loading="lazy"
              src="/images/anibal.webp"
              alt="Aníbal Molina Flores, Abogado"
              className="w-full h-64 object-cover object-top rounded-t-2xl"
            />
            <div className="p-8">
              <p className="font-playfair text-xl italic text-[#1C1C1C] leading-relaxed mb-5">
                "Cada caso merece atención personalizada. En Arauco eso no es un slogan — es la única forma de trabajar."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-1 h-10 bg-green rounded" />
                <div>
                  <p className="font-semibold text-sm text-[#1C1C1C]">Aníbal Molina Flores</p>
                  <p className="text-xs text-gray">Abogado · Derecho Civil y de Familia</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="py-20 px-6 bg-gray-light">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-green-accent text-xs tracking-[0.3em] uppercase font-medium mb-3">Áreas de práctica</p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-4">Servicios Legales</h2>
            <div className="divider mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {areas.map((a) => {
              const Icon = a.icon;
              return (
                <a
                  key={a.title}
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white rounded-2xl p-7 card-hover border border-[#E5E7EB] group"
                  aria-label={`Consultar sobre ${a.title}`}
                >
                  <div className="w-10 h-10 rounded-lg bg-green-light flex items-center justify-center mb-4 group-hover:bg-green transition-colors">
                    <Icon size={20} className="text-green group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-semibold text-base text-[#1C1C1C] mb-2 group-hover:text-green transition-colors">{a.title}</h3>
                  <p className="text-gray text-sm leading-relaxed mb-4">{a.desc}</p>
                  <span className="text-green text-xs font-semibold uppercase tracking-wide flex items-center gap-1">
                    Consultar <ChevronRight size={13} />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* COBERTURA */}
      <section id="cobertura" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-green-accent text-xs tracking-[0.3em] uppercase font-medium mb-3">Dónde trabajamos</p>
            <h2 className="font-playfair text-4xl font-bold text-[#1C1C1C] mb-5 leading-tight">
              Arraigados en la<br /><span className="italic text-green">Provincia de Arauco</span>
            </h2>
            <div className="divider mb-7" />
            <p className="text-gray leading-relaxed mb-8">
              Atendemos presencialmente y de forma remota a clientes de toda la provincia.
              Conocemos el territorio, sus instituciones y sus tribunales.
            </p>
            <div className="flex flex-wrap gap-2">
              {comunas.map((c) => (
                <span key={c} className="bg-green-light text-green text-sm font-medium px-4 py-2 rounded-full border border-green/20">
                  {c}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-gray-light rounded-2xl border border-[#E5E7EB]">
            <div className="p-8">
              <p className="font-playfair text-xl font-bold text-[#1C1C1C] mb-1">Oficina en Lebu</p>
              <p className="text-xs text-gray uppercase tracking-widest mb-6">Provincia de Arauco · Región del Biobío</p>
              <div className="flex flex-col gap-3 mb-6">
                <p className="text-gray text-sm flex items-center gap-2"><MapPin size={15} className="text-green shrink-0" /> Víctor Domingo Silva 09, Lebu</p>
                <p className="text-gray text-sm flex items-center gap-2"><Phone size={15} className="text-green shrink-0" /> {PHONE}</p>
                <p className="text-gray text-sm flex items-center gap-2"><Clock size={15} className="text-green shrink-0" /> Lun–Vie 09:00–18:00 · Sáb 09:00–14:00</p>
              </div>
              <div className="border-t border-[#E5E7EB] pt-6">
                <p className="text-xs text-gray mb-4">También atendemos por videollamada para clientes de comunas más alejadas.</p>
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green text-white px-6 py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity"
                  aria-label="Consultar por WhatsApp"
                >
                  <MessageCircle size={15} /> Agendar consulta
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section id="contacto" className="bg-green py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-white/60 text-xs tracking-[0.35em] uppercase font-medium mb-4">¿Tienes una consulta?</p>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
            Hablemos sobre tu caso
          </h2>
          <div className="w-12 h-0.5 bg-white/30 mx-auto mb-7" />
          <p className="text-white/70 text-lg font-light mb-10 max-w-xl mx-auto leading-relaxed">
            La primera consulta es sin costo. Cuéntanos tu situación y te orientamos con honestidad sobre los pasos a seguir.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-green px-8 py-4 rounded-xl font-bold text-base hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              aria-label="Consultar por WhatsApp"
            >
              <MessageCircle size={18} /> Escribir por WhatsApp
            </a>
            <a
              href={`tel:${PHONE.replace(/\s/g,"")}`}
              className="border border-white/40 text-white px-8 py-4 rounded-xl font-medium text-base hover:border-white transition-colors flex items-center justify-center gap-2"
              aria-label="Llamar a Aníbal Molina Flores"
            >
              <Phone size={18} /> Llamar ahora
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1C1C1C] py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <p className="font-playfair text-lg font-bold text-white">Aníbal Molina Flores</p>
            <p className="text-white/40 text-xs mt-1">Abogado · Derecho Civil y de Familia · Provincia de Arauco</p>
          </div>
          <p className="text-white/30 text-xs text-center">
            © {new Date().getFullYear()} Aníbal Molina Flores, Abogado. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
