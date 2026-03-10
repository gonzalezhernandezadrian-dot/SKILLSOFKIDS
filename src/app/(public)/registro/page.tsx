import { StudentRegistrationForm } from "@/components/StudentRegistrationForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
    title: "Inscripción de Alumnos | Skills of Kids",
    description: "Formulario de matrícula para nuevos alumnos en la plataforma Skills of Kids.",
};

export default function RegistroPage() {
    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans selection:bg-indigo-100 relative">
            {/* Elementos decorativos de fondo */}
            <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-indigo-900 to-slate-50 -z-10" />
            <div className="absolute top-20 left-10 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl -z-10" />
            <div className="absolute top-40 right-10 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl -z-10" />

            <div className="max-w-3xl mx-auto mb-8">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-indigo-200 hover:text-white transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Volver al inicio</span>
                </Link>
            </div>

            <div className="max-w-3xl mx-auto mb-8 text-center sm:text-left">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                    Únete a Skills of Kids
                </h1>
                <p className="text-indigo-100 text-lg max-w-xl">
                    Complete el siguiente formulario con los datos requeridos para formalizar la inscripción de su hijo/a en la plataforma.
                </p>
            </div>

            <StudentRegistrationForm />
        </div>
    );
}
