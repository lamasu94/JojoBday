import { useState } from 'react'


const rowOnePhotos = [
  { src: 'public/assets/photo1.jpeg', w: 220, h: 280 },
  { src: 'public/assets/photo2.jpeg', w: 260, h: 200 },
  { src: 'public/assets/photo3.jpeg', w: 200, h: 260 },
  { src: 'public/assets/photo4.jpeg', w: 280, h: 220 },
  { src: 'public/assets/photo5.jpeg', w: 220, h: 220 },
  { src: 'public/assets/photo6.jpeg', w: 240, h: 300 },
]

const rowTwoPhotos = [
  { src: 'public/assets/photo7.jpeg', w: 240, h: 200 },
  { src: 'public/assets/photo13.jpeg', w: 200, h: 260 },
  { src: 'public/assets/photo9.jpeg', w: 280, h: 240 },
  { src: 'public/assets/photo10.jpeg', w: 220, h: 280 },
  { src: 'public/assets/photo11.jpeg', w: 260, h: 220 },
  { src: 'public/assets/photo12.jpeg', w: 200, h: 240 },
]

function TapeRow({ photos, direction, speedSeconds }) {
  const [paused, setPaused] = useState(false)
  // duplicate the set so the loop is seamless
  const looped = [...photos, ...photos]

  return (
    <div
      className="overflow-hidden w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className={`flex gap-4 w-max ${
          direction === 'left' ? 'animate-[tapeLeft_var(--dur)_linear_infinite]' : 'animate-[tapeRight_var(--dur)_linear_infinite]'
        }`}
        style={{
          animationPlayState: paused ? 'paused' : 'running',
          '--dur': `${speedSeconds}s`,
        }}
      >
        {looped.map((photo, i) => (
          <div
            key={i}
            className="flex-shrink-0 rounded-xl overflow-hidden bg-[#152533]"
            style={{ width: photo.w, height: photo.h }}
          >
            <img
              src={photo.src}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Gallery() {
  return (
    <section className="relative py-20 bg-[#CBDDE9] overflow-hidden">

      <h2 className="font-[Syne,sans-serif] font-extrabold text-[clamp(2rem,5vw,3.5rem)] text-[#F2568B] text-center mb-14 px-6 tracking-[-0.01em]">
        The Cast of Jojo's Chaos
      </h2>

      <div className="flex flex-col gap-4">
        <TapeRow photos={rowOnePhotos} direction="left" speedSeconds={35} />
        <TapeRow photos={rowTwoPhotos} direction="right" speedSeconds={40} />
      </div>

      <style>{`
        @keyframes tapeLeft {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes tapeRight {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </section>
  )
}