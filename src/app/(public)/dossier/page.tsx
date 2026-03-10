"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
    Download,
    ArrowLeft,
    Rocket,
    Brain,
    Palette,
    Code,
    Calculator,
    Music,
    CheckCircle2,
    Briefcase,
    Target,
    Users,
    Lightbulb,
    Globe2,
    Move,
    Mail,
    Phone,
    MapPin,
    Send,
    ChevronRight,
    Star
} from "lucide-react";

export default function DossierPage() {
    const printRef = useRef<HTMLDivElement>(null);
    const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent">("idle");

    const handlePrint = () => {
        window.print();
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormStatus("sending");

        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            type: formData.get('perfil') === 'Colegio / Centro' ? 'school' : 'parent',
            message: formData.get('message'),
            phone: '',
            activity: 'Inquiry desde el Dossier'
        };

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (res.ok) setFormStatus("sent");
            else setFormStatus("idle");
        } catch (err) {
            setFormStatus("idle");
        }
    };

    const contactInfo = {
        phone: "633 886 517",
        address: "C/ Malva 1, Paterna (Valencia)",
        email: "skillsofkidsofficial@gmail.com"
    };

    return (
        <div className="min-h-screen bg-slate-100 font-sans print:bg-white pb-20">
            {/* Top Navigation - Hidden when printing */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 py-3 print:hidden">
                <div className="max-w-5xl mx-auto flex items-center justify-between">
                    <Link
                        href="/"
                        className="flex items-center gap-2 text-slate-600 hover:text-indigo-600 font-medium transition-colors"
                    >
                        <ArrowLeft size={18} />
                        <span>Volver a la Web</span>
                    </Link>
                    <button
                        onClick={handlePrint}
                        className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2 rounded-full font-bold hover:bg-indigo-600 transition-all shadow-lg hover:scale-105 active:scale-95"
                    >
                        <Download size={18} />
                        <span>Descargar Dossier (PDF)</span>
                    </button>
                </div>
            </nav>

            {/* Dossier Container - Optimized for A4 aspect ratio */}
            <div ref={printRef} className="mx-auto my-10 bg-white shadow-2xl print:shadow-none print:my-0 w-[210mm] min-h-[297mm] transition-all duration-500">

                {/* PAGE 1: PORTADA */}
                <section className="relative w-full h-[297mm] flex flex-col items-center justify-between p-20 bg-white overflow-hidden page-break-after-always">
                    {/* Background Accents */}
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-600 via-orange-400 to-rose-500" />
                    <div className="absolute top-20 right-[-10%] w-[500px] h-[500px] bg-slate-50 rounded-full blur-[100px]" />

                    <div className="w-full">
                        <img
                            src="https://static.readdy.ai/image/237264cd9ee7935f0f836b4b5eb76e40/828f12b6a565bbb1844d70d043134a6a.jpeg"
                            alt="Skills of Kids Logo"
                            className="w-48 mb-8"
                        />
                    </div>

                    <div className="w-full text-left space-y-6">
                        <div className="inline-block px-4 py-1 border border-indigo-200 text-indigo-600 rounded-full text-sm font-bold tracking-[0.2em] uppercase">
                            Catálogo de Proyectos 2025/26
                        </div>
                        <h1 className="text-[5.5rem] font-black text-slate-900 leading-[0.9] tracking-tight">
                            Habilidades <br />
                            del <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-400 font-serif italic">Futuro.</span>
                        </h1>
                        <p className="text-2xl text-slate-500 max-w-xl font-light leading-relaxed">
                            Formando líderes, creadores y pensadores críticos desde los 3 hasta los 17 años.
                        </p>
                    </div>

                    <div className="w-full grid grid-cols-3 gap-10 pt-20 border-t border-slate-100">
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Proyecto Especial</p>
                            <p className="text-slate-900 font-bold text-lg">Skills of CEO</p>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Ubicación</p>
                            <p className="text-slate-900 font-bold text-lg">Paterna, Valencia</p>
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Contacto</p>
                            <p className="text-slate-900 font-bold text-lg">{contactInfo.phone}</p>
                        </div>
                    </div>
                </section>

                {/* PAGE 2: METODOLOGÍA & SKILLS OF CEO */}
                <section className="relative w-full h-[297mm] p-16 flex flex-col bg-slate-50 page-break-after-always">
                    <div className="flex items-center justify-between mb-12">
                        <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">Skills of <span className="text-indigo-600">CEO</span></h2>
                        <span className="text-sm font-bold text-slate-400 tracking-[0.3em]">MÓDULO ESTRELLA</span>
                    </div>

                    <div className="grid grid-cols-12 gap-10 items-start">
                        <div className="col-span-12 mb-6">
                            <p className="text-xl text-slate-600 leading-relaxed font-light">
                                <strong className="text-indigo-600 font-bold">Skills of CEO</strong> es nuestro programa insignia. Diseñado para despertar el espíritu emprendedor, la capacidad de liderazgo y la resolución de problemas reales, adaptado a cada etapa de crecimiento.
                            </p>
                        </div>

                        <div className="col-span-5 space-y-4">
                            {[
                                { title: "Emprendimiento", icon: <Target className="text-indigo-600" size={20} />, desc: "Aprender a detectar necesidades y crear soluciones." },
                                { title: "Robótica Avanzada", icon: <Code className="text-indigo-600" size={20} />, desc: "Tecnología como herramienta de creación." },
                                { title: "Oratoria", icon: <Users className="text-indigo-600" size={20} />, desc: "Comunicar ideas con impacto y seguridad." },
                                { title: "Diseño (Design Thinking)", icon: <Palette className="text-indigo-600" size={20} />, desc: "Metodologías de innovación de Silicon Valley." },
                                { title: "Feria de Emprendimiento", icon: <Star className="text-amber-500" size={20} />, desc: "Eventos en cada colegio y una gran feria Intercentros." }
                            ].map((item, i) => (
                                <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                                    <div className="flex items-center gap-3 mb-2">
                                        {item.icon}
                                        <h4 className="font-bold text-slate-900">{item.title}</h4>
                                    </div>
                                    <p className="text-sm text-slate-500">{item.desc}</p>
                                </div>
                            ))}
                        </div>

                        <div className="col-span-7 space-y-6">
                            <div className="aspect-[16/10] bg-white rounded-[40px] overflow-hidden shadow-2xl border-4 border-white">
                                <img
                                    src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1500&auto=format&fit=crop"
                                    alt="Liderazgo infantil y Pitch"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="bg-indigo-600 text-white p-8 rounded-[40px] shadow-xl shadow-indigo-100">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="bg-white/20 p-3 rounded-2xl">
                                        <Brain className="text-white" size={24} />
                                    </div>
                                    <h4 className="text-xl font-bold italic">"Desde los 3 años"</h4>
                                </div>
                                <p className="text-indigo-100 leading-relaxed text-sm">
                                    Empezamos estimulando la curiosidad y la autonomía desde los niveles de infantil, evolucionando hacia proyectos empresariales reales en la etapa adolescente.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* PAGE 3: TECH & MENTAL PERFORMANCE */}
                <section className="relative w-full h-[297mm] p-16 flex flex-col bg-white page-break-after-always">
                    <div className="mb-16">
                        <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase mb-4">Tecnología & <span className="text-indigo-600">Estrategia</span></h2>
                        <div className="w-20 h-1 bg-indigo-600" />
                    </div>

                    <div className="grid grid-cols-2 gap-12">
                        {/* Robótica */}
                        <div className="group">
                            <div className="aspect-square bg-slate-100 rounded-[50px] overflow-hidden mb-8 shadow-inner">
                                <img
                                    src="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop"
                                    alt="Niños programando robot"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                            <h3 className="text-2xl font-bold mb-4">Robótica y Programación</h3>
                            <p className="text-slate-500 text-sm leading-relaxed">
                                No solo enseñamos código, enseñamos a resolver problemas complejos dividiéndolos en partes pequeñas. Trabajamos con LEGO Education y Arduino.
                            </p>
                        </div>

                        {/* Ajedrez */}
                        <div className="group pt-12">
                            <h3 className="text-2xl font-bold mb-4">Ajedrez Estratégico</h3>
                            <p className="text-slate-500 text-sm leading-relaxed mb-8">
                                Desarrollamos la paciencia, la anticipación y el control emocional. El ajedrez es el gimnasio perfecto para el cerebro analítico.
                            </p>
                            <div className="aspect-square bg-slate-100 rounded-[50px] overflow-hidden shadow-inner">
                                <img
                                    src="https://images.unsplash.com/photo-1586165368502-1bad197a6461?q=80&w=1516&auto=format&fit=crop"
                                    alt="Ajedrez profesional"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* PAGE 4: CREATIVIDAD & CIENCIAS */}
                <section className="relative w-full h-[297mm] p-16 flex flex-col bg-slate-50 page-break-after-always">
                    <div className="grid grid-cols-12 gap-10">
                        <div className="col-span-7 space-y-10">
                            <div className="bg-white p-10 rounded-[60px] shadow-sm border border-slate-100 border-b-8 border-b-orange-400">
                                <h3 className="text-3xl font-black mb-6">Matemáticas Divertidas</h3>
                                <p className="text-slate-600 leading-relaxed mb-6">
                                    Enseñamos a amar los números a través de la gamificación y el descubrimiento. Las matemáticas dejan de ser abstractas para convertirse en la herramienta clave para entender el mundo.
                                </p>
                                <div className="aspect-video bg-slate-100 rounded-3xl overflow-hidden">
                                    <img
                                        src="https://images.unsplash.com/photo-1509228468518-180dd482195b?q=80&w=1500&auto=format&fit=crop"
                                        alt="Matemáticas creativas"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                            <div className="bg-white p-10 rounded-[60px] shadow-sm border border-slate-100 border-b-8 border-b-indigo-600">
                                <h3 className="text-3xl font-black mb-6">Diseño de Videojuegos</h3>
                                <p className="text-slate-600 leading-relaxed">
                                    Aprenden diseño 3D, lógica de juegos y narrativa digital. Unimos el arte con la ingeniería en un solo proyecto.
                                </p>
                            </div>
                        </div>

                        <div className="col-span-5 flex flex-col justify-end">
                            <div className="bg-slate-900 text-white p-10 rounded-[60px] shadow-2xl">
                                <div className="w-16 h-16 bg-orange-400 rounded-2xl flex items-center justify-center mb-8">
                                    <Palette size={32} />
                                </div>
                                <h3 className="text-3xl font-black mb-6">Arte y Creatividad</h3>
                                <p className="text-slate-300 leading-relaxed text-sm mb-8">
                                    Fomentamos el pensamiento divergente. Experimentamos con materiales, luces y sombras para que cada niño encuentre su propia voz creativa.
                                </p>
                                <img
                                    src="https://images.unsplash.com/photo-1460661419201-fd4cecea8f82?q=80&w=1500&auto=format&fit=crop"
                                    className="w-full h-48 object-cover rounded-3xl opacity-80"
                                    alt="Arte realista"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* PAGE 5: MOVIMIENTO & ETAPAS TEMPRANAS */}
                <section className="relative w-full h-[297mm] p-16 flex flex-col bg-white page-break-after-always">
                    <div className="grid grid-cols-2 gap-10 h-full">
                        <div className="flex flex-col justify-between">
                            <div className="space-y-8">
                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-50 text-rose-600 rounded-full text-xs font-bold uppercase tracking-widest">
                                    Expresión Corporal
                                </div>
                                <h3 className="text-4xl font-black text-slate-900">Baile Moderno & Psicomotricidad</h3>
                                <p className="text-slate-500 leading-relaxed">
                                    Desarrollamos el control motor y el ritmo. La psicomotricidad es clave en los primeros años para el desarrollo neuronal, mientras que el baile moderno empodera y divierte a los más mayores.
                                </p>
                                <div className="aspect-[4/5] bg-slate-100 rounded-[50px] overflow-hidden">
                                    <img
                                        src="https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=1500&auto=format&fit=crop"
                                        alt="Baile para niños"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-10">
                            <div className="flex-1 bg-indigo-50 p-12 rounded-[60px] border border-indigo-100 flex flex-col justify-center">
                                <div className="w-16 h-16 bg-white text-indigo-600 rounded-2xl flex items-center justify-center mb-8 shadow-sm">
                                    <Globe2 size={32} />
                                </div>
                                <h3 className="text-3xl font-black text-slate-900 mb-6">Inglés Temprano</h3>
                                <p className="text-slate-600 leading-relaxed mb-6">
                                    Aprendizaje por inmersión. Convertimos el inglés en su segunda lengua nativa a través de experiencias significativas y juegos desde los 3 años.
                                </p>
                                <img
                                    src="https://images.unsplash.com/photo-1543269664-76bc3997d9ea?q=80&w=1500&auto=format&fit=crop"
                                    className="w-full h-64 object-cover rounded-3xl"
                                    alt="Inglés para niños"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* PAGE 6: CONTACT & FORM */}
                <section className="relative w-full h-[297mm] p-16 flex flex-col bg-slate-950 text-white">
                    <div className="flex-1 flex flex-col items-center justify-center text-center space-y-10 max-w-2xl mx-auto">
                        <h2 className="text-5xl font-black leading-tight">¿Deseas implementar estos proyectos?</h2>
                        <p className="text-xl text-slate-400 font-light">
                            Estamos preparados para trabajar con padres y colegios que quieran apostar por una educación diferencial.
                        </p>

                        {/* Realistic Contact Form */}
                        <div className="w-full bg-white/5 border border-white/10 p-10 rounded-[40px] text-left backdrop-blur-sm print:hidden">
                            {formStatus === "sent" ? (
                                <div className="text-center py-10 space-y-4">
                                    <div className="w-20 h-20 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle2 size={40} />
                                    </div>
                                    <h4 className="text-2xl font-bold">¡Mensaje enviado!</h4>
                                    <p className="text-slate-400 text-sm">Nos pondremos en contacto contigo muy pronto.</p>
                                    <button onClick={() => setFormStatus("idle")} className="text-indigo-400 font-bold text-sm underline mt-4">Enviar otro mensaje</button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Nombre</label>
                                            <input name="name" required type="text" className="w-full bg-white/10 border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors text-white" placeholder="Tu nombre" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Email</label>
                                            <input name="email" required type="email" className="w-full bg-white/10 border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors text-white" placeholder="tu@email.com" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Perfil</label>
                                        <select name="perfil" className="w-full bg-white/10 border-white/10 rounded-xl px-4 py-3 focus:outline-none text-white appearance-none">
                                            <option className="bg-slate-900" value="Padre / Madre">Padre / Madre</option>
                                            <option className="bg-slate-900" value="Colegio / Centro">Colegio / Centro</option>
                                            <option className="bg-slate-900" value="Otros">Otros</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-slate-500">Mensaje / Consulta</label>
                                        <textarea name="message" required rows={4} className="w-full bg-white/10 border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors text-white" placeholder="¿En qué podemos ayudarte?"></textarea>
                                    </div>
                                    <button type="submit" disabled={formStatus === "sending"} className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50">
                                        {formStatus === "sending" ? "Enviando..." : <>Enviar Solicitud <Send size={18} /></>}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-8 pt-10 border-t border-white/10 mt-20">
                        <div className="flex items-start gap-4">
                            <Phone className="text-indigo-400 shrink-0" size={24} />
                            <div>
                                <p className="text-xs font-bold uppercase text-slate-500 mb-1">Llámanos</p>
                                <p className="font-bold">{contactInfo.phone}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Mail className="text-indigo-400 shrink-0" size={24} />
                            <div>
                                <p className="text-xs font-bold uppercase text-slate-500 mb-1">Email</p>
                                <p className="font-bold text-sm truncate">{contactInfo.email}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <MapPin className="text-indigo-400 shrink-0" size={24} />
                            <div>
                                <p className="text-xs font-bold uppercase text-slate-500 mb-1">Domicilio</p>
                                <p className="font-bold text-sm">{contactInfo.address}</p>
                            </div>
                        </div>
                    </div>
                </section>

            </div>

            {/* Custom Styles for Professional PDF Layout */}
            <style jsx global>{`
                @media print {
                    @page {
                        margin: 0;
                        size: A4;
                    }
                    body {
                        margin: 0;
                        -webkit-print-color-adjust: exact;
                        background: white !important;
                    }
                    .page-break-after-always {
                        page-break-after: always;
                    }
                    /* Remove any web-specific decorations for cleaner print */
                    nav, .print-hidden {
                        display: none !important;
                    }
                    /* Force the container to be exactly the page size */
                    .w-[210mm] {
                        width: 210mm !important;
                        margin: 0 !important;
                        box-shadow: none !important;
                    }
                }
                
                /* Selection style */
                ::selection {
                    background: #6366f1;
                    color: white;
                }
            `}</style>
        </div>
    );
}
