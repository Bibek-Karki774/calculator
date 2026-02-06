import { useState } from "react"
import Button from "./Components/Button"
import Input from "./Components/Input"
import "./index.css"
function App() {
  const [currVal, setValue]= useState("");
  const btnClicked= (event)=>{
  
    const btnName= event.target.value
    
    

    
    if(btnName==="="){
      const result= eval(currVal);
      setValue(result);
    }
    else if(btnName==="AC"){
      setValue("");
    }
    else if(btnName==="+/-"){
      let newValue= currVal * -1;
      setValue(newValue);
    }
    else if(btnName==="%"){
      let newValue= currVal / 100;
      setValue(newValue);
    }
    else{
    let newValue= currVal + event.target.value;
    setValue(newValue);
    }

  }


 
 

  return (
    
    <div id="main">
      <div id="input-section">
        <Input currVal={currVal} />
      </div>

      <div id="button-section">
       <Button btnClicked={btnClicked} />
      </div>

    </div>
    

  )
}
export default App
