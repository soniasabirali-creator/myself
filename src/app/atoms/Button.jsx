import React from 'react'

export default function Button({
  title,
  outline,
  className
}) {

  return (

    <button
      className={`

      px-7 py-3 rounded-2xl font-semibold duration-300

      ${outline
        ? "border border-[#d4a017] text-[#d4a017] hover:bg-[#d4a017] hover:text-black"
        : "bg-[#d4a017] text-black hover:bg-[#e0b84b] shadow-[0_0_25px_rgba(212,160,23,0.35)]"
      }

      ${className}

      `}
    >

      {title}

    </button>

  )
}