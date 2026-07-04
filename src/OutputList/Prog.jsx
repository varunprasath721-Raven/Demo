export default function Prog()
{
    const demo=[
        "anu","kavi","devi","priya"
    ]
    const data=[
        {id:1,name:"anu",age:23},
        {id:2,name:"kavi",age:24},
        {id:3,name:"priya",age:25},

    ]
    return(
        <>
     <h1>OutputList Program</h1>
     {/* <h3>{demo}</h3>
     <h5>{demo[0]}</h5>
     <h5>{demo[1]}</h5>
     <h5>{demo[2]}</h5>
     <h5>{demo[3]}</h5> */}

<ul>
    {
        demo.map((x)=>
        {
          return  <li>{x}</li>
        })
    }
</ul>
<hr />

<ul>
    {
        demo.map((x,y)=>
        {
          return  <li key={y}>{x}</li>
        })
    }
</ul>


<hr />
<ul>
    {data.map((d)=>{
       return  <li key={d.id}>{d.name} - {d.age}</li>
    })}
</ul>

   </>
    );
}