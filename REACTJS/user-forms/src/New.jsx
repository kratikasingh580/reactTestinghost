// import React from 'react'
// import { useState } from 'react'

// const New = () => {
//   const [name, setname] = useState('')
//   const [PhoneNumber, setPhonenumber] = useState('')
//   const [email, setemail] = useState('')
//   const [password, setpassword] = useState('')
//   const [showdata,setshowdata]=useState(false)


//   const handledata = (e) => {
//     e.preventDefault();
//     console.log("name is : ", name)
//     console.log("phoneNumber is :", PhoneNumber)
//     console.log("email is :", email)
//     console.log("password :", password)
//     setshowdata(true);
//   }

//   return (
//      <>
//       <div className='container'>
//         <form>
//           <label htmlFor="name">Name:</label>
//           <input type="text" id="name" name="username" required value={name} onChange={(e) => setname(e.target.value)} />

//           <label htmlFor="PhoneNumber">Phone-Number:</label>
//           <input type="PhoneNumber" id="PhoneNumber" name="PhoneNumber" required value={PhoneNumber} onChange={(e) => setPhonenumber(e.target.value)} />


//           <label htmlFor="email">Email:</label>
//           <input type="email" id="email" name="useremail" required value={email} onChange={(e) => setemail(e.target.value)} />

//           <label htmlFor="password">Password:</label>
//           <input type="password" id="password" name="userpassword" required value={password} onChange={(e) => setpassword(e.target.value)} />


//           <input type="submit" value="Sign up" onClick={handledata} />
//         </form>

//       </div>
//         {showdata && (
//         <table border="1" cellPadding="5">
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Phone-Number</th>
//               <th>Email</th>
//               <th>Password</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td>{name}</td>
//               <td>{PhoneNumber}</td>
//               <td>{email}</td>
//               <td>{password}</td>
//             </tr>
//           </tbody>
//         </table>
//       )}
//     </>


//   )
// }

// export default New
