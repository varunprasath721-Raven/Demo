import { useState } from "react"


export default function Prog1()
{



    const[count,setCount]=useState(0)
    // const data=()=>{
    //     console.log("btn was clicked!.");

    // }
    // function data()
    // {
    //     console.log("btn was clicked!.");
    // }
    return(
        <>
<h1>Onlick Program</h1>
<h3>Count is  {count}</h3>
        <button onClick={()=>{{
            setCount(count+1)
        }}}>Click</button>
        
        </>
    )
}