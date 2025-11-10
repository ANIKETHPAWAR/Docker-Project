
import './App.css'
import { useState,useEffect } from 'react'
function App() {
  const [message, setMessage] = useState("")
useEffect(() => {
  fetchData()
}, [])

async function fetchData(){
  let res = await fetch("http://localhost:3000/api/message");
  let data = await res.json()
  setMessage(data.message)

}
  return (
   
    <div className='flex justify-center items-center'>
      <h1 className='flex items-center'>
Your message : {message}
      </h1>
    </div>
  )
}

export default App
