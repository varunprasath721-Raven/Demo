// import React, { useState } from 'react';

// export default function NameFilter() {
//   const initialNames = ['Alice', 'Bob', 'Charlie', 'David', 'Edward'];

//   // State to manage the search term
//   const [searchTerm, setSearchTerm] = useState('');

//   // Basic filtering logic directly in the component
//   const filteredItems = initialNames.filter((name) =>
//     name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div>
//       <h1>Name Filter without Custom Hook</h1>

//       <input
//         type="text"
//         placeholder="Search name"
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//         style={{ padding: '1rem', fontSize: '1rem' }}
//       />

//       <h3>Filtered Names</h3>
//       <div>
//         {filteredItems.map((name, index) => (
//           <p key={index}>{name}</p>
//         ))}
//       </div>
//     </div>
//   );
// }




import React, { useState } from 'react';
import { useFilter } from './useFilter';

export default function NameFilter() {
  const initialNames = ['Alice', 'Bob', 'Charlie', 'David', 'Edward'];
    const {filteredItems,searchTerm,setSearchTerm,}=useFilter(initialNames);

  return (
    <div>
      <h1>Name Filter without Custom Hook</h1>

      <input
        type="text"
        placeholder="Search name"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: '1rem', fontSize: '1rem' }}
      />

      <h3>Filtered Names</h3>
      <div>
        {filteredItems.map((name, index) => (
          <p key={index}>{name}</p>
        ))}
      </div>
    </div>
  );
}
