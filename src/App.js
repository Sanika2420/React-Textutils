
import { useState } from 'react';
import './App.css';
// import About from './components/About';
import Navbar from './components/Navbar';
import TextForms from './components/TextForms';



function App() {
  const[mode, setMode] = useState('light');

  const toggleMode=()=>{
    if(mode === 'light'){
      setMode ('dark');
      document.body.style.backgroundColor='#042743'
    }
    else{
      setMode('light');
      document.body.style.backgroundColor='white'

    }
  }
  return (
  <>
<Navbar title="textutils" mode={mode} togglemode={toggleMode}/>
<div className="container my-3">


  <TextForms heading="Enter the Text to analyze below" mode={mode}/>
</div>

{/* <About/> */}

  </>
  );
}

export default App;
