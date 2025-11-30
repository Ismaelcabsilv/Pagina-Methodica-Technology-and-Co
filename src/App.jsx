import { Routes, Route } from "react-router-dom";

import GlobalNav from "./components/GlobalNav";
import HeroSection from "./components/HeroSection";
import StatsStrip from "./components/StatsStrip";
import LogosStrip from "./components/LogosStrip";
import ServicesSection from "./components/ServicesSection";
import IndustriesSection from "./components/IndustriesSection";
import InsightsSection from "./components/InsightsSection";
import AboutSection from "./components/AboutSection";
import BookingSection from "./components/BookingSection";
import ContactFooter from "./components/ContactFooter";
import FloatingCTA from "./components/FloatingCTA";

// Páginas (conexiones)
import ServiciosPage from "./components/conexiones/servicios";
import DemoPage from "./components/conexiones/demo";
import ClientesPage from "./components/conexiones/clientes";
import ProyectosPage from "./components/conexiones/proyectos";
import TeamPage from "./components/conexiones/team";
import OficinasPage from "./components/conexiones/oficinas";
import CitaPage from "./components/conexiones/cita";

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <GlobalNav />
      <HeroSection />
      <StatsStrip />
      <LogosStrip />
      <ServicesSection />
      <IndustriesSection />
      <InsightsSection />
      <AboutSection />
      <BookingSection />
      <ContactFooter />
      <FloatingCTA />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      {/* Ya existe */}
      <Route path="/servicios" element={<ServiciosPage />} />

      {/* Ahora SÍ renderizan tus archivos reales */}
      <Route path="/demo" element={<DemoPage />} />
      <Route path="/clientes" element={<ClientesPage />} />
      <Route path="/proyectos" element={<ProyectosPage />} />
      <Route path="/team" element={<TeamPage />} />
      <Route path="/oficinas" element={<OficinasPage />} />
      <Route path="/cita" element={<CitaPage />} />
    </Routes>
  );
}
