import React, { useReducer } from 'react'
import ReducerAction from './ReducerAction'

const UseReducerHook = () => {

    const [val, dispatch] = useReducer(ReducerAction, 0);

  return (
    <div>
      <h1>UseReducerHook Component</h1>
      <br/><br/>
      <button onClick={()=>{dispatch({type: "ADD", payload: 10})}}>Add</button>
      <button onClick={()=>{dispatch({type: "SUB", payload: 5})}}>Sub</button>
      <h3>Value: {val}</h3>
    </div>
  )
}

export default UseReducerHook
