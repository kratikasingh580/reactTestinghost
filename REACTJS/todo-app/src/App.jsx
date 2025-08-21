import { useState } from "react"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div class="container">
        <div className="mainHeading">
          <h1>To Do App</h1>
        </div>
        <div className="row">
          <div className="col-md-4">
            <label for="exampleFormControlInput1" class="form-label">Enter your name</label>
            <input type="email" class="form-control" id="exampleFormControlInput1" placeholder="name@example.com"></input>
          </div>
          <div className="col-md-4">
            <div className="col-md-4">
              <label for="datePicker" class="form-label">Date</label>
              <input type="date" class="form-control" id="datePicker" placeholder="Enter Your Date"></input>
            </div>
          </div>
          <div className="col-md-4"><button type="button" class="btn btn-primary">Submit</button></div>
        </div>
      </div>
    </>
  )
}

export default App