"use client"


import React, {useState} from 'react'
import Navitem from '../atoms/Navitem'
import Button from '../atoms/Button'

export default function Leftcontent({active,setActive}) {
  return (
    <div className='space-y-10'>
      <div className='space-y-6'>
        <h1 className='text-5xl font-bold leading-tight'>
            Hello! I'm Sonia
        </h1>

        <h2 className='text-2xl text-yellow-500 font-semibold'>
            Frontend Developer
        </h2>

        <p className='text-gray-500 leading-8 text-lg max-w-[450px]'>
            I build modern websites using 
            Next.js and Tailwind CSS.
        </p>
      </div>

      {/* navigation */}

      <div className='flex flex-col space-y-4 text-left items-start font-bold pt-8'>
        <Navitem
        title="About"
        target="about"
        active={active}
        setActive={setActive}/>
        
        <Navitem
        title="Technologies"
        target="technologies"
        active={active}
        setActive={setActive}/>

        <Navitem
        title="Projects"
        target="projects"
        active={active}
        setActive={setActive}/>

      </div>

{/* buttons */}

<div className='flex gap-3 pt-4 flex-wrap'>

  {/* SEND MESSAGE BUTTON */}

  <a href="mailto:soniasabirali@gmail.com">

    <button className='px-4 py-3 border border-[#d4a017] rounded-full  tracking-[3px] hover:bg-[#d4a017] hover:text-black duration-300   px-4 py-3 rounded-full text-[#d4a017] bg-black font-semibold 
tracking-[1px] transition-all duration-300
hover:scale-105 hover:-translate-y-1 hover:shadow-[0_0_25px_#d4a017] '>

      Send Message

    </button>

  </a>



  {/* DOWNLOAD CV BUTTON */}

  <a href="/cv.pdf" download>

    <button className='px-4 py-3 bg-[#d4a017] text-black text-bold rounded-full tracking-[3px] hover:scale-105 duration-300 shadow-[0_0_25px_rgba(212,160,23,0.45)] px-4 py-3 rounded-full bg-[#d4a017]  text-black hover:bg-black hover:text-[#d4a017] font-semibold 
tracking-[1px] transition-all duration-300
hover:scale-105 hover:-translate-y-1 hover:shadow-[0_0_25px_#d4a017]'>

      Download CV

    </button>

  </a>

</div>


    </div>
  )
}
