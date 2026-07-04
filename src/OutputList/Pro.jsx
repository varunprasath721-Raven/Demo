export default function Pro()
{
    const exam=["varun","shakthi","tuhil"]
    const demo=[
        {id:1,name:"varun",age:21 },
        {id:2,name:"shakthi",age:20},
        {id:3,name:"tuhil",age:17}
    ]
    return(
        <>
        <h1>Output List</h1>
        
<ul>
    {
        exam.map((x)=>
        {
          return  <li>{x}</li>
        })
    }
</ul>
<hr />
<ul>
    {
        exam.map((x,y)=>
        {
            return <li key={y}>{x}</li>
        })
        
    }
</ul>
<hr />
<ul>
    {demo.map((v)=>{
        return <li key={v.id}>{v.name}-{v.age}</li>
    })}
</ul>
        </>
    )
}  