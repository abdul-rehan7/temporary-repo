'use client'
import React from 'react'
import {useState} from 'react'

export default function Navbar({color}) {
  const [Value, setValue] = useState('hidden')

  return (
    
    <nav className={`flex justify-between items-center px-6 py-4 bg-${color}-500 shadow`}>
      {console.log(color)}
      <div className="font-bold text-green-500 text-lg">MyFirstWeb</div>
      <div className="flex gap-5">
        <a href="#" className="hidden md:block text-blue-600 transition">Home</a>
        <a href="#" className="hidden md:block text-blue-600 transition">About</a>
        <a href="#" className="hidden md:block text-blue-600 transition">Contact</a>

        <div className='bg-red-500 md:bg-teal-500 text-base  rounded-full w-6 h-6 flex justify-center items-center'>{Value}</div>
        <button onClick={() => setValue('block')} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Increment
        </button>
        <div>
          <ul className={` ${Value} absolute bg-red-200 h-screen top-0 w-[20vw] right-0 flex flex-col gap-2 `} >
            <li >Link</li>
            <li>Link</li>
            <li>Link</li>
            <li>Link</li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
