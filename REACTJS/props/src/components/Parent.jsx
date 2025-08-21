import React from 'react'
import Child from './Child'

const Parent = (props) => {
  console.log(props.data)
  return (
    <div>
      <h1>Parent</h1>
      <Child data={"winner"}></Child>
    </div>
  )
}

export default Parent
