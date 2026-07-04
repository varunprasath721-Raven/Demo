import { useEffect, useState } from "react"

// function Hook2pro()
// {
//     const [count,setCount]=useState(0);


// useEffect(()=>{
// console.log("this is useeffect program");
// },[count])
//     return(
//         <>
// <h1>Count value is {count}</h1>
//          <button onClick={()=>{setCount(count+1)}}>Increment</button><br />
//         </>
//     )
// }

// export default Hook2pro



export default  function Hook2pro()
{

    const [users,setUsers]=useState([]);
const [loading,setLoading]=useState(true);



// async function fetchusers()
// {
//     try {
//         const res= await fetch('https://68a6d6a2639c6a54e9a007e9.mockapi.io/api/sample/users');
//         // console.log(res);
//         const data=await res.json();
//         console.log(data);
        
//     } catch (error) {
        
//     }
// }
fetchusers()
    async function fetchusers()
    {
        try{
            const response=await fetch('https://api.github.com/users');
            // console.log(response)
            const result=await response.json();
            // console.log(result);
            setUsers(result);
            setLoading(false);
        }
        catch(error){
            setLoading(false);
        }
    }
    // fetchusers();
    // useEffect(()=>{fetchusers();},[]);
    
useEffect(()=>{
    setTimeout(()=>{
        fetchusers();
    },3000);
},[]);
if(loading)
{
    return(<p>Loading....</p>)
}
if(!loading)
{
return(
<div>
        <h1>Github Users</h1>
        <ul>
            {users.map((user)=>{
                const {id,avatar_url,login,html_url}=user;
                return(
                    <li key={id}>
<img src={avatar_url} alt={login} height={"200px"} width={"200px"}/>
<p>{login}</p>
<a href={html_url} target="_blank">Profile</a>

                    </li>
                );

})}
        </ul>
</div>        
    );
}
}