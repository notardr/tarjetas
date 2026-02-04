import React from 'react'
import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
export default function Login() {
        const [user, setUser] = useState(null)

        useEffect(() => {
            supabase.auth.getSession().then(({ data: { session } }) => {
                setUser(session?.user ?? null)
            })

            // Escucha cambios en autenticación
            const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
                setUser(session?.user ?? null)
            })


            return () => {
                listener.subscription.unsubscribe()
            }
        }, [])
    return (
        <div>

        </div>
    )
}
