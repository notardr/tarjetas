import React from 'react'
import { Link } from 'react-router-dom'
import Headeranalize from '../components/headeranalize'
import Datos from '../components/Datos'
import Balance from '../components/Balance'
import Transacciones from '../components/Transacciones'
export default function Analize() {

    return (
        <main className='bg-[#000040] h-full text-white ' >
            <Headeranalize></Headeranalize>

            <Datos></Datos>
            <Balance></Balance>
            <Transacciones></Transacciones>

        </main>
    )
}
