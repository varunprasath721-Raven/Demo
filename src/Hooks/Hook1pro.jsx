// import { useState } from "react"


// function Hook1pro()
// {

//     // function incre()
//     // {
//     //     setCount(count+1);
//     // }
//     // const [count,setCount]=useState(0);
//     // return(
//     //     <>
//     //     <h1>Count value is {count}</h1>
//     //     <button onClick={incre}>Increment</button><br />
//     //     <button onClick={()=>{
//     //         setCount(count-1)
//     //     }}>Decrement</button><br />
//     //     <button onClick={()=>{
//     //         setCount(0)
//     //     }}>Reset</button><br />
//     //     </>
//     // )


//     const [name,setName]=useState("anu");
//     const [age,setAge]=useState(23);
// const [arr,setArr]=useState(["anu","devi","priya","kavi"])
// const [data,setData]=useState({name:"anu",age:23,sub:"python"})
// const [valid,setValid]=useState(true);

//     return(
// <>

// {name}
// {age}
// <div>
// {
//         arr.map((item, index) => (
//           <p key={index}>{item}</p>
//         ))
//       }</div>

// {data.name}
// <div>
//       {valid.toString()}
//     </div>
   



// </>
//     )
// }

// export default Hook1pro






import { useState } from "react"
import {data} from './data'



function Hook1pro() {

// const [count,setCount]=useState("arun");
  
  const [totalnoofproducts,setTotalnoofprodcuts]=useState(data.length);
const [products,setProducts]=useState(data);

const handledeleteall=()=>{
  setProducts([]);
  setTotalnoofprodcuts(0);
};
const handledelete=(id)=>{
  const updateproducts=products.filter((x)=>x.id!==id);
  setProducts(updateproducts);
  setTotalnoofprodcuts(updateproducts.length);
};

const handlereset=()=>{
  setProducts(data);
  setTotalnoofprodcuts(data.length);
};

  return (
    <div className="cards">
      <h1>Items in Cart</h1>
      <p>Totalproducts : {totalnoofproducts}</p>
      {products.map((product)=>{
        return <div className="card" key={product.id}>
          <p>{product.name}.Rs.{product.price}</p>
          <button onClick={()=>{handledelete(product.id)}} className="btn-delete">Delete</button>
          <br /><br />
          
          </div>
      })}
<button onClick={()=>{handledeleteall()}} className="btn-delete">Deleteall</button> <br /><br />
          <button onClick={()=>{handlereset()}}>Reset</button>
    </div>
  )
}
export default Hook1pro
