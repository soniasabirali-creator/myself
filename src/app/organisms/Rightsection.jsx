"use client"


import React from 'react'
import {motion} from "framer-motion";
import Sectionheading from '../atoms/Sectionheading';
import Experiencecard from '../molecules/Experiencecard';
import Projectcard from '../molecules/Projectcard';

// FILE KE UPAR, export default function se pehle ye add karo

const AnimatedLetter = ({ text, className }) => {
  return (
    <div className={className}>
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          className="inline-block"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            delay: index * 0.05,
            duration: 0.3,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </div>
  );
};

const AnimatedWords = ({ text, className }) => {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        visible: {
          transition: {
            staggerChildren: 0.15,
          },
        },
      }}
    >
      {text.split(" ").map((word, index) => (
        <motion.span
          key={index}
          className="inline-block mr-3"
          variants={{
            hidden: {
              opacity: 0,
              y: 40,
              filter: "blur(8px)",
            },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: {
                duration: 0.7,
                ease: "easeOut",
              },
            },
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};




export default function Rightsection({}) {
    const projects =[
        {title:"Electrochip",
            desc:"Responsive portfolio using HTml and CSS.",
            image:        "/images/electrochip.jpeg",
github:         "https://github.com/soniasabirali-creator/Electrochip-web",
live:        "https://electrochip-web.vercel.app",
  },
        {
            title:"Free Quotes",
            desc:"responsive portfolio using next.js and Tailwind CSS.",
            image:        "/images/sonu.png",
github: "https://github.com/soniasabirali-creator/portfoliov2",
live: "https://portfoliov2-omega-eight.vercel.app/",

        },
    ];
  return (
    <div className='w-[60%] px-20 py-24 space-y-40 '>
      {/* about */}
<motion.section 
id="about"
className='space-y-10'
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>

    <Sectionheading title="About"/>
    <p className='text-gray-400 text-lg leading-9'>              I’m a frontend engineer with an expertise in building accessible, pixel-perfect user interfaces. I take pride in crafting thoughtful, inclusive products and have a sharp eye for the little details that elevate user experience. I do my best work at the intersection of design and engineering, where great UX meets clean, scalable code.
  Passionate frontend developer creating
          modern and visually clean interfaces.</p>

          <p className='text-gray-400 text-400 leading-9'> Specialized in Next.js, Tailwind CSS
          and responsive web experiences.</p>
    
</motion.section>
{/* experience */}

<section
id="technologies"
className='space-y-12'

>

  <Sectionheading title="Technologies"/>

  {/* paragraph */}

  <p className='text-gray-400 text-lg leading-8 max-w-1xl'>
    Modern technologies and tools
    used for building responsive
    and visually clean interfaces.
  </p>

  {/* cards */}

  <div
  className='grid grid-cols-1 md:grid-cols-2 gap-6 '>

    <Experiencecard
      image="/images/react.jpeg"
      title="React JS"
      desc="Modern reusable frontend UI development."
      count="01"
      index={0}
    />

    <Experiencecard
      image="/images/next.jpeg"
      title="Next JS"
      desc=" fast scalable React framework websites."
      count="02"
            index={1}

    />

    <Experiencecard
      image="/images/image.png"
      title="Tailwind CSS"
      desc="Clean responsive utility-first CSS styling."
      count="03"
            index={2}

    />

    <Experiencecard
      image="/images/html.png"
      title="HTML5"
      desc="Semantic accessible structured web layouts."
      count="04"
            index={3}

    />

    <Experiencecard
      image="/images/css.png"
      title="CSS3"
      desc="Attractive animated responsive visual styling."
      count="05"
            index={4}

    />

    <Experiencecard
      image="/images/java.jpeg"
      title="JavaScript"
      desc="Interactive dynamic modern frontend functionality."
      count="06"
            index={5}

    />

  </div>

</section>

{/* projects */}

<motion.section
id="projects"
className='space-y-8'
  initial={{ opacity: 0, x: 100 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}

>
            <Sectionheading title="Projects"/>
           {projects.map((item ,index) => (
            <Projectcard
            key={index}
            title={item.title}
            desc={item.desc}
            image={item.image}
            live={item.live}
            github={item.github}/>
           ))}

</motion.section>
<motion.section
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
  <div className="py-16 flex flex-col items-start">

    <AnimatedLetter
      text="Let's Connect"
      className="tracking-[4px] uppercase text-[#d4a017] text-sm"
    />

    <AnimatedWords
      text="Have an Idea, Project or Creative Work in Mind?"
      className="text-3xl md:text-5xl font-bold text-white pt-4 leading-tight"
    />

    <motion.p
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.5, duration: 0.8 }}
      className="text-gray-400 max-w-[600px] pt-5 leading-[32px] text-lg"
    >
      I’m always open to discussing new projects, creative ideas,
      or opportunities to build something meaningful together.
    </motion.p>

    <motion.a
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{
        delay: 0.8,
        duration: 0.5,
        type: "spring",
      }}
      href="https://wa.me/923079807735?text=Hi%20I%20want%20to%20contact%20you"
      target="_blank"
      rel="noopener noreferrer"
      className="mt-8"
    >
      <button
        className="px-6 py-3 rounded-full bg-[#d4a017] text-black font-semibold tracking-[1px]
        transition-all duration-300 hover:scale-105 hover:-translate-y-1
        hover:shadow-[0_0_25px_#d4a017] hover:bg-black hover:text-[#d4a017]"
      >
        Reach Me
      </button>
    </motion.a>

  </div>
</motion.section>

    </div>
  )
}
