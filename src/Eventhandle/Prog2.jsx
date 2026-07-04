import { useState } from "react"
 
export default function Prog2()
{

const [text,setText]=useState('');


    return(
        <>
    {/* <input type="text" name="name" id="name" onChange={(e)=>setText(e.target.value)}/>     */}

    <select name="" id="" onChange={(e)=>{setText(e.target.value)}}>
        <option value="">choose</option>
        <option value="html">html</option>
        <option value="css">css</option>
        <option value="js">js</option>

    </select>
         
        <h1>You typed is  {text}</h1>
        </>
    )
}