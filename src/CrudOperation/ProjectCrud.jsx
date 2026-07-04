import React, { useEffect, useState } from "react";
import axios from "axios";
import "./style.css";


const API_URL = "https://6a02b5b00d92f63dd253f673.mockapi.io/demo/users";

function ProjectCrud() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", avatar: "" });
  const [editId, setEditId] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(API_URL);
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(`${API_URL}/${editId}`, form);
        setEditId(null);
      } else {
        await axios.post(API_URL, form);
      }

      setForm({ name: "", email: "", avatar: "" });
      fetchUsers();
    } catch (err) {
      console.error("Error submitting form:", err);
    }
  };

  const deleteUser = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchUsers();
    } catch (err) {
      console.error("Error deleting user:", err);
    }
  };

  const editUser = (user) => {
    setForm({ name: user.name, email: user.email, avatar: user.avatar });
    setEditId(user.id);
  };

  return (
    <div className="container">
      <h1>User Management CRUD</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Avatar URL"
          value={form.avatar}
          onChange={(e) => setForm({ ...form, avatar: e.target.value })}
          required
        />
        <button type="submit">{editId ? "Update User" : "Add User"}</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Avatar</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr> 
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr><td colSpan="4">Loading...</td></tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td><img src={user.avatar} alt="avatar" className="avatar" /></td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <button className="edit" onClick={() => editUser(user)}>Edit</button>
                  <button className="delete" onClick={() => deleteUser(user.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ProjectCrud;
