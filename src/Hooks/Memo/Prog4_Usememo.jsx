import React, { useState, useMemo, useEffect } from 'react';

export default function Prog4_Usememo() {
  const [sortOrder, setSortOrder] = useState('asc');
  const [items, setItems] = useState([5, 3, 8, 1, 2]);

  // Without Memory 
  
  // const sortedItems = items.sort((a, b) => {
  //   console.log('Sorting items without memory');
  //   return sortOrder === 'asc' ? a - b : b - a;
  // });
  

// //   // With useMemo
  const sortedItems = useMemo(() => {
    console.log('Sorting items...');
    return items.slice().sort((a, b) => {
      return sortOrder === 'asc' ? a - b : b - a;
    });
  }, [items, sortOrder]);

  return (
    <div>
      <h1>Sorting Example (With useMemo)</h1>
      {sortedItems.map((item, index) => (
        <span key={index}>{item}</span>
      ))}
      <br />
      <button
        onClick={() =>
          setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
        }
        className="btn-sm"
      >
        Toggle Sort Order
      </button>
    </div>
  );
}
