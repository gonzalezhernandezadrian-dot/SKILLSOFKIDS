export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
            {/* Sidebar */}
            <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex-shrink-0">
                <div className="p-6">
                    <div className="flex items-center gap-2 mb-8 text-white">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold">
                            S
                        </div>
                        <span className="font-bold text-lg tracking-tight">Admin Skills</span>
                    </div>
                    <nav className="space-y-2">
                        <a href="/dashboard" className="block px-4 py-2 bg-indigo-600/20 text-indigo-400 rounded-lg font-medium transition-colors">
                            Dashboard
                        </a>
                        <a href="#" className="block px-4 py-2 hover:bg-slate-800 rounded-lg transition-colors">
                            Inscripciones (Altas)
                        </a>
                        <a href="#" className="block px-4 py-2 hover:bg-slate-800 rounded-lg transition-colors">
                            Alumnos
                        </a>
                        <a href="#" className="block px-4 py-2 hover:bg-slate-800 rounded-lg transition-colors">
                            Cerrar Sesión
                        </a>
                    </nav>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-auto">
                {children}
            </main>
        </div>
    );
}
