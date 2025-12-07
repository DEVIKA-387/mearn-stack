// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import'./mystyle.css'
import First from './components/First';
import Second from './components/Second';
import Mycar from './components/Mycar';
import 'bootstrap/dist/css/bootstrap.min.css';
import Mycar1 from './components/Mycar1';

function App() {
//const[const,setCount]=useState(0)  
var comp="first";

const tech= " MERN"
const fun=()=>{
  return "happy jsx programming";
};
var mystyle={
  fontSize: 80,
  fontFamily:'Courier',
  color:'green'
}

  return (
    <>
    <h1>Web development using{tech}</h1>
    <h2>reactjs programming............</h2>
    <h3>Result of 50+50={50+50}</h3>
    <h1 style={{color:"orange"}}>Applying Inline style....</h1>
    <h2>{fun()}</h2>
    <h1 style={{color:"orange"}}>APPLYING</h1>
    <h2 style = {mystyle}>MERN stack prog</h2>
    <h1 className="newcolor">Welcome-----ReactJS JSX programming...</h1>
    <First/>
    <Second/>
    {comp==="first"?<First/>:<Second/>}
    <Mycar brand=" Ford"/>
    <br></br>
    <Mycar1/>
    </>
    
    
  )
}

export default App

