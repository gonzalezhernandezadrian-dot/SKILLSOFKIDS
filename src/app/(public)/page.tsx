"use client";

import { useState } from "react";
import Link from "next/link";
import {
    ArrowRight,
    Lightbulb,
    HeartHandshake,
    Brain,
    Users,
    Briefcase,
    Target,
    Rocket,
    Instagram,
    Facebook,
    Twitter,
    Mail,
    MapPin,
    Phone,
    Code,
    Bot,
    Download,
    School,
    BookOpen,
    Send,
    ChevronRight,
    Star,
    Layers,
    Smile
} from "lucide-react";

export default function LandingPage() {
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
    const [schoolStatus, setSchoolStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
    const [errorMsg, setErrorMsg] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("submitting");

        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            activity: formData.get('activity'),
            message: formData.get('message'),
            type: 'parent'
        };

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (res.ok) {
                setStatus("success");
            } else {
                const errorData = await res.json();
                setErrorMsg(errorData.error || "Error desconocido");
                setStatus("error");
            }
        } catch (err) {
            setErrorMsg("Error de conexión");
            setStatus("error");
        }
    };

    const handleSchoolSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSchoolStatus("submitting");

        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get('name'),
            school: formData.get('school'),
            email: formData.get('email'),
            message: formData.get('message'),
            type: 'school'
        };

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (res.ok) {
                setSchoolStatus("success");
            } else {
                const errorData = await res.json();
                setErrorMsg(errorData.error || "Error desconocido");
                setSchoolStatus("error");
            }
        } catch (err) {
            setErrorMsg("Error de conexión");
            setSchoolStatus("error");
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 flex flex-col">
            {/* Navigation */}
            <nav className="fixed w-full z-50 top-0 transition-all duration-300 bg-white/80 backdrop-blur-md border-b border-slate-200/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-200">
                            S
                        </div>
                        <span className="font-bold text-xl tracking-tight text-slate-900">
                            Skills of Kids
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link
                            href="/login"
                            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors hidden sm:block"
                        >
                            Iniciar Sesión
                        </Link>
                        <Link
                            href="/registro"
                            className="text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 px-5 py-2.5 rounded-full transition-all hover:scale-105 active:scale-95 shadow-md"
                        >
                            Unete Ahora
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-grow">

                {/* 1. Hero Section (Redesigned) */}
                <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-slate-50 pt-20">
                    {/* Decorative Background Elements */}
                    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-sky-200/40 to-indigo-200/40 blur-[120px] rounded-full mix-blend-multiply" />
                    </div>

                    {/* Floating Tech Icons (Decorative) */}
                    <div className="absolute top-1/4 left-1/4 animate-bounce text-indigo-400 hidden lg:block opacity-60" style={{ animationDuration: '4s' }}>
                        <Code size={48} strokeWidth={1.5} />
                    </div>
                    <div className="absolute bottom-1/4 right-1/4 animate-bounce text-orange-400 hidden lg:block opacity-60" style={{ animationDuration: '5s', animationDelay: '1s' }}>
                        <Bot size={56} strokeWidth={1.5} />
                    </div>
                    <div className="absolute top-1/3 right-1/3 animate-pulse text-rose-400 hidden md:block opacity-60" style={{ animationDuration: '3s' }}>
                        <Lightbulb size={40} strokeWidth={1.5} />
                    </div>
                    <div className="absolute bottom-1/3 left-1/3 animate-pulse text-emerald-400 hidden md:block opacity-60" style={{ animationDuration: '4s', animationDelay: '2s' }}>
                        <Rocket size={40} strokeWidth={1.5} />
                    </div>

                    <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">

                        {/* Extracted Logo Integration */}
                        <div className="mb-10 animate-fade-in-up">
                            <img
                                src="https://static.readdy.ai/image/237264cd9ee7935f0f836b4b5eb76e40/828f12b6a565bbb1844d70d043134a6a.jpeg"
                                alt="Skills of Kids Logo"
                                className="w-56 md:w-72 mx-auto mix-blend-multiply rounded-2xl shadow-sm drop-shadow-xl"
                            />
                        </div>

                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 text-balance text-slate-900 drop-shadow-sm">
                            Skills of Kids
                        </h1>

                        <p className="text-xl md:text-3xl text-slate-600 font-light max-w-3xl mx-auto mb-12 text-balance leading-relaxed">
                            Desarrollando las habilidades del futuro
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
                            <Link
                                href="#contacto"
                                className="group flex items-center justify-center gap-3 w-full sm:w-auto px-10 py-5 text-lg font-bold text-white bg-gradient-to-r from-orange-400 via-rose-400 to-pink-500 rounded-full shadow-xl shadow-orange-200 hover:shadow-2xl hover:shadow-rose-300 hover:scale-[1.02] transition-all duration-300"
                            >
                                SOLICITAR INFORMACIÓN
                                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link
                                href="/dossier"
                                className="group flex items-center justify-center gap-3 w-full sm:w-auto px-10 py-5 text-lg font-bold text-slate-700 bg-white border-2 border-slate-200 rounded-full hover:border-indigo-400 hover:text-indigo-600 transition-all duration-300"
                            >
                                <Download className="w-6 h-6" />
                                DESCARGAR DOSSIER
                            </Link>
                        </div>
                    </div>
                </section>

                {/* 2. Metodología Section */}
                <section id="metodologia" className="py-24 bg-white relative">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-sm font-bold tracking-wide uppercase mb-4 border border-indigo-100 shadow-sm">
                                <Lightbulb className="w-4 h-4" />
                                Base de nuestro proyecto
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">Nuestra Metodología</h2>
                            <p className="text-slate-600 max-w-3xl mx-auto text-xl leading-relaxed">
                                No solo enseñamos conceptos, <strong className="text-indigo-600 text-balance">forjamos el carácter</strong>. Descubre los pilares fundamentales de nuestra educación para preparar a tus hijos para el mundo real.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <MethodologyCard
                                icon={<Lightbulb className="w-7 h-7 text-amber-500" />}
                                title="Aprendizaje Práctico"
                                description="Menos teoría aburrida y más acción. Aprendemos haciendo a través de retos y proyectos reales de la vida cotidiana."
                                bgColor="bg-amber-50"
                                iconBg="bg-amber-100"
                                hoverBorder="hover:border-amber-200"
                            />
                            <MethodologyCard
                                icon={<HeartHandshake className="w-7 h-7 text-rose-500" />}
                                title="Valores y Ética"
                                description="Inculcamos el respeto, la empatía y la responsabilidad desde el primer día, formando buenas personas para el mañana."
                                bgColor="bg-rose-50"
                                iconBg="bg-rose-100"
                                hoverBorder="hover:border-rose-200"
                            />
                            <MethodologyCard
                                icon={<Brain className="w-7 h-7 text-indigo-500" />}
                                title="Pensamiento Crítico"
                                description="Enseñamos a los niños a cuestionar, analizar y tomar sus propias decisiones de forma independiente."
                                bgColor="bg-indigo-50"
                                iconBg="bg-indigo-100"
                                hoverBorder="hover:border-indigo-200"
                            />
                            <MethodologyCard
                                icon={<Users className="w-7 h-7 text-emerald-500" />}
                                title="Trabajo en Equipo"
                                description="Fomentamos la colaboración y el liderazgo compartido, habilidades esenciales para su desarrollo social y profesional."
                                bgColor="bg-emerald-50"
                                iconBg="bg-emerald-100"
                                hoverBorder="hover:border-emerald-200"
                            />
                        </div>
                    </div>
                </section>

                {/* 3. Zona "Skills of CEO" */}
                <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-indigo-500/20 to-purple-600/5 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-blue-500/20 to-emerald-500/5 rounded-full blur-3xl" />

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div className="space-y-8">
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-indigo-300 text-sm font-semibold tracking-wide uppercase">
                                    <Briefcase className="w-4 h-4" />
                                    Programa Estrella
                                </div>
                                <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-500">Skills of CEO</span>
                                </h2>
                                <p className="text-xl text-slate-300 leading-relaxed">
                                    Los grandes líderes del mañana se preparan hoy. Nuestro programa más exclusivo adapta conceptos de alta dirección a edades tempranas.
                                </p>
                                <ul className="space-y-4 text-slate-300">
                                    <li className="flex items-start gap-3">
                                        <Target className="w-6 h-6 text-indigo-400 shrink-0" />
                                        <span><strong>Toma de Decisiones:</strong> Aprenden a evaluar riesgos y beneficios antes de actuar.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Users className="w-6 h-6 text-indigo-400 shrink-0" />
                                        <span><strong>Liderazgo y Oratoria:</strong> Pierden el miedo escénico y aprenden a inspirar a los demás.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Rocket className="w-6 h-6 text-indigo-400 shrink-0" />
                                        <span><strong>Emprendimiento Infantil:</strong> Detectan problemas en su entorno y diseñan soluciones creativas.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Star className="w-6 h-6 text-yellow-400 shrink-0" />
                                        <div className="space-y-1">
                                            <p><strong>Ferias de Emprendimiento:</strong> Organizamos una feria en el propio centro y una gran <strong>Feria Intercentros</strong> anual para presentar proyectos.</p>
                                        </div>
                                    </li>
                                </ul>
                                <div className="pt-4">
                                    <Link
                                        href="#contacto"
                                        className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-slate-900 bg-white rounded-full shadow-xl hover:scale-105 transition-transform"
                                    >
                                        Solicitar Info de CEO
                                    </Link>
                                </div>
                            </div>

                            <div className="relative">
                                <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative group border-4 border-white/10">
                                    <img
                                        src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1500&auto=format&fit=crop"
                                        alt="Niños haciendo un pitch de negocios"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/60 via-transparent to-transparent opacity-60"></div>
                                    <div className="absolute bottom-0 left-0 right-0 p-8">
                                        <p className="text-lg font-bold text-white flex items-center gap-2">
                                            <Star className="text-yellow-400 fill-yellow-400 w-5 h-5" />
                                            Pitch Day: Presentando ideas al mundo
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3.5 Programas Educativos (NEW SECTION) */}
                <section id="programas" className="py-24 bg-white relative overflow-hidden">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-20">
                            <span className="text-indigo-600 font-bold uppercase tracking-widest text-sm italic mb-4 block">Formación Especializada</span>
                            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Programas Educativos</h2>
                            <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
                                Actividades diseñadas pedagógicamente para maximizar el desarrollo cognitivo y creativo.
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-16">
                            <div className="space-y-12">
                                <EducationalModule
                                    title="Robótica & Programación"
                                    age="3 - 17 años"
                                    description="Fomentamos el pensamiento lógico y computacional."
                                    activities={[
                                        "Construcción de prototipos con LEGO Education.",
                                        "Programación por bloques y Python para mayores.",
                                        "Retos de automatización y sensores inteligentes."
                                    ]}
                                    image="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop"
                                />
                                <EducationalModule
                                    title="Ajedrez Estratégico"
                                    age="5 - 17 años"
                                    description="Mejora la concentración y la toma de decisiones."
                                    activities={[
                                        "Tácticas de apertura y finales complejos.",
                                        "Análisis de partidas históricas.",
                                        "Simultáneas y torneos internos mensuales."
                                    ]}
                                    image="https://images.unsplash.com/photo-1586165368502-1bad197a6461?q=80&w=1516&auto=format&fit=crop"
                                />
                            </div>
                            <div className="space-y-12 lg:mt-24">
                                <EducationalModule
                                    title="Arte & Creatividad"
                                    age="3 - 14 años"
                                    description="Laboratorio de experimentación visual y táctil."
                                    activities={[
                                        "Técnicas mixtas y escultura con materiales reciclados.",
                                        "Estudio del color y expresión emocional.",
                                        "Exposiciones colectivas de fin de trimestre."
                                    ]}
                                    image="https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1471&auto=format&fit=crop"
                                />
                                <EducationalModule
                                    title="Diseño de Videojuegos"
                                    age="8 - 17 años"
                                    description="Del consumo pasivo a la creación digital activa."
                                    activities={[
                                        "Diseño de niveles y mecánicas de juego.",
                                        "Creación de personajes y narrativa digital.",
                                        "Lanzamiento de prototipos funcionales."
                                    ]}
                                    image="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1470&auto=format&fit=crop"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* 4. Catálogo de Actividades */}
                <section className="py-24 bg-slate-50 relative">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 border-b-4 border-indigo-500 inline-block pb-2">Catálogo de Extraescolares</h2>
                            <p className="text-slate-600 max-w-2xl mx-auto text-lg mt-6">
                                Descubre todas las opciones disponibles agrupadas por áreas de interés. Diseñadas para potenciar el talento de cada niño.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {/* Tecnología e Innovación */}
                            <ActivityCard
                                level="Tecnología e Innovación"
                                age="A partir de 3 años"
                                color="from-blue-400 to-indigo-600"
                                activities={[
                                    "Robótica y Programación",
                                    "Diseño de Videojuegos",
                                    "Ciberseguridad básica"
                                ]}
                                featured={true}
                                image="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1470&auto=format&fit=crop"
                            />

                            {/* Arte y Expresión */}
                            <ActivityCard
                                level="Arte y Expresión"
                                age="A partir de 3 años"
                                color="from-pink-400 to-rose-600"
                                activities={[
                                    "Arte y Creatividad",
                                    "Baile Moderno",
                                    "Psicomotricidad"
                                ]}
                                image="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1444&auto=format&fit=crop"
                            />

                            {/* Lógica y Liderazgo */}
                            <ActivityCard
                                level="Lógica y Liderazgo"
                                age="A partir de 3 años"
                                color="from-amber-400 to-orange-600"
                                activities={[
                                    "Skills of CEO",
                                    "Ajedrez Estratégico",
                                    "Matemáticas Divertidas"
                                ]}
                                image="https://images.unsplash.com/photo-1511629091441-ee46146481b6?q=80&w=1470&auto=format&fit=crop"
                            />
                        </div>

                        <div className="mt-16 text-center">
                            <Link
                                href="#contacto"
                                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-slate-900 rounded-full shadow-lg hover:bg-slate-800 hover:-translate-y-1 transition-all duration-300"
                            >
                                Consultar Disponibilidad
                            </Link>
                        </div>
                    </div>
                </section>

                {/* 5. Contacto para Colegios */}
                <section id="colegios" className="py-24 bg-slate-900 border-t border-slate-800 relative">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="bg-indigo-600 rounded-[3rem] p-12 lg:p-20 overflow-hidden relative">
                            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                            <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                                <div>
                                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-indigo-100 text-xs font-bold uppercase mb-6">
                                        <School className="w-4 h-4" />
                                        Para Instituciones
                                    </div>
                                    <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
                                        ¿Quieres llevar "Skills of Kids" a tu colegio?
                                    </h2>
                                    <p className="text-xl text-indigo-100 mb-10 leading-relaxed font-light">
                                        Adaptamos nuestros proyectos a la jornada escolar o como extraescolares exclusivas. Solicita una propuesta personalizada.
                                    </p>
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-4 text-white font-medium">
                                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                                                <Mail size={18} />
                                            </div>
                                            skillsofkidsofficial@gmail.com
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl">
                                    {schoolStatus === "success" ? (
                                        <div className="text-center py-12 space-y-4">
                                            <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                                <Star className="w-10 h-10 fill-indigo-600" />
                                            </div>
                                            <h3 className="text-2xl font-bold text-slate-900">¡Propuesta Solicitada!</h3>
                                            <p className="text-slate-500">Hemos recibido tu interés. Nuestro equipo de expansión se pondrá en contacto contigo muy pronto.</p>
                                            <button onClick={() => setSchoolStatus("idle")} className="text-indigo-600 font-bold hover:underline">Volver a enviar</button>
                                        </div>
                                    ) : (
                                        <form className="space-y-5" onSubmit={handleSchoolSubmit}>
                                            <div className="grid sm:grid-cols-2 gap-5">
                                                <input name="name" required type="text" placeholder="Tu Nombre" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 focus:outline-none focus:border-indigo-500 transition-colors text-slate-900" />
                                                <input name="school" required type="text" placeholder="Nombre del Colegio" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 focus:outline-none focus:border-indigo-500 transition-colors text-slate-900" />
                                            </div>
                                            <input name="email" required type="email" placeholder="Email de contacto" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 focus:outline-none focus:border-indigo-500 transition-colors text-slate-900" />
                                            <textarea name="message" required rows={4} placeholder="Cuéntanos qué necesitas..." className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 focus:outline-none focus:border-indigo-500 transition-colors text-slate-900"></textarea>
                                            <button
                                                disabled={schoolStatus === "submitting"}
                                                type="submit"
                                                className="w-full bg-indigo-600 hover:bg-slate-900 text-white font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
                                            >
                                                {schoolStatus === "submitting" ? "Enviando..." : "Enviar Propuesta"} <Send size={18} />
                                            </button>
                                            {schoolStatus === "error" && (
                                                <p className="text-red-500 text-xs text-center mt-2 group-hover:block transition-all bg-red-50 p-2 rounded-lg border border-red-100 italic">
                                                    <strong>Fallo:</strong> {errorMsg}
                                                </p>
                                            )}
                                        </form>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 6. Formulario General / Padres (NEW SECTION) */}
                <section id="contacto" className="py-24 bg-white relative">
                    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 text-orange-600 rounded-full text-xs font-bold uppercase mb-6">
                            <Smile className="w-4 h-4" />
                            Contacto para Familias
                        </div>
                        <h2 className="text-4xl font-black text-slate-900 mb-6">Solicita Información</h2>
                        <p className="text-slate-500 text-lg mb-12">
                            Resuelve tus dudas sobre actividades, horarios o centros disponibles. ¡Te responderemos en menos de 24 horas!
                        </p>

                        <div className="bg-slate-50 p-8 md:p-12 rounded-[3rem] border border-slate-100 text-left">
                            {status === "success" ? (
                                <div className="text-center py-12 space-y-4">
                                    <div className="w-20 h-20 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <Smile className="w-10 h-10" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900">¡Mensaje Recibido!</h3>
                                    <p className="text-slate-500 pb-4">Gracias por contactar con Skills of Kids. Te responderemos al email proporcionado en muy poco tiempo.</p>
                                    <button onClick={() => setStatus("idle")} className="px-8 py-3 bg-white border border-slate-200 rounded-full text-indigo-600 font-bold hover:bg-slate-50 transition-colors shadow-sm">
                                        Enviar otra consulta
                                    </button>
                                </div>
                            ) : (
                                <form className="space-y-6" onSubmit={handleSubmit}>
                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Nombre Completo</label>
                                            <input name="name" required type="text" placeholder="Nombre y apellidos" className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 focus:outline-none focus:border-orange-400 transition-colors text-slate-900" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Teléfono</label>
                                            <input name="phone" required type="tel" placeholder="Tu número de móvil" className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 focus:outline-none focus:border-orange-400 transition-colors text-slate-900" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Email</label>
                                        <input name="email" required type="email" placeholder="ejemplo@correo.com" className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 focus:outline-none focus:border-orange-400 transition-colors text-slate-900" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Actividad de Interés</label>
                                        <select name="activity" required title="Actividad de interés" className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 focus:outline-none focus:border-orange-400 transition-colors text-slate-900">
                                            <option>Skills of CEO</option>
                                            <option>Robótica y Programación</option>
                                            <option>Ajedrez Estratégico</option>
                                            <option>Otras actividades</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1">Mensaje</label>
                                        <textarea name="message" required rows={4} placeholder="Escribe aquí tu consulta..." className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 focus:outline-none focus:border-orange-400 transition-colors text-slate-900"></textarea>
                                    </div>
                                    <button
                                        disabled={status === "submitting"}
                                        type="submit"
                                        className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-5 rounded-2xl transition-all shadow-xl shadow-orange-200 flex items-center justify-center gap-2 disabled:opacity-50"
                                    >
                                        {status === "submitting" ? "Enviando..." : "Enviar Consulta"} <Send size={20} />
                                    </button>
                                    {status === "error" && (
                                        <p className="text-red-500 text-xs text-center mt-2 bg-red-50 p-2 rounded-lg border border-red-100 italic">
                                            <strong>Error:</strong> {errorMsg}
                                        </p>
                                    )}
                                </form>
                            )}
                        </div>
                    </div>
                </section>

            </main>

            {/* 5. Footer */}
            <footer className="bg-slate-950 text-slate-300 py-16 border-t border-slate-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-slate-800 pb-12">
                        <div className="col-span-1 md:col-span-1">
                            <div className="flex items-center gap-2 mb-6">
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                                    S
                                </div>
                                <span className="font-bold text-xl text-white">
                                    Skills of Kids
                                </span>
                            </div>
                            <p className="text-slate-400 text-sm leading-relaxed mb-6">
                                Redefiniendo la educación extracular. Preparamos a las nuevas generaciones para los retos del mundo real.
                            </p>
                            <div className="flex items-center gap-4">
                                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-500 hover:text-white transition-colors">
                                    <Instagram className="w-5 h-5" />
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-500 hover:text-white transition-colors">
                                    <Facebook className="w-5 h-5" />
                                </a>
                                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-500 hover:text-white transition-colors">
                                    <Twitter className="w-5 h-5" />
                                </a>
                            </div>
                        </div>

                        <div>
                            <h4 className="text-white font-semibold mb-6">Plataforma</h4>
                            <ul className="space-y-4 text-sm">
                                <li><Link href="#metodologia" className="hover:text-white transition-colors">Metodología</Link></li>
                                <li><Link href="#programas" className="hover:text-white transition-colors">Programas Educativos</Link></li>
                                <li><Link href="/dossier" className="hover:text-white transition-colors">Dossier PDF</Link></li>
                                <li><Link href="#colegios" className="hover:text-white transition-colors">Sección Colegios</Link></li>
                                <li><Link href="/login" className="hover:text-white transition-colors">Acceso Padres</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-white font-semibold mb-6">Legal</h4>
                            <ul className="space-y-4 text-sm">
                                <li><Link href="#" className="hover:text-white transition-colors">Aviso Legal</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors">Política de Privacidad</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors">Términos y Condiciones</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors">Política de Cookies</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-white font-semibold mb-6">Contacto</h4>
                            <ul className="space-y-4 text-sm">
                                <li className="flex items-start gap-3">
                                    <MapPin className="w-5 h-5 text-indigo-400 shrink-0" />
                                    <span>C/ Malva 1, <br />46980, Paterna (Valencia)</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Phone className="w-5 h-5 text-indigo-400 shrink-0" />
                                    <span>+34 633 886 517</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <Mail className="w-5 h-5 text-indigo-400 shrink-0" />
                                    <span>skillsofkidsofficial@gmail.com</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row items-center justify-between text-sm text-slate-500">
                        <p>&copy; {new Date().getFullYear()} Skills of Kids. Todos los derechos reservados.</p>
                        <p className="mt-2 md:mt-0">Diseñado con ❤️ para las familias futuras.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}

// Subcomponents

function MethodologyCard({
    icon,
    title,
    description,
    bgColor,
    iconBg,
    hoverBorder
}: {
    icon: React.ReactNode,
    title: string,
    description: string,
    bgColor: string,
    iconBg: string,
    hoverBorder: string
}) {
    return (
        <div className={`p-8 rounded-3xl bg-white border-2 border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 ${hoverBorder}`}>
            <div className={`w-14 h-14 rounded-2xl ${iconBg} flex items-center justify-center mb-6 shadow-inner`}>
                {icon}
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900">{title}</h3>
            <p className="text-slate-600 leading-relaxed text-sm">
                {description}
            </p>
        </div>
    )
}

function ActivityCard({
    level,
    age,
    activities,
    color,
    featured = false,
    image
}: {
    level: string;
    age: string;
    activities: string[];
    color: string;
    featured?: boolean;
    image: string;
}) {
    return (
        <div className={`relative bg-white rounded-3xl p-8 border ${featured ? 'border-blue-500 shadow-2xl scale-105 z-10' : 'border-slate-100 shadow-lg'} transition-transform duration-300 flex flex-col h-full`}>
            {featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md">
                    Más Popular
                </div>
            )}

            <div className={`w-full h-2 rounded-full mb-6 bg-gradient-to-r ${color}`} />

            <h3 className="text-2xl font-bold text-slate-900 mb-1">{level}</h3>
            <p className="text-slate-500 font-medium mb-8 text-sm">{age}</p>

            <ul className="space-y-4 flex-grow mb-8">
                {activities.map((activity, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <div className={`mt-1 shrink-0 w-5 h-5 rounded-full flex items-center justify-center bg-indigo-50 text-indigo-600`}>
                            <CheckIcon />
                        </div>
                        <span className="text-slate-700">{activity}</span>
                    </li>
                ))}
            </ul>

            <div className="pt-6 border-t border-slate-100 mt-auto">
                <div className="w-full h-48 rounded-2xl bg-slate-100 overflow-hidden relative border border-slate-200">
                    <img src={image} className="w-full h-full object-cover" alt={level} />
                </div>
            </div>
        </div>
    )
}

function EducationalModule({ title, age, description, activities, image }: {
    title: string;
    age: string;
    description: string;
    activities: string[];
    image: string;
}) {
    return (
        <div className="group bg-slate-50 rounded-[2.5rem] p-8 hover:bg-white border-2 border-transparent hover:border-indigo-100 transition-all duration-300 shadow-sm hover:shadow-xl">
            <div className="flex flex-col md:flex-row gap-10">
                <div className="flex-1 space-y-6">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white">
                            <BookOpen size={20} />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
                    </div>
                    <div className="inline-block px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-indigo-600 tracking-wider">
                        EDAD: {age}
                    </div>
                    <p className="text-slate-600 font-medium">{description}</p>
                    <ul className="space-y-3">
                        {activities.map((act, i) => (
                            <li key={i} className="flex items-start gap-3 text-sm text-slate-500">
                                <ChevronRight className="w-4 h-4 text-indigo-400 mt-0.5" />
                                {act}
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="w-full md:w-64 h-64 rounded-[2rem] overflow-hidden shadow-lg border-4 border-white">
                    <img src={image} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-500" alt={title} />
                </div>
            </div>
        </div>
    )
}

function CheckIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
    )
}
