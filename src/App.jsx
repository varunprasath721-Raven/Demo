// import { Fragment } from "react"


// function App() {
//   // js code

//   return(
//     // html code or css
//   //  <div>
  //   <h1>hello</h1>
  //   <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repellat necessitatibus placeat earum ratione quaerat quae iusto veritatis. Non aliquam officiis veniam? Eveniet inventore delectus nam deleniti aperiam dolor culpa tenetur?</p>
  //  </div>

//   <>
//   <h1>welcome</h1>
//   <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eaque fugit harum suscipit recusandae quod laboriosam molestiae vel corporis accusantium quasi? Deleniti soluta at suscipit aperiam praesentium eum temporibus eveniet nihil?</p>
//   </>


// //   <Fragment>
// // <h1>hello</h1>
// // <h2>hiii</h2>
// // <h3>hey</h3>
// //   </Fragment>

//   )
// }

// export default App








 
import { Routes, Route } from 'react-router-dom';
import Navbar from '../src/Routerprograms/Componentpro/Navbar.jsx';
import Home from '../src/Routerprograms/Pages/Home.jsx';
import About from '../src/Routerprograms/Pages/About.jsx';
import Service from '../src/Routerprograms/Pages/Service.jsx';
import Contact from '../src/Routerprograms/Pages/Contact.jsx';

function App() {
  return (
    <>
      <Navbar />
      <div style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Service />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
