import { useState } from 'react'
import './App.css'
import { useEffect } from 'react'

function App() {
  const [count, setCount] = useState("------")
  useEffect(() => {
    fetch("/api/msg")
      .then((res) => res.json()) // 1. Convert response to JSON
      .then((data) => {
        console.log(data); // 2. Now you can see the actual data
        setCount(data.msg || "======");
      })
      .catch((err) => console.error("Fetch error:", err));
  }, []);
  return (
    <>
        <b>Fetched Message:  </b>
        <h2>{count}</h2>
    </>
  )
}

export default App
