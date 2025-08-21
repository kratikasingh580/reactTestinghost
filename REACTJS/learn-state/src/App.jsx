// import { useState } from 'react';

// function App() {
//   const [count, setCount] = useState(7);
//   const [text, setText] = useState("....")

//   return (
//     <>
//       <input type="text" onChange={(e) => setText(e.target.value)} />
//       <button onClick={() => setCount(count + 1)}>
//         click increment {count}
//       </button>
//       <div>
//         <h1>{text}</h1>
//       </div>
//     </>
//   )
// }

// export default App


import React from 'react'
import { useState } from 'react';
import UnderstandUseEffect from './UnderstandUseEffect';

const App = () => {
  const [status, setstatus] = useState('')
  const [item, setitem] = useState('')
  const [time, settime] = useState('')
  return (
    <>
      <div>
        <label htmlFor="status">Order Status:</label>
        <input type="text" id="status" name="order" required value={status} onChange={(e) => setstatus(e.target.value)} /><br></br>

        <label htmlFor="item">Item Name::</label>
        <input type="text" id="item" name="item" required value={item} onChange={(e) => setitem(e.target.value)} /><br></br>

        <label htmlFor="time">Item Prepare Time:</label>
        <input type="text" id="time" name="time" required value={time} onChange={(e) => settime(e.target.value)} /><br></br>

      </div>


      <div>
        <h1><b>HISTORY</b></h1>
        <p>Order : {status}</p>
        <p>Item : {item}</p>
        <p>Time : {time}</p>
      </div>

      <UnderstandUseEffect />

    </>



  )
}

export default App




