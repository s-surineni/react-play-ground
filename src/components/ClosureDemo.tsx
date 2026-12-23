import { useState } from 'react'

function ClosureDemo() {
  const [closureCount, setClosureCount] = useState(0)
  const [functionalCount, setFunctionalCount] = useState(0)

  const addWithClosure = () => {
    setTimeout(() => {
      setClosureCount(closureCount + 1) // reads closureCount from this render
    }, 2000)
  }

  const addWithFunctional = () => {
    setTimeout(() => {
      setFunctionalCount((c) => c + 1) // React supplies the latest value as `c`
    }, 2000)
  }

  return (
    <div>
      <p>Closure: {closureCount}</p>
      <button onClick={addWithClosure}>+1 (closure)</button>

      <p>Functional: {functionalCount}</p>
      <button onClick={addWithFunctional}>+1 (functional)</button>
    </div>
  )
}

export default ClosureDemo
