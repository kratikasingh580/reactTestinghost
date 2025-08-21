import React from 'react'
import Parent from './Parent'

const SubMain = (props) => {
  console.log(props.data)
  return (
    <div>
      <h1>SubMain</h1>
      <Parent data={"winner"}></Parent>
    </div>
  )
}

export default SubMain
