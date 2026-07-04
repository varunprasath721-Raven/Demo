import React, { useState } from 'react';

function Formpro_default() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    let tempErrors = {};
    if (!formData.email.includes('@')) {
      tempErrors.email = 'Email is invalid';
    }
    if (formData.password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 
    if (validate()) {
      alert('Form submitted');
      // Handle form logic
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Email:</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        <input name="email" value={formData.email} onChange={handleChange} />
        {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}
      </div><br />
      <div>
        <label>Password:</label>&nbsp;&nbsp;&nbsp;
        <input name="password" type="password" value={formData.password} onChange={handleChange} />
        {errors.password && <span style={{ color: 'red' }}>{errors.password}</span>}
      </div><br />
      <button type="submit">Login</button>
    </form>
  );
}

export default Formpro_default;





// import React, { useState } from 'react';
// // import Formpro_hook from './Formpro_hook';

// function Formpro_default() {
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     age: '',
//   });

//   const [errors, setErrors] = useState({});

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const validate = () => {
//     const newErrors = {};

//     if (!formData.firstName.trim()) {
//       newErrors.firstName = 'First name is required';
//     }

//     if (!formData.lastName.trim()) {
//       newErrors.lastName = 'Last name is required';
//     }

//     if (!formData.email) {
//       newErrors.email = 'Email is required';
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       newErrors.email = 'Email is invalid';
//     }

//     if (!formData.age) {
//       newErrors.age = 'Age is required';
//     } else if (isNaN(formData.age) || Number(formData.age) <= 0) {
//       newErrors.age = 'Age must be a positive number';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (validate()) {
//       console.log('Form submitted:', formData);
//       alert('Form submitted successfully!');
//       // Reset form (optional)
//       setFormData({
//         firstName: '',
//         lastName: '',
//         email: '',
//         age: '',
//       });
//       setErrors({});
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <div>
//         <label>First Name:</label>
//         <input
//           name="firstName"
//           value={formData.firstName}
//           onChange={handleChange}
//         />
//         {errors.firstName && <p style={{ color: 'red' }}>{errors.firstName}</p>}
//       </div>

//       <div>
//         <label>Last Name:</label>
//         <input
//           name="lastName"
//           value={formData.lastName}
//           onChange={handleChange}
//         />
//         {errors.lastName && <p style={{ color: 'red' }}>{errors.lastName}</p>}
//       </div>

//       <div>
//         <label>Email:</label>
//         <input
//           name="email"
//           type="email"
//           value={formData.email}
//           onChange={handleChange}
//         />
//         {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
//       </div>

//       <div>
//         <label>Age:</label>
//         <input
//           name="age"
//           type="number"
//           value={formData.age}
//           onChange={handleChange}
//         />
//         {errors.age && <p style={{ color: 'red' }}>{errors.age}</p>}
//       </div>

//       <button type="submit">Submit</button>
//     </form>
//   );
// }

// export default Formpro_default;
