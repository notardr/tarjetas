import React from 'react'
import { supabase } from '../supabaseClient'
export default function LogOut() {
    const handleLogout = async () => {
        await supabase.auth.signOut()
    }
    return (
        <div>
            <button onClick={handleLogout   }>
                <span>cerrar sesion</span>
            </button>
        </div>
    )
}
