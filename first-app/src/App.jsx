import About from "./Components/Aboutclass";
import Contact from "./Components/Contactclass";
import Home from "./Home";
import Homeclass from "./Components/Homeclass";

// Functinal Component
function App() {
  return(
    <>
    <h1>Welcome to React</h1>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.
               Tempore alias consequuntur nulla corporis blanditiis officiis aperiam eos amet
                quisquam eaque deserunt rem sequi, repudiandae quibusdam explicabo sint eius ratione hic.</p>
              <Home />
              <About />
              <Contact />
              <Homeclass />
               
               <h3>- Thank You</h3>
    </>           
  )
}

export default App;