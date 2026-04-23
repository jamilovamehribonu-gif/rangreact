import './App.css';
import { useState } from 'react';

function App() {
const [rang, setRang]=useState("")
function handleRed(){
 setRang("red")
}
function handleGreen(){
  setRang("green")
 }
 function handleBlue(){
  setRang("blue")
 }

  return (
    <div className="App">
      <header className={`App-header ${rang}`}>
     <div  >

     <div className='flex'>
      <div onClick={handleRed} >
     <button className="red">Yellow</button>
     </div>

      <div onClick={handleGreen}>
      <button  className='green'>Orange</button>
      </div>

    <div onClick={handleBlue}  >
    <button className='blue'>Blue</button>
    </div>
     </div>

     </div>
      </header>
    </div>
  );
}

export default App;