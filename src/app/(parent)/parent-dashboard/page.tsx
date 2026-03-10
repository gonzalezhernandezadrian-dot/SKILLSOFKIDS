import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function ParentDashboardPage() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto space-y-8">

                <div className="flex items-center justify-between border-b pb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Área de Padres</h1>
                        <p className="text-slate-600 mt-1">Bienvenido a la gestión de actividades de tus hijos.</p>
                    </div>
                    <div>
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-indigo-200">
                            S
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 flex flex-col items-center justify-center text-center py-16">
                    <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-500 mb-6">
                        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">Conectando Plataforma de Alumnos...</h2>
                    <p className="text-slate-500 max-w-md mx-auto text-balance">
                        Esta área estará disponible próximamente para ver el progreso detallado de las extraescolares, retos superados y evolución mensual de tus hijos.
                    </p>
                    <Link
                        href="/"
                        className="mt-8 px-6 py-3 rounded-full font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                    >
                        Volver a Inicio
                    </Link>
                </div>
            </div>
        </div>
    )
}
