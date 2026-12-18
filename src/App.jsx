import React, { useState } from 'react';

export default function App() {
  // Reemplazá este número con el WhatsApp real (código de país + área + número)
  const WHATSAPP_NUMBER = "+5493489558201";

  const [formData, setFormData] = useState({
    nombre: '',
    tipoCliente: 'Industria / Fábrica',
    servicio: 'Estructuras metálicas y galpones',
    mensaje: ''
  });

  const servicios = [
    {
      titulo: "Estructuras Metálicas y Galpones",
      descripcion: "Diseño, fabricación y montaje de naves industriales, techos parabólicos, entrepisos y refuerzos estructurales de gran envergadura.",
      icono: "🏗️"
    },
    {
      titulo: "Corte, Plegado y Mecanizado",
      descripcion: "Procesamiento de chapas y perfiles a medida con alta precisión. Fabricación de piezas seriadas y componentes según plano.",
      icono: "⚙️"
    },
    {
      titulo: "Mantenimiento Industrial y Soldadura",
      descripcion: "Reparación de maquinaria, montaje de cañerías, paradas de planta y soldaduras especiales (MIG, TIG y electrodo revestido).",
      icono: "🔥"
    },
    {
      titulo: "Herrería de Obra y Portones",
      descripcion: "Frentes, rejas de seguridad, escaleras metálicas, cerramientos y portones corredizos o levadizos para comercios y hogares.",
      icono: "🚪"
    }
  ];

  const proyectos = [
    {
      titulo: "Nave Industrial 1.200 m²",
      categoria: "Estructuras",
      detalle: "Fabricación y montaje integral de estructura reticulada y cubierta."
    },
    {
      titulo: "Piezas Plegadas en Acero Inox",
      categoria: "Corte y Plegado",
      detalle: "Lote de 500 piezas a medida para línea de producción alimenticia."
    },
    {
      titulo: "Portón Corredizo Automatizado",
      categoria: "Herrería a Medida",
      detalle: "Estructura reforzada en chapa plegada con acabado anticorrosivo."
    }
  ];
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const texto = `Hola! Vengo desde la web.%0A*Nombre:* ${formData.nombre}%0A*Perfil:* ${formData.tipoCliente}%0A*Servicio de interés:* ${formData.servicio}%0A*Consulta:* ${formData.mensaje}`;
    window.open(`https://wa.me${WHATSAPP_NUMBER}?text=${texto}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 bg-slate-900 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center font-bold text-slate-900">
              M
            </div>
            <span className="font-extrabold text-xl tracking-wider uppercase">
              Metalúrgica <span className="text-amber-500">Pro</span>
            </span>
          </div>

          <nav className="hidden md:flex space-x-8 text-sm font-medium text-slate-300">
            <a href="#servicios" className="hover:text-amber-400 transition">Servicios</a>
            <a href="#clientes" className="hover:text-amber-400 transition">Sectores</a>
            <a href="#proyectos" className="hover:text-amber-400 transition">Trabajos</a>
            <a href="#contacto" className="hover:text-amber-400 transition">Contacto</a>
          </nav>

          <a
            href="#contacto"
            className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-sm px-4 py-2 rounded transition"
          >
            Cotizar Proyecto
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative bg-slate-900 text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:20px_20px]"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-block bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
              Precisión • Resistencia • Cumplimiento
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-6">
              Soluciones metalúrgicas integrales para la <span className="text-amber-500">industria y la construcción</span>.
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 mb-8 leading-relaxed">
              Desde grandes estructuras y mantenimiento en planta hasta trabajos de herrería a medida. Garantizamos calidad en cada soldadura y entrega en término.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contacto"
                className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-8 py-4 rounded-lg text-center transition shadow-lg"
              >
                Solicitar Presupuesto Sin Cargo
              </a>
              <a
                href="#servicios"
                className="border border-slate-600 hover:border-slate-400 text-white font-semibold px-8 py-4 rounded-lg text-center transition"
              >
                Ver Nuestros Servicios
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTORES / CLIENTES */}
      <section id="clientes" className="bg-slate-800 text-white py-10 border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="p-4 border-l-4 border-amber-500 bg-slate-900/50 rounded-r-lg">
              <h3 className="font-bold text-lg text-amber-400">Industrias y Fábricas</h3>
              <p className="text-sm text-slate-300 mt-1">Mantenimiento preventivo, piezas seriadas y montaje en planta.</p>
            </div>
            <div className="p-4 border-l-4 border-amber-500 bg-slate-900/50 rounded-r-lg">
              <h3 className="font-bold text-lg text-amber-400">Construcción y Obras</h3>
              <p className="text-sm text-slate-300 mt-1">Galpones, estructuras reticuladas, escaleras y herrería de obra.</p>
            </div>
            <div className="p-4 border-l-4 border-amber-500 bg-slate-900/50 rounded-r-lg">
              <h3 className="font-bold text-lg text-amber-400">Comercios y Particulares</h3>
              <p className="text-sm text-slate-300 mt-1">Portones, frentes, rejas y diseños metálicos personalizados.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Nuestros Servicios</h2>
          <p className="text-slate-600 mt-3 text-lg">
            Contamos con maquinaria propia y personal calificado para resolver proyectos de cualquier escala.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicios.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 hover:shadow-md hover:border-amber-400 transition"
            >
              <div className="text-4xl mb-4">{item.icono}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{item.titulo}</h3>
              <p className="text-slate-600 leading-relaxed">{item.descripcion}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROYECTOS REALIZADOS */}
      <section id="proyectos" className="bg-slate-200/70 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900">Trabajos Realizados</h2>
              <p className="text-slate-600 mt-2">Algunos ejemplos de nuestra capacidad técnica en taller y en obra.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {proyectos.map((proy, idx) => (
              <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-200">
                <div className="h-48 bg-slate-800 flex items-center justify-center text-slate-400 text-sm font-medium">
                  [Foto de {proy.titulo}]
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
                    {proy.categoria}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mt-1">{proy.titulo}</h3>
                  <p className="text-slate-600 text-sm mt-2">{proy.detalle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* POR QUÉ ELEGIRNOS */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-extrabold text-amber-500">100%</div>
              <div className="font-bold mt-1">Trabajos a Medida</div>
              <p className="text-sm text-slate-400 mt-1">Adaptados a tus planos y necesidades.</p>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-amber-500">Plazos</div>
              <div className="font-bold mt-1">Entrega Puntual</div>
              <p className="text-sm text-slate-400 mt-1">Compromiso real con los tiempos de obra.</p>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-amber-500">Calidad</div>
              <div className="font-bold mt-1">Materiales Certificados</div>
              <p className="text-sm text-slate-400 mt-1">Acero y consumibles de primera línea.</p>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-amber-500">Soporte</div>
              <div className="font-bold mt-1">Asesoramiento Técnico</div>
              <p className="text-sm text-slate-400 mt-1">Te ayudamos a optimizar costos y diseño.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACTO Y PRESUPUESTO */}
      <section id="contacto" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              ¿Tenés un proyecto en mente?
            </h2>
            <p className="text-slate-600 mt-4 text-lg leading-relaxed">
              Completá los datos y enviá tu consulta directo a nuestro WhatsApp técnico. Si tenés planos o medidas aproximadas, podés adjuntarlos en el chat.
            </p>
            <div className="mt-8 space-y-3 text-slate-700">
              <p><strong>📍 Taller:</strong> Parque Industrial / Dirección de la empresa</p>
              <p><strong>🕒 Horarios:</strong> Lunes a Viernes de 8:00 a 17:00 hs</p>
              <p><strong>✉️ Email:</strong> presupuestos@metalurgicapro.com</p>
            </div>
          </div>

          <form
            onSubmit={handleWhatsAppSubmit}
            className="bg-white p-8 rounded-xl shadow-md border border-slate-200 space-y-5"
          >
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Tu Nombre o Empresa</label>
              <input
                type="text"
                name="nombre"
                required
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Ej: Juan Pérez / Constructora Sur"
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Tipo de Cliente</label>
                <select
                  name="tipoCliente"
                  value={formData.tipoCliente}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg px-4 py-2.5 bg-white focus:outline-none focus:border-amber-500"
                >
                  <option>Industria / Fábrica</option>
                  <option>Construcción / Obra</option>
                  <option>Particular / Comercio</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1">Servicio Requerido</label>
                <select
                  name="servicio"
                  value={formData.servicio}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg px-4 py-2.5 bg-white focus:outline-none focus:border-amber-500"
                >
                  <option>Estructuras metálicas y galpones</option>
                  <option>Corte, plegado y mecanizado</option>
                  <option>Mantenimiento industrial y soldadura</option>
                  <option>Herrería de obra y portones</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Detalle del trabajo</label>
              <textarea
                name="mensaje"
                rows="3"
                required
                value={formData.mensaje}
                onChange={handleChange}
                placeholder="Contanos brevemente qué necesitás fabricar, reparar o cotizar..."
                className="w-full border border-slate-300 rounded-lg px-4 py-2.5 focus:outline-none focus:border-amber-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3.5 rounded-lg transition shadow"
            >
              Enviar Consulta por WhatsApp
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-8 text-center text-sm">
        <p>© {new Date().getFullYear()} Metalúrgica Pro. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
