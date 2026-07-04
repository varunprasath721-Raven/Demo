import Chil from "./Chil";

export default function Par(y)
{
    return(

        <>
        <h1>Parent name is {y.v}</h1>
        <Chil name="anu" age="23"/>
        {/* <Chil></Chil> */}
        </>
    );
}
