import React from 'react'
import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'

function Personas() {
    const [personas, setPersonas] = useState([])


    useEffect(() => {
        const cargarPersonas = async () => {
            const { data, error } = await supabase
                .from("tabla")
                .select("*")
            if (error) {
                console.log(error)
            } else {
                setPersonas(data)
            }
        }
        cargarPersonas()
    }, [])

    console.log(personas)

    return (
        <>
            <div>
                {personas.map((p) => (
                    <p key={p.id}>{p.nombre}</p>
                ))}
                <h1>Hola</h1>
            </div>

        </>
    )
}

export default Personas