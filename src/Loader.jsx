import { useState, useEffect, useRef } from 'react'

// Notifications from different people — no names, just avatars + tasks/questions
const PersonIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(232,224,213,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
)

const GroupIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(232,224,213,0.6)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
    <circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 1 0-7.75"/>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
)

const notifications = [
  { id: 1, type: 'group', chat: 'Group · sister yall', preview: 'answer the call??', delay: 1000 },
  { id: 2, type: 'personal', chat: 'Personal', preview: 'text when you are free', delay: 3200 },
  { id: 3, type: 'personal', chat: 'Personal', preview: 'jojo aha how to reply to his message', delay: 5000 },
  { id: 4, type: 'group', chat: 'Group · sisters yall', preview: 'jojo please save me 😭', delay: 6800 },
  { id: 5, type: 'personal', chat: 'Personal', preview: 'aha when will you come to rwanda?', delay: 8400 },
  { id: 6, type: 'personal', chat: 'Personal', preview: 'call me when you\'re free I need advice', delay: 10200 },
  { id: 7, type: 'group', chat: 'Group · sister yall', preview: 'JOJO WHERE ARE YOU 😭😭', delay: 12000 },
  { id: 8, type: 'personal', chat: 'Personal', preview: 'can you help me with something real quick', delay: 13600 },
  { id: 9, type: 'personal', chat: 'Personal', preview: 'you never replied me from yesterday 🙄', delay: 15200 },
  { id: 10, type: 'group', chat: 'Group · sister yall', preview: 'what are you doing now  :)', delay: 16800 },
  { id: 11, type: 'personal', chat: 'Personal', preview: 'where are you ? did you talk with mom today?.', delay: 18200 },
  { id: 12, type: 'personal', chat: 'Personal', preview: 'HAPPY BIRTHDAY JOJO', delay: 19800 },
]

const NOTIF_VISIBLE_MS = 3800

const reveal = 22500
const autoEnter = 29000

export default function Loader({ onDone }) {
  const [active, setActive] = useState([]) // [{...notif, key}]
  const [showReveal, setShowReveal] = useState(false)
  const [exiting, setExiting] = useState(false)
  const [revealStep, setRevealStep] = useState(0)
  const keyRef = useRef(0)

  useEffect(() => {
    const timers = []

    notifications.forEach(n => {
      timers.push(setTimeout(() => {
        const key = keyRef.current++
        setActive(prev => [...prev, { ...n, key }])
        timers.push(setTimeout(() => {
          setActive(prev => prev.filter(p => p.key !== key))
        }, NOTIF_VISIBLE_MS))
      }, n.delay))
    })

    timers.push(setTimeout(() => setShowReveal(true), reveal))

    // reveal steps
    timers.push(setTimeout(() => setRevealStep(1), reveal + 600))
    timers.push(setTimeout(() => setRevealStep(2), reveal + 1400))
    timers.push(setTimeout(() => setRevealStep(3), reveal + 2200))
    timers.push(setTimeout(() => setRevealStep(4), reveal + 3200))

    // auto open after 29s
    timers.push(setTimeout(() => {
      setExiting(true)
      setTimeout(onDone, 700)
    }, autoEnter))

    return () => timers.forEach(clearTimeout)
  }, [])

  function handleEnter() {
    setExiting(true)
    setTimeout(onDone, 700)
  }

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-[#0a0a0a] transition-opacity duration-700 ease-in-out overflow-hidden ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
    >

      {/* Simulated phone screen — centered, mobile-sized */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(360px,92vw)] h-[min(680px,88vh)] bg-[#0e0e0e] rounded-[40px] border border-[rgba(255,255,255,0.08)] shadow-[0_40px_120px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col">

        {/* Status bar */}
        <div className="p-[14px_20px_8px] flex justify-between items-center flex-shrink-0">
          <span className="font-[Inter,sans-serif] text-[0.72rem] text-[#e8e0d5] font-semibold">9:41</span>
          <div className="flex gap-1.5 items-center">
            {/* signal bars */}
            {[3,5,7,9].map((h,i) => (
              <div
                key={i}
                className={`w-[3px] rounded-[1px] ${i < 3 ? 'bg-[#e8e0d5]' : 'bg-[rgba(255,255,255,0.2)]'}`}
                style={{ height: h }}
              />
            ))}
            <div className="w-[22px] h-[11px] border border-[rgba(255,255,255,0.4)] rounded-[3px] ml-1 relative">
              <div className="absolute left-0.5 top-0.5 bottom-0.5 w-[65%] bg-[#e8e0d5] rounded-[1px]" />
              <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-[3px] h-1.5 bg-[rgba(255,255,255,0.3)] rounded-[1px]" />
            </div>
          </div>
        </div>

        {/* Lock screen wallpaper area */}
        <div className="flex-1 flex flex-col items-center pt-[10px] px-0 pb-0 relative overflow-hidden">
          {/* Clock */}
          <div className="font-[Syne,sans-serif] font-extrabold text-[4rem] text-[#e8e0d5] leading-none tracking-[-0.02em] mb-1">9:41</div>
          <div className="font-[Inter,sans-serif] text-[0.8rem] text-[rgba(232,224,213,0.5)] tracking-[0.06em] mb-6">Thursday, July 10</div>

          {/* Notifications stack */}
          <div className="w-full px-3 flex flex-col gap-2 relative">
            {active.map((n, idx) => (
              <div
                key={n.key}
                className="bg-[rgba(30,30,30,0.92)] backdrop-blur-xl rounded-2xl p-[10px_14px] flex items-start gap-2.5 border border-[rgba(255,255,255,0.07)] shadow-[0_4px_24px_rgba(0,0,0,0.4)] animate-[notifIn_0.4s_cubic-bezier(0.34,1.56,0.64,1)]"
              >
                {/* App icon — WhatsApp green */}
                <div className="w-8 h-8 rounded-lg bg-[#25D366] flex items-center justify-center text-base flex-shrink-0">💬</div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="font-[Inter,sans-serif] font-semibold text-[0.75rem] text-[#e8e0d5]">WhatsApp</span>
                    <span className="font-[Inter,sans-serif] text-[0.65rem] text-[#555]">now</span>
                  </div>
                  <div className="font-[Inter,sans-serif] font-medium text-[0.72rem] text-[rgba(232,224,213,0.6)] mb-0.5">
                    <span className="inline-flex items-center align-middle mr-1">
                      {n.type === 'group' ? <GroupIcon /> : <PersonIcon />}
                    </span>
                    {n.chat}
                  </div>
                  <div className="font-[Inter,sans-serif] text-[0.78rem] text-[rgba(232,224,213,0.85)] whitespace-nowrap overflow-hidden text-ellipsis">{n.preview}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Home indicator */}
        <div className="p-[12px_0_16px] flex justify-center flex-shrink-0">
          <div className="w-[120px] h-1 bg-[rgba(255,255,255,0.2)] rounded-[2px]" />
        </div>
      </div>

      {/* Reveal overlay */}
      {showReveal && (
        <div
          onClick={handleEnter}
          className="absolute inset-0 bg-[#0a0a0a] flex flex-col items-center justify-center gap-4 animate-[fadeIn_0.5s_ease] p-[40px_24px] text-center cursor-pointer"
        >
          {revealStep >= 1 && (
            <div className="font-[Inter,sans-serif] text-[clamp(0.9rem,2.5vw,1.1rem)] text-[#444] tracking-[0.1em] animate-[fadeInUp_0.5s_ease_both]">ok but—</div>
          )}
          {revealStep >= 2 && (
            <div className="font-[Inter,sans-serif] text-[clamp(1rem,3vw,1.3rem)] text-[#555] tracking-[0.06em] animate-[fadeInUp_0.5s_ease_both]">shut up. all of you.</div>
          )}
          {revealStep >= 3 && (
            <div className="font-[Syne,sans-serif] font-extrabold text-[clamp(3rem,11vw,7.5rem)] text-[#F2568B] leading-[0.95] tracking-[0.01em] animate-[fadeInUp_0.6s_ease_both]">
              It's Your<br /><span className="text-[#2872A1]">Birthday.</span>
            </div>
          )}
          {revealStep >= 4 && (
            <div className="font-[Inter,sans-serif] text-[clamp(0.8rem,1.5vw,0.95rem)] text-[#F2568B] tracking-[0.12em] mt-2 animate-[fadeInUp_0.5s_ease_both]">Juwairia Suleiman · July 16th · tap anywhere</div>
          )}
        </div>
      )}

      <style>{`
        @keyframes notifIn {
          from { opacity: 0; transform: translateY(-16px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}