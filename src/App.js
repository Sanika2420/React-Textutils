
import { useState } from 'react';
import './App.css';
// import About from './components/About';
import Navbar from './components/Navbar';
import TextForms from './components/TextForms';
import Alert from './components/Alert';



function App() {
  const[mode, setMode] = useState('light');
  const[alert, setAlert] = useState(null);

  const showAlert = (message, type)=>{
    setAlert({
      msg: message,
      type: type
    })

  }
  const toggleMode=()=>{
    if(mode === 'light'){
      setMode ('dark');
      document.body.style.backgroundColor='#042743';
      showAlert("Dark mode has successfully enabled","success");

    }
    else{
      setMode('light');
      document.body.style.backgroundColor='white';
      showAlert("light mode has successfully enabled","success");

    }
  }
  return (
  <>
<Navbar title="textutils" mode={mode} togglemode={toggleMode}/>
<div className="container my-3">
   
   <Alert alert={alert}/>

  <TextForms heading="Enter the Text to analyze below" mode={mode}/>
</div>

{/* <About/> */}

  </>
  );
}

export default App;
