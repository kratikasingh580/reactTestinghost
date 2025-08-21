import React from 'react'
import { useState } from 'react'

const App = () => {
  const [name, setname] = useState()
  const [PhoneNumber, setPhonenumber] = useState('')
  const [email, setemail] = useState('')
  const [password, setpassword] = useState('')
  const [showdata, setshowdata] = useState(false)


  const handledata = (e) => {
    e.preventDefault();
    console.log("name is : ", name)
    console.log("phoneNumber is :", PhoneNumber)
    console.log("email is :", email)
    console.log("password is:", password)
    setshowdata(true);

  }

  const handleDelete = (e) => {
    e.preventDefault();
    setname('');
    setPhonenumber('');
    setemail('');
    setpassword('');
    setshowdata(false);
  }

  return (
    <>
      <div className='container'>
        <form>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="username" required value={name} onChange={(e) => setname(e.target.value)} /><br></br>

          <label htmlFor="PhoneNumber">Phone-Number:</label>
          <input type="PhoneNumber" id="PhoneNumber" name="PhoneNumber" required value={PhoneNumber} onChange={(e) => setPhonenumber(e.target.value)} /><br></br>

          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="useremail" required value={email} onChange={(e) => setemail(e.target.value)} /><br></br>

          <label htmlFor="password">Password:</label>
          <input type="password" id="password" name="userpassword" required value={password} onChange={(e) => setpassword(e.target.value)} /><br></br>


          <input type="submit" value="Submit" onClick={handledata} /><br></br>
          <input type="delete" value="delete" onClick={handleDelete} /><br></br>
        </form>

        <table style={{ width: "100%", marginTop: "20px" }}>
          <thead>
            <tr>
              <th style={{ border: "1px solid", padding: "8px" }}>USER</th>
              <th style={{ border: "1px solid", padding: "8px" }}>E-MAIL</th>
              <th style={{ border: "1px solid", padding: "8px" }}>PHONE</th>
              <th style={{ border: "1px solid", padding: "8px" }}>PASSWORD</th>
            </tr>
          </thead>
          <tbody>

            <tr>
              <td style={{ border: "1px solid", padding: "50px" }}>{name}</td>
              <td style={{ border: "1px solid", padding: "50px" }}>{email}</td>
              <td style={{ border: "1px solid", padding: "50px" }}>{PhoneNumber}</td>
              <td style={{ border: "1px solid", padding: "50px" }}>{password}</td>
            </tr>

          </tbody>
        </table>




      </div>
    </>
  )
}

export default App






// import React from 'react'
// import New from './new'

// const App = () => {
//   return (
//     <div>
//       <New />
//     </div>
//   )
// }

// export default App



// import React from 'react'

// const App = () => {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default App

