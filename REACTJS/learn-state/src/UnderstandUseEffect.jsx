import React from 'react'
import { useState } from 'react'

const UnderstandUseEffect = () => {
  const [count, setcount] = useState(0);
  const oncounterinc = () => {
    setcount(count + 1)

  }
  const oncounterdec = () => {
    setcount(count - 1)

  }


  return (
    <>
      <h1>Counter app</h1>
      <button>Plus(+1)</button>
      <h3>{count}</h3>
      <button>Subtract(-1)</button>

    </>
  )
}

export default UnderstandUseEffect