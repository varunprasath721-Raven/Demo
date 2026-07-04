import "./Demo.css"
import Work from "./Work.module.css" 
import styled from "styled-components";
import Button from "@mui/material/Button";
import 'bootstrap/dist/css/bootstrap.min.css';

function Demo(){

    const StyledButton = styled.button`
  background-color: #3b82f6;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;

  &:hover {
    background-color: #1d4ed8;
  }
`;

    return(

   <>
   
    <p style={{color:"red"}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum maxime, aliquam dicta iure voluptates quasi tenetur 
        cum quas consectetur, eaque necessitatibus nisi velit aliquid veniam itaque asperiores cupiditate qui tempora.</p>
   <div id="one">
    Hello am yusing external css
   </div>

   <h1 className={Work.ee}>Css Modules </h1>
   <div className={Work.dd}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis, temporibus praesentium, porro vitae dignissimos possimus corrupti itaque 
    recusandae omnis minima nam eum quod accusamus inventore maxime molestias a velit ad!</div>


<StyledButton>Styled Component Button</StyledButton>


<Button variant="contained" color="primary">
      MUI Button
    </Button>


    <button className="btn btn-primary">
      Bootstrap Button
    </button>
<div className="min-h-screen bg-gray-100 flex items-center justify-center">
      
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center w-80">
        
        <h1 className="text-3xl font-bold text-blue-600 mb-4">
          Tailwind CSS
        </h1>

        <p className="text-gray-600 mb-6">
          Tailwind CSS integrated with React.js
        </p>

        <button className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
          Click Me
        </button>

      </div>

    </div>



   </>
)
}
export default Demo