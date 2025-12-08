import React, { useEffect, useRef, useState } from 'react'

const UseRef = () => {

    const val = useRef(0);
    const inputRef = useRef();

    const [data, setData] = useState("");

    useEffect(()=>{
        inputRef.current.focus();
    }, []);

  return (
    <div>
        <h1>UseRef Component</h1>
        <input ref={inputRef} type="text" placeholder='Enter the Text'/>
        <input type='email' placeholder='Enter the Email'/>
        {val.current}
      
    </div>
  )
}

export default UseRef
