
"use client"

import React,{useState} from "react";
import Leftsection from "./organisms/Leftsection";
import Rightsection from "./organisms/Rightsection";

export default function Page() {

  const [active,setActive]= useState("about")
  return (
    

  <main className="flex min-h-screen bg-black text-white 
bg-[radial-gradient(circle_at_top_right,_rgba(212,160,23,0.22),transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(212,160,23,0.12),transparent_30%)]">
           
  <Leftsection
  active={active}
  setActive={setActive} />
  <Rightsection />
</main> 
  

    
  );
}