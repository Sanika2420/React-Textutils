import React, {useState} from 'react'


export default function TextForms(props) {
const handleUpClick = ()=>{
  // console.log("Uppercase was clicked"+ text);
  let newText = text.toUpperCase();
  setText(newText)
  props.showAlert("Converted to Uppercase","success");
}

const handleLoClick = ()=>{
  // console.log("Uppercase was clicked"+ text);
  let newText = text.toLowerCase();
  setText(newText)
   props.showAlert("Converted to Lowercase","success");
  
}

const handleOnChange = (event)=>{
  // console.log("On change");
  setText(event.target.value);
}

const handleClearClick = ()=>{
  // console.log("Uppercase was clicked"+ text);
  let newText = ' ';
  setText(newText)
     props.showAlert("Text cleared","success");

}

const handleCapitalizedClick = ()=>{
  // console.log("Uppercase was clicked"+ text);
  let newText = text
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  setText(newText)
     props.showAlert("Capitalized successfully","success");

}


  const [text, setText] = useState('');

  return (
    <>
    <div className="container" style={{color: props.mode=== 'dark' ? 'white':'#042743'}} >
    <h1>{props.heading} </h1>
    <div className="mb-3">
    <textarea className="form-control" value={text}  onChange={handleOnChange} style={{backgroundColor: props.mode=== 'dark' ? 'grey':'white', color: props.mode === 'dark' ? 'white':'#042743'}} id="mybox" rows="8"></textarea>
    </div>
    <button className="btn btn-primary mx-2"  onClick={handleUpClick}>Convert to uppercase</button>
    <button className="btn btn-primary mx-2"  onClick={handleLoClick}>Convert to Lowercase</button>
    <button className="btn btn-primary mx-2"  onClick={handleClearClick}>Clear Text</button>
    <button className="btn btn-primary mx-2"  onClick={handleCapitalizedClick}>Capitalize Text</button>


    
    </div>
    <div className="container my-3" style={{color: props.mode=== 'dark' ? 'white':'#042743'}}>
      <h1>Your text summary</h1>
      <p>{text.split(" ").length} words and {text.length} characters</p>
      <p>{0.008 * text.split(" ").length} Minutes read</p>
      <h2>Preview</h2>
      <p>{text.length>0?text:"Enter something to preview"}</p>
    </div>
    </>
  )
}
