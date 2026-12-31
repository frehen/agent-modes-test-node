import { useState } from 'react'
import { shout, whisper } from './text.ts'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main>
      <h1>{shout('Counter')}</h1>
      <p>{whisper('Counter')}</p>
      <button type="button" onClick={() => setCount((count) => count + 1)}>
        Count is {count}
      </button>
    </main>
  )
}

export default App
