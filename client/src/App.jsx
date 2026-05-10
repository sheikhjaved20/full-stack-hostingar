import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    // Fetch data from the API
    const fetchData = async () => {
      const response = await fetch("http://localhost:4000/api/message");
      const data = await response.json();
      console.log(data);
      setMessage(data.message);
    };
    fetchData();
  }, []);
  return (
    <>
      <h1>Welcome to the App</h1>
      <p>This is a simple application demonstrating a full-stack setup.</p>
      <h2>{message}</h2>
    </>
  );
}

export default App;
