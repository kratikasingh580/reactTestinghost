import React from 'react'

const Form = () => {
  return (
    <>
      <div>
        <label for="exampleFormControlInput1" className="form-label">Enter your name</label>
        <input type="email" class="form-control" id="exampleFormControlInput1" placeholder="Enter your name"></input>
      </div>
      <div>
        <label for="exampleFormControlInput1" className="form-label">Enter your email</label>
        <input type="email" class="form-control" id="exampleFormControlInput2" placeholder="Enter your email"></input>
      </div>
      <div>
        <label for="exampleFormControlInput1" className="form-label">Mobile Number</label>
        <input type="email" class="form-control" id="exampleFormControlInput3" placeholder="Mobile number"></input>
      </div>
      <div>
        <label for="inputPassword5" className="form-label">Password</label>
        <input type="password" id="inputPassword5" class="form-control" aria-describedby="passwordHelpBlock"></input>
      </div>
      <button type="button" className="btn btn-primary">Sign Up</button>
    </>
  );
};

export default Form;
