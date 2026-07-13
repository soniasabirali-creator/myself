import React from 'react'

export default function Projectcard({
  title,
  desc,
  image,
  github,
  live
}) {

  return (

    <div className='group border border-[#d4a017]/30 rounded-3xl overflow-hidden bg-white/5 hover:border-[#d4a017] duration-300'>

      <img
        src={image}
        alt=""
        className='w-full h-[320px] object-cover group-hover:scale-105 duration-500'
      />

      <div className='p-8 space-y-5'>

        <h3 className='text-3xl text-white font-semibold'>
          {title}
        </h3>

        <p className='text-gray-500 leading-8'>
          {desc}
        </p>

        {/* buttons */}

        <div className='flex gap-4 pt-2'>

          <a
            href={live}
            target='_blank'
            className='px-5 py-2 rounded-full bg-[#d4a017] text-black font-medium px-4 py-2 rounded-full bg-[#d4a017] text-black text-sm font-semibold
    transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_#d4a017] hover:bg-black hover:text-[#d4a017]'
          >
            Live Demo
          </a>

          <a
            href={github}
            target='_blank'
            className='px-5 py-2 rounded-full border border-[#d4a017] text-[#d4a017] px-4 py-2 rounded-full border border-[#d4a017] text-[#d4a017] text-sm font-semibold
    transition-all duration-300 hover:scale-105 hover:bg-[#d4a017] hover:text-black '
          >
            GitHub
          </a>

        </div>

      </div>

    </div>
  )
}