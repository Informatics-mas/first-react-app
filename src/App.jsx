//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import './App.css'

//function App() {
//
//   const animals= ["dog", "cat", "hamster", "rabbit", "turtle"];
//
//  return (
//    <div>
//      <h1>Animals </h1>
//      <ul>
//        {animals.map((animal) => {
//          return <li key={animal}>{animal}</li>
//        })}
//      </ul>
//    </div>
//  )
//
//}

function Button({ text = "Click Me!", color = "blue", fontSize = 12, handleClick }) {
  const buttonStyle = {
    color: color,
    fontSize: fontSize + "px"
  };

  return (
    <button onClick={handleClick} style={buttonStyle}>
      {text}
    </button>
  );
}

export default function App() {
  const handleButtonClick = () => {
    window.location.href = "https://www.google.com";
  };

  return (
    <div>
      <Button handleClick={handleButtonClick} />
    </div>
  );
}






