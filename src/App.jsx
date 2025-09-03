
import { useState } from 'react';
import './App.css';
import {store} from "./Redux/store";



function App() {

  const datastore = store;

  const [value , setvalue] = useState(0);




  function increment () {
    console.log(datastore.dispatch({type:"INACRIMENT"}));
    console.log(datastore.getState().count);
  }

  function dicriment () {
    console.log(datastore.dispatch({type:"DICRIMENT"}));
    console.log(datastore.getState().count);
  }


  datastore.subscribe(() => {
    setvalue((prev) => prev + 1)
  })
  return (
    <>
    <h1>{datastore.getState().count}</h1>
    <button onClick={increment}>INCREMENT</button>
    <button onClick={dicriment}>DICRIMENT</button>
    </>
  )
}

export default App
