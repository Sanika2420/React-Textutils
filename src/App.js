
import { useState } from 'react';
import './App.css';
import About from './components/About';
import Navbar from './components/Navbar';
import TextForms from './components/TextForms';
import Alert from './components/Alert';
// import {
//   BrowserRouter as Router,
//   Switch,
//   Route,
//   Link
// } from "react-router-dom";
import { Routes, Route } from "react-router-dom";


function App() {
  const[mode, setMode] = useState('light');
  const[alert, setAlert] = useState(null);

  const showAlert = (message, type)=>{
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(()=>{
      setAlert(null);
    },1500);

  }
  const toggleMode=()=>{
    if(mode === 'light'){
      setMode ('dark');
      document.body.style.backgroundColor='#042743';
      showAlert("Dark mode has successfully enabled","success");
      document.title="TextUtlis - Dark Mode";

    }
    else{
      setMode('light');
      document.body.style.backgroundColor='white';
      showAlert("light mode has successfully enabled","success");
      document.title="TextUtlis - light Mode";
    }
  }
  return (
  <>
    {/* <Router> */}
  <Navbar title="textutils" mode={mode} togglemode={toggleMode}/>
  <Alert alert={alert}/>
  <div className="container my-3">
     {/* <Switch>
          <Route path="/about">
            <About />
          </Route>
          <Route path="/">
            <TextForms showAlert={showAlert} heading="Enter the text to analyze below" mode={mode}/>
          </Route>
        </Switch> */}
        
    <Routes>
  <Route exact path="/about" element={<About />} />
  <Route exact path="/" element={<TextForms showAlert={showAlert} heading="Enter the Text to analyze below" mode={mode} />} />
</Routes>
    
  </div>
  {/* </Router> */}
  



  </>
  );
}

export default App;
