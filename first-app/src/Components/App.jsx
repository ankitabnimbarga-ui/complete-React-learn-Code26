import About from "./Components/About";
import Contact from "./Components/Contact";
import Homeclass from "./Components/Homeclass";
import Home from "./Home";

// Functional Component
function App() {
    return (
        <>
            <h1>Welcome to React</h1>

            <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Deleniti dolores eaque fugit molestias reprehenderit autem
                vero rem labore suscipit architecto aliquam facere.
            </p>

            <Home />
            <About />
            <Contact />
            <Homeclass />

            <h3>- Thank you</h3>
        </>
    );
}

export default App;