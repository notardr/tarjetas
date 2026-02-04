import React from 'react'
import './credit.css'
import nfc from '../assets/Vector.png'
import Mastercard from '../assets/Mastercard.png'
export default function creditcard(props) {
  return (

    <div className='card w-[368px] bg-[#4a0909]  h-[230px] mx-[30px] flex bg-gradient-to-bl from-blue-700 to-red-900 '>
      <div className=' px-[20px]'>
        <div className='py-[40px]'>
          <p className='font-mono text-[40px] w-[40px]'>${props.balance}</p>
        </div>
        <div className='py-[15px]'>
          <h2 className='font-mono'>5489 7654 3210 7894</h2>
          <p>04/24</p>
        </div>
      </div>
      <div className='flex-col  py-[100px] pl-[100px] ' >
        <img className='' src={nfc} alt="" />
        <img className='py-[30px] ' src={Mastercard} alt="" />

      </div>

    </div>
  )
}
