import React from 'react'
import Tabla from '../assets/Tabla.png'
export default function Datos() {
    return (
        <>
            <main>

                <div className='flex justify-end mt-[15px]'>
                    <p >oct-nov</p> <span className='rotate-180 font-bold mx-[10px]'>{"^"}</span>

                </div>
                <div className=' flex justify-center'>
                    <img src={Tabla} alt="" />
                </div>

            </main>
        </>
    )
}   
