import React, { useState, useEffect } from "react";

function DropdownFetch() {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState({});

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then((res) => res.json())
      .then((data) => setUser(data));
  }, [userId]);

  return (
    <>
      <select onChange={(e) => setUserId(e.target.value)}>
        <option value="1">User 1</option>
        <option value="2">User 2</option>
        <option value="3">User 3</option>
      </select>

      <h3>{user.name}</h3>
    </>
  );
}

export default DropdownFetch;