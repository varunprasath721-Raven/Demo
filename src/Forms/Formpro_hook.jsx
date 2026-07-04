import React from 'react';
import { useForm } from 'react-hook-form';

function Formpro_hook() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    alert(JSON.stringify(data));
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>Email:</label>
        <input {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } })} />
        {errors.email && <span>{errors.email.message}</span>}
      </div>
      <div>
        <label>Password:</label>
        <input type="password" {...register('password', { required: true, minLength: { value: 6, message: 'Minimum 6 characters' } })} />
        {errors.password && <span>{errors.password.message}</span>}
      </div>
      <button type="submit">Register</button>
    </form>
  );
}

export default Formpro_hook;
