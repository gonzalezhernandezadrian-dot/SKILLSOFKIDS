'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import { createClient } from '@/utils/supabase/server'

export async function login(formData: FormData) {
    const supabase = await createClient()

    const email = formData.get('email') as string
    const password = formData.get('password') as string

    if (!email || !password) {
        redirect('/login?error=invalid_credentials')
    }

    const { data: { user }, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    if (error || !user) {
        redirect('/login?error=auth_failed')
    }

    // Determine role logic: get their profile from public.profiles
    const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

    const role = profile?.role || 'parent'

    revalidatePath('/', 'layout')

    if (role === 'admin') {
        redirect('/dashboard')
    } else {
        redirect('/parent-dashboard')
    }
}
