
import ProductCard from "./ProductCard" 
import NavBar from "./NavBar"
 import SignUp from "./SignUp"
 import SignIn from "./SignIn"
 import HomePage from "./HomePage"
 import {Routes,Route} from 'react-router-dom'
function App() {
 
  return (
    
     <Routes>
      
      {/* <div className="flex justify-center items-center min-h-screen gap-5">
    //     <ProductCard/>
    //     <ProductCard/>
    //   </div> */}
      {/* <NavBar/> */}
       {/* <SignIn/> */}
  
<Route path="/signup" element= {<SignUp/>}/>
<Route path="/signin" element={<SignIn/>}/>
<Route path="/home" element={<HomePage/>}/>
<Route path="/navbar" element={<NavBar/>}/>

    </Routes>
  )
}

export default App
