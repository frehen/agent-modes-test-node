import { useState } from 'react'

const MAX_COUNT = 10

function App() {
  const [count, setCount] = useState(0)

  return (
    <main>
      <h1>Counter</h1>
      <button type="button" onClick={() => setCount((count) => Math.min(count + 1, MAX_COUNT))}>
        Count is {count}
      </button>
    </main>
  )
}

export default App
