import React from 'react'
import { Link } from 'react-router-dom'
import Analyze from '../assets/Analyze.png'
import Calendar from '../assets/Calendar.png'
import Collect from '../assets/Collect.png'
import Document from '../assets/Document.png'

export default function Elements() {
    return (
        <div className='flex gap-3 justify-self-center mt-5'>
            <Link to='/analize'>
                < div className='flex flex-col items-center' >
                    <img src={Analyze} alt="" />
                    <p>
                        Analyze
                    </p>
                </div  >
            </Link>

            <div className='flex flex-col items-center'>
                <img src={Calendar} alt="" />
                <p>
                    Calendar
                </p>
            </div >

            <div className='flex flex-col items-center'>
                <img src={Collect} alt="" />
                <p>
                    Collect
                </p>
            </div>

            <div className='flex flex-col items-center'>
                <img src={Document} alt="" />
                <p>
                    Document
                </p>
            </div>

        </div >
    )
}
