import { useState } from 'react'


const questions = [
  {
    question: "What's Jojo's go-to comfort food after a long day?",
    options: ['Burger', 'Pizza', 'Qurasa', 'Pasta'],
    correctIndex: 1,
  },
  {
    question: "Where did Jojo take her first solo trip? ",
    options: ['Nairobi', 'Dubai', 'Cairo', 'Rwanda'],
    correctIndex: 0,
  },
  {
    question: "What's Jojo's most-used emoji in the group chat?",
    options: ['🥰', '🤣', '😔', '😷'],
    correctIndex: 1,
  },
  {
    question: "Where was Jojo's first job? [FILL IN]",
    options: ['Netherland Red Cross', 'Almassra', 'UN', 'Bank of Faisal'],
    correctIndex: 1,
  },
  {
    question: "Where did jojo first travel with lama?",
    options: ['Kassala', 'Cairo', 'kenya', 'Rwanda'],
    correctIndex: 1,
  },
  {
    question: "Who is Jojo favourite person?",
    options: ['Lama', 'Elaf', 'Ola', 'no one'],
    correctIndex: 0,
  },
]

export default function Trivia() {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState(null)
  const [revealed, setRevealed] = useState(false)

  const q = questions[current]
  const isLast = current === questions.length - 1

  function handleSelect(i) {
    if (revealed) return
    setSelected(i)
    setRevealed(true)
  }

  function handleNext() {
    if (isLast) return
    setCurrent(c => c + 1)
    setSelected(null)
    setRevealed(false)
  }

  return (
    <section className="relative min-h-screen bg-[#0F1923] flex flex-col items-center justify-center px-6 py-20">

      <div className="font-[Inter,sans-serif] text-[0.75rem] text-[#CBDDE9] tracking-[0.2em] uppercase mb-3">
        Question {current + 1} of {questions.length}
      </div>

      <h2 className="font-[Syne,sans-serif] font-extrabold text-[clamp(1.8rem,4vw,2.8rem)] text-[#F2568B] text-center mb-4">
        So... Do You Even Know Jojo?
      </h2>

      {/* progress dots */}
      <div className="flex gap-2 mb-12">
        {questions.map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full ${
              i === current ? 'bg-[#F2568B]' : i < current ? 'bg-[#2872A1]' : 'bg-[#152533]'
            }`}
          />
        ))}
      </div>

      <div className="w-full max-w-[560px]">
        <div className="font-[Syne,sans-serif] font-bold text-[1.4rem] text-[#e8e0d5] text-center mb-8 leading-snug">
          {q.question}
        </div>

        <div className="flex flex-col gap-3">
          {q.options.map((opt, i) => {
            const isCorrect = i === q.correctIndex
            const isPicked = i === selected

            let stateClasses = 'bg-[#152533] border-[rgba(255,255,255,0.08)] text-[#CBDDE9] hover:border-[#2872A1]'
            if (revealed && isCorrect) {
              stateClasses = 'bg-[#152533] border-[#4ADE80] text-[#e8e0d5]'
            } else if (revealed && isPicked && !isCorrect) {
              stateClasses = 'bg-[#152533] border-[#b52a2a] text-[#e8e0d5]'
            } else if (revealed) {
              stateClasses = 'bg-[#152533] border-[rgba(255,255,255,0.05)] text-[rgba(232,224,213,0.4)]'
            }

            return (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                disabled={revealed}
                className={`font-[Inter,sans-serif] text-[0.95rem] text-left px-5 py-4 rounded-xl border transition-all duration-200 ${stateClasses}`}
              >
                {opt}
                {revealed && isCorrect && <span className="ml-2">✓</span>}
                {revealed && isPicked && !isCorrect && <span className="ml-2">✗</span>}
              </button>
            )
          })}
        </div>

        {revealed && (
          <div className="mt-8 flex justify-center">
            {!isLast ? (
              <button
                onClick={handleNext}
                className="font-[Inter,sans-serif] font-semibold text-[0.85rem] text-[#0F1923] bg-[#F2568B] px-6 py-3 rounded-full tracking-[0.05em] uppercase hover:opacity-90 transition-opacity"
              >
                Next Question
              </button>
            ) : (
              <div className="font-[Inter,sans-serif] text-[0.85rem] text-[#CBDDE9] tracking-[0.05em] text-center">
                That's all six — let's see the future.
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}