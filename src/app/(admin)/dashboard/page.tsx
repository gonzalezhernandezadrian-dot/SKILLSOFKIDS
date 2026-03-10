import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { CheckCircle2, XCircle, Clock, Search } from 'lucide-react'

export default async function AdminDashboardPage() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    // Verify Admin Role
    const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

    if (profile?.role !== 'admin') {
        redirect('/login?error=unauthorized')
    }

    // Fetch Enrollments (Altas)
    const { data: enrollments, error } = await supabase
        .from('enrollments')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(20)

    if (error) {
        console.error("Error fetching enrollments", error)
    }

    return (
        <div className="max-w-7xl mx-auto space-y-6">
            <h1 className="text-3xl font-bold text-slate-900 mb-8 border-b pb-4">Dashboard Gerencia</h1>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-slate-500 mb-1">Total Alumnos</p>
                        <h3 className="text-3xl font-bold text-slate-900">{enrollments?.length || 0}</h3>
                    </div>
                    <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-500">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Enrollments Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-slate-900">Últimas Inscripciones (Altas)</h2>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Buscar Alumno..."
                            className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500 w-64"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-600">
                        <thead className="bg-slate-50 text-xs uppercase font-medium text-slate-500">
                            <tr>
                                <th className="px-6 py-4">Alumno</th>
                                <th className="px-6 py-4">Extraescolar</th>
                                <th className="px-6 py-4">Colegio</th>
                                <th className="px-6 py-4">Tutor</th>
                                <th className="px-6 py-4">Datos Bancarios</th>
                                <th className="px-6 py-4">Estado</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {enrollments?.length ? enrollments.map((en: any) => (
                                <tr key={en.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-slate-900">{en.student_name}</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-50 text-purple-700 border border-purple-100">
                                            {en.extracurricular}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">{en.school}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span>{en.parent_name}</span>
                                            <span className="text-xs text-slate-400">{en.phone}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col font-mono text-xs">
                                            <span>IBAN: {en.iban?.substring(0, 8)}...</span>
                                            <span>DNI: {en.dni}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {en.status === 'pending' && <span className="flex items-center gap-1.5 text-amber-600 font-medium"><Clock className="w-4 h-4" /> Pendiente</span>}
                                        {en.status === 'approved' && <span className="flex items-center gap-1.5 text-emerald-600 font-medium"><CheckCircle2 className="w-4 h-4" /> Activo</span>}
                                        {en.status === 'rejected' && <span className="flex items-center gap-1.5 text-red-600 font-medium"><XCircle className="w-4 h-4" /> Baja/Rechazado</span>}
                                        {!en.status && <span className="flex items-center gap-1.5 text-amber-600 font-medium"><Clock className="w-4 h-4" /> Pendiente</span>}
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                                        No hay inscripciones registradas todavía.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
