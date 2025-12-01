import { useState } from "react"
import Navbar from "./layout/Navbar/Navbar"
import Content from "./layout/content/Content"

function App() {
      const [active, setActive] = useState('Dashboard') 

  return (
    <div className="w-f-ull h-full ">
      <Navbar active={active} setActive={setActive}/>
       <Content active={active}/> 
    </div>

  )
}

export default App
