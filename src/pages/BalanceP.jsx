import React from 'react'
import { Link } from 'react-router-dom'
import Avatar from '../assets/Avatar.png'
import Card from '../assets/Card.png'
import { useState } from 'react'
export default function BalanceP(props) {
  const [valor, setValor] = useState(props.balance)


  return (
    <>
      <main className='bg-[#000040] h-full text-white  ' >
        <div className='flex justify-between mx-[30px] '>
          <h1 className='text-[40px] my-[40px]'>BANK CARD</h1>
          <img src={Avatar} alt="" className=' rounded-full my-[40px] h-[60px] w-[60px]' />
        </div>
        <div className=' mx-[20px] gap-4'>
          <p className=' opacity25'>
            balance
          </p>
          <div className='flex gap-[30px]'>
            <h1 className='text-[40px]'>
              ${valor}
            </h1>
            <button className='rounded-full bg-blue-800 w-[25px] h-[25px] mt-[20px] font-bold ' onClick={() => { setValor(valor + 10000) }}>+</button>
            <button className='rounded-full bg-blue-800 w-[25px] h-[25px] mt-[20px] font-bold ' onClick={() => { setValor(valor - 10000) }}>-</button>
          </div>
        </div>
        <div className='flex justify-center'>
          <img src={Card} alt="" />

        </div>



      </main>
    </>
  )
}
