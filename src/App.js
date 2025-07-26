
import './App.css';
// import About from './components/About';
import Navbar from './components/Navbar';
import TextForms from './components/TextForms';

function App() {
  return (
  <>
<Navbar title="textutils"/>
<div className="container my-3">


  <TextForms heading="Enter the Text to analyze below"/>
</div>

{/* <About/> */}

  </>
  );
}

export default App;
