import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  //let counter = 5
  let [counter, setCounter] = useState(5)
  const incr = () => {
    setCounter(++counter)
    console.log(counter)
  }
  const decr = () => {
    if(counter<=0) return 
    setCounter(--counter)
    console.log(counter)  
  }
  return (
    <>
      <h1>counter using react</h1>
      <h2>counter :{counter}</h2>
      <button onClick={incr}>increase value</button>
      <button onClick={decr}>decrease value</button>
    </>
  )
}

export default App
