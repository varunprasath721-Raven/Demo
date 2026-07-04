import React, { useState, useEffect } from "react";
import { db } from "./firebase";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore";

function Crud() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [users, setUsers] = useState([]);

  const [editId, setEditId] = useState(null);

  const usersCollection = collection(db, "users");

  // Read Data
  const getUsers = async () => {
    const data = await getDocs(usersCollection);

    const userList = data.docs.map((doc) => ({
      ...doc.data(),
      id: doc.id,
    }));

    setUsers(userList);
  };

  useEffect(() => {
    getUsers();
  }, []);

  // Create Data
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email) {
      alert("Fill all fields");
      return;
    }

    if (editId) {
      const userDoc = doc(db, "users", editId);

      await updateDoc(userDoc, {
        name,
        email,
      });

      setEditId(null);
    } else {
      await addDoc(usersCollection, {
        name,
        email,
      });
    }

    setName("");
    setEmail("");

    getUsers();
  };

  // Delete Data
  const handleDelete = async (id) => {
    const userDoc = doc(db, "users", id);

    await deleteDoc(userDoc);

    getUsers();
  };

  // Edit Data
  const handleEdit = (user) => {
    setName(user.name);
    setEmail(user.email);
    setEditId(user.id);
  };

  return (
    <div style={{ width: "80%", margin: "20px auto" }}>
      <h2>Firebase CRUD Operation</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br /><br />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br /><br />

        <button type="submit">
          {editId ? "Update" : "Save"}
        </button>
      </form>

      <br />

      <table
        border="1"
        cellPadding="10"
        width="100%"
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user, index) => (
            <tr key={user.id}>
              <td>{index + 1}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>

              <td>
                <button
                  onClick={() => handleEdit(user)}
                >
                  Edit
                </button>

                &nbsp;

                <button
                  onClick={() => handleDelete(user.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Crud;