import React from 'react'
import { useState } from "react";

export default function TextForm(props) {
     const [text,setText] = useState("");

    const handleUppercase = ()=>{
        setText(text.toUpperCase())
    };
    const handleLowercase = ()=>{
        setText(text.toLowerCase())
    };
    const handleResetcase = ()=>{
        setText("")
    };
    const handleCopy = ()=>{
    navigator.clipboard.writeText(text)
    };
  return (
    <div>
      <div className="form-field mx-5" >
  
  <textarea
     rows={10}
          className="form-control"id="exampleFormControlTextarea"value={text}onChange={(e) => setText(e.target.value)}
        ></textarea>
</div>
   <div className='buttons my-4 mx-5 d-flex gap-3'>
     <button  className="btn btn-primary text-white rounded-1" onClick={handleUppercase}>Convert to UpperCase</button>
    <button className="btn btn-primary text-white rounded-1" onClick={handleLowercase}>
  Convert to Lowercase
</button>
    <button  className="btn btn-primary text-white rounded-1" onClick={handleResetcase}>Reset all Text</button>
    <button  className="btn btn-primary text-white rounded-1" onClick={handleCopy}>Copy Text</button>
   </div>

   <div className='mx-5'>
  <h1>Text Summary</h1>
  <p>Total Words: {text.split(/\s+/).filter((word) => word !== "").length}</p>
  <p>Total Characters: {text.length}</p>
  <p>Reading Time: {0.008 * text.split(/\s+/).filter((word) => word !== "").length} Minutes</p>
  <h3>Preview</h3>
  <p>{text}</p>
  
</div>

<hr />
<div className='mx-5 my-5' >

    <table className={props.mode === 'dark' ? 'table table-dark' : 'table table-light'}>

<tbody>
 
  <tr>
    <th scope="row">3</th>
    <td>Ameer</td>
    <td>Hamza</td>
    <td>contact.hamza.2006@gmail.com</td>
  </tr>
</tbody>
</table>
</div>

    </div>
  )
}
