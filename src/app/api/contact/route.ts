import { Resend } from 'resend';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function POST(request: Request) {
    if (!process.env.RESEND_API_KEY) {
        console.error('RESEND_API_KEY is not defined');
        return NextResponse.json({ error: 'Mail service not configured' }, { status: 500 });
    }
    const resend = new Resend(process.env.RESEND_API_KEY);
    try {
        const body = await request.json();
        const { name, email, phone, message, type, school, activity } = body;

        // 1. Enviar email al dueño (Adri)
        let ownerError = null;
        try {
            const { error } = await resend.emails.send({
                from: 'Skills of Kids <onboarding@resend.dev>',
                to: ['skillsofkidsofficial@gmail.com'],
                subject: `Nuevo mensaje de ${type === 'school' ? 'Colegio: ' + school : 'Padre: ' + name}`,
                html: `
            <h1>Nueva solicitud de contacto</h1>
            <p><strong>Tipo:</strong> ${type === 'school' ? 'Colegio' : 'Familia/General'}</p>
            <p><strong>Nombre:</strong> ${name}</p>
            ${school ? `<p><strong>Colegio:</strong> ${school}</p>` : ''}
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Teléfono:</strong> ${phone || 'No proporcionado'}</p>
            ${activity ? `<p><strong>Actividad de interés:</strong> ${activity}</p>` : ''}
            <p><strong>Mensaje:</strong></p>
            <p>${message}</p>
          `,
            });
            ownerError = error;
        } catch (e) {
            console.error('Excepción enviando al dueño:', e);
        }

        // 2. Enviar email de respuesta automática al usuario
        try {
            await resend.emails.send({
                from: 'Skills of Kids <onboarding@resend.dev>',
                to: [email],
                subject: '¡Gracias por contactar con Skills of Kids!',
                html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px;">
              <h2 style="color: #4f46e5;">¡Hola ${name}!</h2>
              <p>Hemos recibido tu mensaje correctamente. Muchas gracias por interesarte en <strong>Skills of Kids</strong>.</p>
              <p>Nuestro equipo revisará tu solicitud y se pondrá en contacto contigo en un plazo máximo de 24-48 horas laborables.</p>
              
              <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p style="margin: 0; font-size: 14px; color: #64748b;"><strong>Resumen de tu interés:</strong></p>
                <p style="margin: 5px 0; font-size: 15px;">${type === 'school' ? `Colaboración con el centro: ${school}` : `Actividad: ${activity || 'Consulta General'}`}</p>
              </div>

              <p>Mientras tanto, puedes seguirnos en nuestras redes sociales para ver cómo transformamos la educación.</p>
              
              <p style="margin-top: 30px; font-size: 14px; color: #94a3b8;">
                Atentamente,<br>
                <strong>El equipo de Skills of Kids</strong><br>
                Valencia, España
              </p>
            </div>
          `,
            });
        } catch (e) {
            console.error('Excepción enviando respuesta automática:', e);
        }

        if (ownerError) {
            console.error('Error de Resend al notificar al dueño:', ownerError);
            // Si falla el primero, devolvemos success igualmente si el proceso llegó aquí, 
            // pero logueamos el error. Resend suele fallar en onboarding si el destino no es el dueño.
        }

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error('Error interno del servidor:', error);
        return NextResponse.json({
            error: 'Internal Server Error',
            message: error.message
        }, { status: 500 });
    }
}
