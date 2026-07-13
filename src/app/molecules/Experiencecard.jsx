
import {motion} from "framer-motion";

export default function Experiencecard({ image, title, desc, count, index }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{
    duration: 0.6,
    delay: index * 0.2,
  }}
  className="relative group p-6 rounded-xl bg-gray-900/60 border border-white/10 
  shadow-[0_0_15px_#d4a01722] transition-all duration-500
  hover:-translate-y-2 hover:scale-105 hover:shadow-[0_0_25px_#d4a017] overflow-hidden"
    
    
   >

      {/* BIG BACKGROUND NUMBER */}
      <span className="absolute -top-6 -right-4 text-8xl font-bold 
      text-[#d4a017]/10 select-none">
        {count}
      </span>

      {/* SMALL BADGE */}
      <span className="absolute top-4 right-4 text-xs font-semibold 
      text-[#d4a017] border border-[#d4a017]/40 px-2 py-1 rounded-full 
      bg-black/30 backdrop-blur-sm">
        {count}
      </span>

      <img src={image} alt={title} className="w-12 h-12 mb-4 relative rounded-full z-10" />

      <h3 className="text-white text-xl font-bold relative z-10">
        {title}
      </h3>

      <p className="text-gray-400 mt-2 relative z-10 leading-relaxed">
        {desc}
      </p>

    </motion.div>
  );
}