import React from 'react'
import { useState } from 'react';
import { supabase } from '../supabaseClient';

function InsertPersonas() {
    const [form, setForm] = useState({
        nombre: "",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const { data, error } = await supabase
            .from("tabla")
            .insert([
                {
                    nombre: form.nombre,
                }
            ]);

        if (error) {
            console.log(error);
            alert("Error al insertar");
        } else {
            console.log("Insertado:", data);
            alert("Registro guardado");
        }
    };

    return (
        <form className='flex flex-col gap-20' onSubmit={handleSubmit}>
            <input name="nombre" onChange={handleChange} placeholder="Nombre" />
            <button className='text-black' type="submit">Guardar</button>
        </form>
    );
}

export default InsertPersonas