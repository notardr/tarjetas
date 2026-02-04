import React from 'react'
import { Link } from 'react-router-dom'

export default function Headeranalize() {
    return (
        <>
            <main className=''>
                <Link to='/' >
                    <div className='flex w-full'>
                        <h1 className='ml-[15%]'>
                            {"<"}
                        </h1>
                        <p className='ml-[24%]'>Analize</p>
                    </div>
                </Link >
              
                
            </main>
        </>
    )
}
