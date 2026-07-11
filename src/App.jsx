import { useState } from 'react'
import Loader from './Loader'
import Hero from './Hero'
import Gallery from './Gallery'
import Trivia from './Trivia'
import FutureTravels from './Future'
import ClosingMessage from './Message'

export default function App() {
  const [entered, setEntered] = useState(false)

  return (
    <div className="bg-[#0F1923]">
      {!entered && <Loader onDone={() => setEntered(true)} />}

      {entered && (
        <>
          <Hero />
          <Gallery />
          <Trivia />
          <FutureTravels />
          <ClosingMessage />
        </>
      )}
    </div>
  )
}