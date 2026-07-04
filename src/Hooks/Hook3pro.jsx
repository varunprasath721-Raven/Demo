import React, { useState, useEffect, useRef } from 'react';

// export default function Hook3pro() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');


//   useEffect(() => {
//     console.log(email);
//     console.log(password);
//   });

//   const handleLogin = (e) => {
//     e.preventDefault();

//     console.log({ email: email, password: password });
//     setEmail('');
//     setPassword('');
//   };

//   return (
//     <div className="container">
//       <h1>Login Form</h1>
//       <form className="form" onSubmit={handleLogin}>
//         <label htmlFor="email">Email</label> &nbsp;&nbsp;&nbsp;
//         <input type="text" value={email}
//           onChange={(e) => {
//             setEmail(e.target.value);
//           }} /><br /><br />
//         <label htmlFor="password">Password</label>&nbsp;&nbsp;&nbsp;&nbsp;
//         <input
//           type="password"
//           value={password}
//           onChange={(e) => {
//             setPassword(e.target.value);
//           }}
//         /> <br /><br />
//         <button className="btn-submit" type="submit">
//           Login
//         </button>
//       </form>
//     </div>
//   );
// }


 
// Userefernce

export default function Hook3pro() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const refContainer = useRef(null);
  const refContainer1 = useRef(null);


  
  useEffect(() => {
    console.log(email);
    console.log(password);
  });

  const handleLogin = (e) => {
    e.preventDefault();

    const emailAddress = refContainer.current.value;
    const psd=refContainer1.current.value;
    console.log({ email: emailAddress, password: psd });
    setEmail('');
    setPassword('');
    refContainer.current.value = '';
    refContainer1.current.value = '';

  };


  return (
    <div className="container">
      <h1>Login Form</h1>
      <form className="form" onSubmit={handleLogin}>
        <label htmlFor="email">Email</label>&nbsp;&nbsp;&nbsp;
        <input type="text" ref={refContainer} /><br /><br />
        <label htmlFor="password">Password</label>&nbsp;&nbsp;&nbsp;
        <input
          type="password"
          ref={refContainer1}
        /> <br /> <br />
        <button className="btn-submit" type="submit">
          Login
        </button>
      </form>
    </div>
  );
}