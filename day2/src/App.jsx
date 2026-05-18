import { useState } from 'react'
import './App.css'
import ManualForm from './ManualForm.jsx'
import HookForm from './HookForm.jsx'
function App() {
  
  const [tab,setTab]=useState("manual");

  return (
    <>

    <div className='tab'>
     <h1>REACT FORMS</h1>
      
     <div className='tab-buttons'>
       <button 
         className={tab === "manual" ? "tab-btn active" : "tab-btn"}
         onClick={()=>setTab("manual")}
       >
         Manual Form
       </button>
       <button 
         className={tab === "rhf" ? "tab-btn active" : "tab-btn"}
         onClick={()=>setTab("rhf")}
       >
         React Hook Form
       </button>
     </div>
     <div className='form-container'>
       {tab==="manual"?<ManualForm/>:<HookForm/>}
     </div>

    </div>  
     
    </>
  )
}

export default App
