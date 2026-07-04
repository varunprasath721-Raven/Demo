import Child from "./Child";

export default function Parent(y)
{
    return(

        <>
        <h1>Parent name is {y.x}</h1>
        <Child name="anu" age="23"/>
        {/* <Child></Child> */}
        </>
    );
}