import { useEffect, useState } from 'react'


const PHOTO_SRC = 'public/assets/photo8.jpeg'

export default function Hero() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    // trigger entrance on mount — small delay so it reads as an
    // intentional "pop" rather than firing instantly on paint
    const t = setTimeout(() => setLoaded(true), 150)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className="relative min-h-screen bg-[#0F1923] overflow-hidden flex items-center">

      {/* subtle ambient glow, ties back to the loader's dark stage */}
      <div className="absolute top-1/2 right-[10%] -translate-y-1/2 w-[420px] h-[420px] bg-[#2872A1] opacity-[0.12] blur-[120px] rounded-full pointer-events-none" />

      <div className="relative w-full max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 items-center gap-12">

        {/* Left — headline */}
        <div
          className={`transition-all duration-700 ease-out ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="font-[Inter,sans-serif] text-[0.8rem] text-[#CBDDE9] tracking-[0.2em] uppercase mb-4">
            One more lap around the sun
          </div>
          <h1 className="font-[Syne,sans-serif] font-extrabold leading-[0.95] tracking-[-0.02em] text-[clamp(3rem,7vw,6rem)] text-[#e8e0d5]">
            Happy<br />
            Birthday<br />
            <span className="text-[#F2568B]">JOJO</span>
          </h1>
        </div>

        {/* Right — polaroid photo, pops into place */}
        <div className="relative flex justify-center md:justify-end">
          <div
            className={`relative bg-[#f4f1ea] p-3 pb-14 w-[280px] md:w-[340px] shadow-[0_30px_60px_rgba(0,0,0,0.5)] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
              loaded
                ? 'opacity-100 scale-100 rotate-[-6deg]'
                : 'opacity-0 scale-[0.4] rotate-0'
            }`}
          >
            {/* washi tape accent, pink to tie into the JOJO headline */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-8 bg-[#F2568B] opacity-80 rotate-[-3deg] shadow-[0_4px_10px_rgba(0,0,0,0.3)]" />

            <img
              src={PHOTO_SRC}
              alt="Jojo"
              className="w-full aspect-[4/5] object-cover bg-[#152533]"
            />

            {/* roast caption, handwritten feel under the photo */}
            <div className="absolute bottom-3 left-0 right-0 text-center font-[Syne,sans-serif] font-semibold text-[0.95rem] text-[#152533] px-3 leading-snug">
              Older than the iPhone.<br />Wiser than WiFi passwords.
            </div>
          </div>
        </div>

      </div>

      {/* scroll cue */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity duration-700 delay-500 ${
          loaded ? 'opacity-60' : 'opacity-0'
        }`}
      >
        <span className="font-[Inter,sans-serif] text-[0.65rem] text-[#CBDDE9] tracking-[0.25em] uppercase">Scroll</span>
        <div className="w-[1px] h-8 bg-[#CBDDE9] animate-[scrollPulse_1.6s_ease-in-out_infinite]" />
      </div>

      <style>{`
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.2; transform: scaleY(0.6); transform-origin: top; }
          50% { opacity: 1; transform: scaleY(1); transform-origin: top; }
        }
      `}</style>
    </section>
  )
}