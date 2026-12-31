import { useState } from 'react'
import { increment } from './counter.ts'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main>
      <h1>Counter</h1>
      <button type="button" onClick={() => setCount(increment)}>
        Count is {count}
      </button>
    </main>
  )
}

export default App
