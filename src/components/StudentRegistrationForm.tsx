"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { createClient } from "@/utils/supabase/client";

const formSchema = z.object({
    studentName: z.string().min(3, "El nombre del alumno es requerido"),
    birthDate: z.string().min(1, "La fecha de nacimiento es requerida"),
    school: z.string().min(2, "El nombre del colegio es requerido"),
    extracurricular: z.string().min(2, "La actividad extraescolar es requerida"),
    level: z.string().min(1, "El nivel es requerido"),
    parentName: z.string().min(3, "El nombre del padre/madre/tutor es requerido"),
    dni: z.string().min(9, "DNI/NIE inválido"),
    iban: z.string().min(15, "IBAN inválido (mínimo 15 caracteres)"),
    phone: z.string().min(9, "Teléfono inválido"),
    email: z.string().email("Correo electrónico inválido"),
    password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
    authorizeImages: z.boolean().refine((val) => val === true, {
        message: "Debe autorizar el uso de imágenes para continuar",
    }),
    acceptDataProtection: z.boolean().refine((val) => val === true, {
        message: "Debe aceptar la política de protección de datos",
    }),
});

type FormValues = z.infer<typeof formSchema>;

export function StudentRegistrationForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            authorizeImages: false,
            acceptDataProtection: false,
        },
    });

    const supabase = createClient();

    async function onSubmit(data: FormValues) {
        setIsSubmitting(true);
        setFormError(null);

        // 1. Sign Up the parent user
        const { data: authData, error: authError } = await supabase.auth.signUp({
            email: data.email,
            password: data.password,
            options: {
                data: {
                    full_name: data.parentName,
                    role: 'parent'
                }
            }
        });

        if (authError) {
            setFormError("Error al registrar usuario: " + authError.message);
            setIsSubmitting(false);
            return;
        }

        // Wait a tiny bit for the trigger to create the profile
        await new Promise(resolve => setTimeout(resolve, 500));

        // 2. Insert the enrollment
        const { error: insertError } = await supabase
            .from('enrollments')
            .insert([{
                parent_id: authData.user?.id,
                student_name: data.studentName,
                birth_date: data.birthDate,
                school: data.school,
                extracurricular: data.extracurricular,
                level: data.level,
                parent_name: data.parentName,
                dni: data.dni,
                iban: data.iban,
                phone: data.phone,
                email: data.email,
                authorize_images: data.authorizeImages,
                accept_data_protection: data.acceptDataProtection,
                status: 'pending'
            }]);

        if (insertError) {
            setFormError("Error guardando inscripción: " + insertError.message);
            setIsSubmitting(false);
            return;
        }

        setIsSubmitting(false);
        setIsSuccess(true);
    }

    if (isSuccess) {
        return (
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 text-center animate-in fade-in zoom-in duration-500 max-w-2xl mx-auto">
                <div className="mx-auto w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">¡Inscripción Completada!</h2>
                <p className="text-slate-600 mb-6 text-balance">
                    Hemos recibido los datos de la inscripción correctamente. Te hemos enviado un correo electrónico con los siguientes pasos.
                </p>
                <button
                    onClick={() => window.location.href = "/"}
                    className="bg-slate-900 text-white px-6 py-3 rounded-full font-medium hover:bg-slate-800 transition-colors"
                >
                    Volver al Inicio
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl shadow-indigo-100/50 border border-slate-100 overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white">
                <h2 className="text-2xl font-bold mb-2">Formulario de Alta de Alumnos</h2>
                <p className="text-indigo-100">Por favor, completa todos los campos para matricular al estudiante.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-8">
                {/* Sección: Datos del Alumno */}
                <div className="space-y-6">
                    <h3 className="text-lg font-semibold border-b pb-2 text-slate-800">1. Datos del Alumno</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Nombre y Apellidos *</label>
                            <input
                                {...register("studentName")}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white inset-ring-indigo-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                                placeholder="Ej. Juan Pérez García"
                            />
                            {errors.studentName && <span className="text-red-500 text-xs flex items-center gap-1 mt-1"><AlertCircle className="w-3 h-3" /> {errors.studentName.message}</span>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Fecha de Nacimiento *</label>
                            <input
                                type="date"
                                {...register("birthDate")}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all text-slate-700"
                            />
                            {errors.birthDate && <span className="text-red-500 text-xs flex items-center gap-1 mt-1"><AlertCircle className="w-3 h-3" /> {errors.birthDate.message}</span>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Colegio *</label>
                            <input
                                {...register("school")}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                                placeholder="Nombre del colegio actual"
                            />
                            {errors.school && <span className="text-red-500 text-xs flex items-center gap-1 mt-1"><AlertCircle className="w-3 h-3" /> {errors.school.message}</span>}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Actividad Extraescolar *</label>
                                <input
                                    {...register("extracurricular")}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                                    placeholder="Ej. Robótica"
                                />
                                {errors.extracurricular && <span className="text-red-500 text-xs flex items-center gap-1 mt-1"><AlertCircle className="w-3 h-3" /> {errors.extracurricular.message}</span>}
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-slate-700">Nivel *</label>
                                <select
                                    {...register("level")}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all text-slate-700"
                                >
                                    <option value="">Seleccionar...</option>
                                    <option value="inicial">Inicial</option>
                                    <option value="intermedio">Intermedio</option>
                                    <option value="avanzado">Avanzado</option>
                                </select>
                                {errors.level && <span className="text-red-500 text-xs flex items-center gap-1 mt-1"><AlertCircle className="w-3 h-3" /> {errors.level.message}</span>}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sección: Datos de los Padres o Tutores */}
                <div className="space-y-6">
                    <h3 className="text-lg font-semibold border-b pb-2 text-slate-800">2. Datos Familiares y de Contacto</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2 md:col-span-2">
                            <label className="text-sm font-medium text-slate-700">Nombre y Apellidos del Padre/Madre o Tutor *</label>
                            <input
                                {...register("parentName")}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                                placeholder="Nombre completo"
                            />
                            {errors.parentName && <span className="text-red-500 text-xs flex items-center gap-1 mt-1"><AlertCircle className="w-3 h-3" /> {errors.parentName.message}</span>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Teléfono de Contacto *</label>
                            <input
                                type="tel"
                                {...register("phone")}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                                placeholder="+34 600 000 000"
                            />
                            {errors.phone && <span className="text-red-500 text-xs flex items-center gap-1 mt-1"><AlertCircle className="w-3 h-3" /> {errors.phone.message}</span>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Correo Electrónico (Servirá para iniciar sesión) *</label>
                            <input
                                type="email"
                                {...register("email")}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                                placeholder="correo@ejemplo.com"
                            />
                            {errors.email && <span className="text-red-500 text-xs flex items-center gap-1 mt-1"><AlertCircle className="w-3 h-3" /> {errors.email.message}</span>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">Contraseña para Iniciar Sesión *</label>
                            <input
                                type="password"
                                {...register("password")}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                                placeholder="Crea una contraseña segura"
                            />
                            {errors.password && <span className="text-red-500 text-xs flex items-center gap-1 mt-1"><AlertCircle className="w-3 h-3" /> {errors.password.message}</span>}
                        </div>
                    </div>
                </div>

                {/* Sección: Datos Bancarios */}
                <div className="space-y-6">
                    <h3 className="text-lg font-semibold border-b pb-2 text-slate-800">3. Datos de Pago</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">DNI del Titular de la Cuenta *</label>
                            <input
                                {...register("dni")}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
                                placeholder="12345678X"
                            />
                            {errors.dni && <span className="text-red-500 text-xs flex items-center gap-1 mt-1"><AlertCircle className="w-3 h-3" /> {errors.dni.message}</span>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-slate-700">IBAN Bancario *</label>
                            <input
                                {...register("iban")}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all uppercase"
                                placeholder="ES21 0000 0000 0000 0000 0000"
                            />
                            {errors.iban && <span className="text-red-500 text-xs flex items-center gap-1 mt-1"><AlertCircle className="w-3 h-3" /> {errors.iban.message}</span>}
                        </div>
                    </div>
                </div>

                {/* Sección: Consentimientos */}
                <div className="space-y-6">
                    <h3 className="text-lg font-semibold border-b pb-2 text-slate-800">4. Autorizaciones Legales</h3>
                    <div className="space-y-4 bg-slate-50 p-6 border border-slate-100 rounded-2xl">
                        <label className="flex items-start gap-4 cursor-pointer group">
                            <div className="relative flex items-center mt-1">
                                <input
                                    type="checkbox"
                                    {...register("authorizeImages")}
                                    className="peer h-5 w-5 cursor-pointer appearance-none rounded border-2 border-slate-300 bg-white checked:border-indigo-600 checked:bg-indigo-600 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                                />
                                <CheckCircle2 className="absolute left-0 top-0 h-5 w-5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none stroke-[3]" />
                            </div>
                            <div className="flex-1">
                                <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors">
                                    Autorización de Imágenes *
                                </span>
                                <p className="text-xs text-slate-500 mt-1">
                                    Autorizo el uso de imágenes/vídeos del menor realizando actividades propias del centro para su publicación en medios de difusión internos y externos relacionados con el proyecto educativo.
                                </p>
                                {errors.authorizeImages && <span className="text-red-500 text-xs flex items-center gap-1 mt-1"><AlertCircle className="w-3 h-3" /> {errors.authorizeImages.message}</span>}
                            </div>
                        </label>

                        <label className="flex items-start gap-4 cursor-pointer group">
                            <div className="relative flex items-center mt-1">
                                <input
                                    type="checkbox"
                                    {...register("acceptDataProtection")}
                                    className="peer h-5 w-5 cursor-pointer appearance-none rounded border-2 border-slate-300 bg-white checked:border-indigo-600 checked:bg-indigo-600 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                                />
                                <CheckCircle2 className="absolute left-0 top-0 h-5 w-5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none stroke-[3]" />
                            </div>
                            <div className="flex-1">
                                <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors">
                                    Ley de Protección de Datos (LOPD) *
                                </span>
                                <p className="text-xs text-slate-500 mt-1">
                                    He leído y acepto la política de privacidad y el tratamiento de mis datos personales y los del menor para las finalidades de gestión del centro.
                                </p>
                                {errors.acceptDataProtection && <span className="text-red-500 text-xs flex items-center gap-1 mt-1"><AlertCircle className="w-3 h-3" /> {errors.acceptDataProtection.message}</span>}
                            </div>
                        </label>
                    </div>
                </div>

                {formError && (
                    <div className="p-4 rounded-xl bg-red-50 border border-red-100 flex items-center gap-3 text-red-600 text-sm">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        <p>{formError}</p>
                    </div>
                )}

                <div className="pt-4 flex justify-end">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group relative flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white font-semibold rounded-full min-w-[200px] overflow-hidden transition-all hover:bg-slate-800 disabled:opacity-70 disabled:cursor-not-allowed shadow-xl shadow-slate-200"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                <span>Procesando...</span>
                            </>
                        ) : (
                            <span>Finalizar Inscripción</span>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}
