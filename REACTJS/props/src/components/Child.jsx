import React from 'react'

const Child = (props) => {
  console.log(props.data)
  return (
    <div>
      <h1>child {props.data}</h1>

    </div>
  )
}

export default Child;
