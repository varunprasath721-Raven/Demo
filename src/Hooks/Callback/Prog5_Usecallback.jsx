import React, { useCallback, useState, useEffect, use } from "react";



export default function Prog5_Usecallback() {

const [count,setCount]=useState(0);
const [text,setText]=useState('');
// const handleClick=()=>
// {
//     setCount((prev)=>prev+1);
// };

const handleClick=useCallback(()=>{
    setCount((prev)=>prev+1);
},[]);

useEffect(()=>{
    console.log("Handle clicked function refrence changed");
},[handleClick]);


    return(
        <div>
            <h1>useCallback Hook</h1>
            <p>Count :{count}</p>
            <button onClick={handleClick}>Incre-Count</button>
            <br />
            <input type="text" value={text} onChange={(e)=>{setText(e.target.value)}} placeholder="Type something"/>
            <p>Typed Text :{text}</p>
        </div>
    );
}







