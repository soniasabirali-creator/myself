import React from 'react'
import Leftcontent from '../molecules/Leftcontent'

export default function Leftsection({active,setActive}) {
  return (
    <div className='w-[40%] h-screen sticky top-0 px-20 py-24 border-r border-white/10'>
      
<Leftcontent
active={active}
setActive={setActive}/>
    
    </div>
  )
}