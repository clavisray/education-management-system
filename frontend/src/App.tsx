import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage"
import Signup from "./pages/Signup"
import Signin from "./pages/Signin"
import About from "./pages/About/About"
import Mobile from "./pages/Mobile/Mobile"
import Contact from "./pages/Contact/Contact"



function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path ="/" element={<Homepage /> } />
          <Route path ="/signup" element={<Signup /> } />
          <Route path ="/signin" element={<Signin /> } />
          <Route path ="/about" element={<About /> } />          
          <Route path ="/mobile" element={<Mobile /> } />          
          <Route path ="/contact" element={<Contact /> } />          
                    
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App