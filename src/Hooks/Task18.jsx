import React, { useState } from "react";

function SearchFilter() {
  const [search, setSearch] = useState("");

  const names = ["Anu", "Devi", "Priya", "Kavi", "Raja"];

  const filteredNames = names.filter((name) =>
    name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search Name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredNames.map((name, index) => (
        <p key={index}>{name}</p>
      ))}
    </div>
  );
}

export default SearchFilter;