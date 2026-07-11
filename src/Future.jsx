
const destinations = [
  { src: 'public/assets/photo15.png', place: 'Paris', rotate: -6, offset: 0 },
  { src: 'public/assets/photo17.png', place: 'Tuscany', rotate: 4, offset: 40 },
  { src: 'public/assets/photo18.png', place: 'Santorini', rotate: -3, offset: -10 },
  { src: 'public/assets/photo20.png', place: 'Scotland', rotate: 7, offset: 20 },
  { src: 'public/assets/photo19.png', place: 'Bali', rotate: -8, offset: -20 },
  { src: 'public/assets/photo16.png', place: 'New York', rotate: 3, offset: 30 },
]

export default function FutureTravels() {
  return (
    <section className="relative py-24 bg-[#CBDDE9] overflow-hidden">

      <div className="text-center mb-16 px-6">
        <div className="font-[Inter,sans-serif] text-[0.75rem] text-[#152533] tracking-[0.2em] uppercase mb-3 opacity-60">
          Manifesting, badly
        </div>
        <h2 className="font-[Syne,sans-serif] font-extrabold text-[clamp(2rem,5vw,3.5rem)] text-[#F2568B] tracking-[-0.01em]">
          Where We're Going Next
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-x-8 gap-y-16 max-w-[1100px] mx-auto px-6">
        {destinations.map((dest, i) => (
          <div
            key={i}
            className="bg-[#f4f1ea] p-3 pb-10 w-[220px] shadow-[0_20px_40px_rgba(15,25,35,0.25)]"
            style={{
              transform: `rotate(${dest.rotate}deg) translateY(${dest.offset}px)`,
            }}
          >
            <img
              src={dest.src}
              alt={`Us in ${dest.place}`}
              className="w-full aspect-[4/5] object-cover bg-[#152533]"
            />
            <div className="mt-3 font-[Syne,sans-serif] font-semibold text-[0.95rem] text-[#152533] text-center">
              Us in {dest.place}
            </div>
          </div>
        ))}
      </div>

    </section>
  )
}