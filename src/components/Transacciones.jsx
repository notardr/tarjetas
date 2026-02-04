import React from 'react'
import baloncito from '../assets/baloncito.png'
import amazon from '../assets/amazon.png'
import youtube from '../assets/youtube.png'
import paypal from '../assets/paypal.png'
export default function Transacciones() {
    return (
        <div className='mx-[20px]'>
            <div className='flex justify-between'>
                <h1>Transacciones</h1>
                <p>Ver detalles</p>
            </div>
            <div className='flex flex-col gap-3  mt-5'>
                < div className='flex  items-center' >
                    <img src={baloncito} alt="" />
                    <div className='ml-[30px]'>
                        <h1 className='text-[20px]'>
                            baloncito
                        </h1>
                        <p>
                            13 jan 22
                        </p>
                    </div>
                    <div className='ml-[180px] '>
                        <h1 >
                            -10000
                        </h1 >
                        <p>
                            3:24pm
                        </p>
                    </div>
                </div  >

                <div className='flex  items-center'>
                    <img src={amazon} alt="" />
                    <div className='ml-[30px]'>
                        <h1 className='text-[20px]'>
                            baloncito
                        </h1>
                        <p>
                            13 jan 22
                        </p>
                    </div>
                    <div className='ml-[180px] '>
                        <h1 className='text-[20px]'>
                            -10000
                        </h1>
                        <p>
                            3:24pm
                        </p>
                    </div>
                </div >

                <div className='flex  items-center'>
                    <img src={youtube} alt="" />
                    <div className='ml-[30px]'>
                        <h1 className='text-[20px]'>
                            baloncito
                        </h1>
                        <p>
                            13 jan 22
                        </p>
                    </div>
                    <div className='ml-[180px] '>
                        <h1 className='text-[20px]'>
                            -10000
                        </h1>
                        <p>
                            3:24pm
                        </p>
                    </div>
                </div>

                <div className='flex  items-center'>
                    <img src={paypal} alt="" />
                    <div className='ml-[30px]'>
                        <h1 className='text-[20px]'>
                            baloncito
                        </h1>
                        <p>
                            13 jan 22
                        </p>
                    </div>
                    <div className='ml-[180px] '>
                        <h1 className='text-[20px] '>
                            -10000
                        </h1>
                        <p>
                            3:24pm
                        </p>
                    </div>
                </div>

            </ div>
        </div>
    )
}
