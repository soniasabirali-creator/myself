import React from 'react'

export default function Navitem({
  title,
  target,
  active,
  setActive
}) {

  return (
<button
  onClick={() => {
    setActive(target);

    const section = document.getElementById(target);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
      });
    }
  }}
  className={`
    relative uppercase tracking-[2px] text-lg px-4 py-2
    transition-all duration-300

    ${
      active === target
        ? "text-[#d4a017]"
        : "text-white/80 hover:text-[#d4a017]"
    }
  `}
>
  {title}

  {/* ACTIVE UNDERLINE */}
  <span
    className={`
      absolute left-0 -bottom-1 h-[2px] bg-[#d4a017]
      transition-all duration-300
      ${active === target ? "w-full" : "w-0"}
    `}
  />
</button>

  );
}