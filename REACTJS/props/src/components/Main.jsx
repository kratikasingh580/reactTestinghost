import React from 'react'
import SubMain from './SubMain'

const Main = (props) => {
  console.log(props.data);

  // const onEventCall = (data) => {
  // console.log("Event Calling...",data);
  // }

  function onEventCall(data) {
    console.log("Event calling...", data);
  }

  const onHandleChange = (e) => {
    console.log(e.target.value);
  };


  return (
    <div>
      <h1>Main Parent</h1>
      {/* <input type="text" onChange={(event) => console.log(event.target.value)} /> */}
      <input type="text" onChange={onHandleChange} />
      <button onClick={() => onEventCall("Text")}>Click Event</button>
      <SubMain data={props.data}></SubMain>

    </div>
  );
};

export default Main;
