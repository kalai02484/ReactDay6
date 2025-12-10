import React, { useEffect, useState } from 'react'

const useApiCall = (url) => {

    const [items, setItems] = useState(null);
    

    useEffect(()=>{
        fetch(url)
        .then((res)=> res.json())
        .then((data)=> setItems(data));
    },[url])


  return [items];
  
}

export default useApiCall
