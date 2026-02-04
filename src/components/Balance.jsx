import React from 'react'
import { Link } from 'react-router-dom'
export default function
    () {    
    
    return (
        <>
            <main className='my-[20px]'>
                <Link to='/BalanceP'>
                    <div className='flex  flex-col items-center'>

                        <p className='opacity-25'>Main balance</p>
                        <h1 className='text-[40px]'>
                            $8.0000.000
                        </h1>
                    </div>
                </Link>

            </main >
        </>
    )
}
