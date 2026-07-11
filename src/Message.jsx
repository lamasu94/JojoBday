import { useEffect, useRef, useState } from 'react'


const lines = [
  "You have been my person since day one, my A1 ever since. I love you before everything and you will always be my person",
  "Every plan gets better the second you're in it. I wish you were here to share so much with you but what is coming is more interesting ",
  "I don't say this enough, so I'm saying it here instead.  We will Always be with you jojo & love you. have fun sweetie",
]

export default function ClosingMessage() {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      className="relative min-h-screen bg-[#f4f1ea] flex flex-col items-center justify-center px-6 py-24 text-justify
       "
    >
      <div className="max-w-[600px] flex flex-col gap-8 ">
        {lines.map((line, i) => (
          <p
            key={i}
            className={`font-[Syne,sans-serif]  text-[clamp(1.rem,2vw,1rem)] text-[#152533] leading-snug transition-all duration-700 ease-out ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 ' 
            }`}
            style={{ transitionDelay: visible ? `${i * 500}ms` : '0ms' }}
          >
            {line}
          </p>
        ))}

        <div
          className={`mt-6 transition-all duration-700 ease-out ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: visible ? `${lines.length * 500}ms` : '0ms' }}
        >
          <div className="font-[Syne,sans-serif] font-extrabold text-[clamp(2.2rem,6vw,4rem)] text-[#F2568B] tracking-[-0.01em]">
            Happy Birthday, Jojo.
          </div>
          <div className="font-[Inter,sans-serif] text-[0.85rem] text-[#152533] opacity-60 tracking-[0.1em] uppercase mt-4">
             love, Lama · July 16th
          </div>
        </div>
      </div>
    </section>
  )
}