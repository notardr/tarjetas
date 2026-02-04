import React from 'react'
import Avatar from '../assets/Avatar.png'
import Card from '../components/Card.jsx'
import Elements from '../components/Elements.jsx'
import Transacciones from '../components/Transacciones.jsx'
import Auth from '../components/Auth.jsx'

import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import LogOut from '../components/LogOut.jsx'

export default function Home(props) {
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
    if (!user) return <p>Inicia sesion <Auth></Auth></p>
    return (


        <main className='bg-[#000040] h-full text-white ' >

            {!user && (<Auth></Auth>)}
            {user && (<LogOut></LogOut>)}

            <div className='flex justify-around items-start p-6'>
                <div className=''>
                    <h1 className='text-[30px] '>Hello,</h1>
                    <p className='text-[16px]'>{user.user_metadata.full_name} </p>
                </div>
                <div>
                    <img className='rounded-full h-[60px] w-[60px]' src={user.user_metadata.picture} referrerPolicy='No-referrer' alt="" />
                </div>
            </div>
            {//
            }
            <div className='justify-self-center'>
                <Card balance={props.balance}></Card>
            </div>
            <div>
                <Elements></Elements>

            </div>
            <div>
                <Transacciones></Transacciones>
            </div>
        </main>
    )
}
