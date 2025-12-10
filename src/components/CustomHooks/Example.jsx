import React from "react";
import useApiCall from "./useApiCall";

const Example = () => {
  const [val] = useApiCall("https://fakestoreapi.com/products");

  return (
    <div
      style={{
        padding: "20px",
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "10px",
        textAlign: "center",
      }}
    >
      {val &&
        val.map((ele) => {
          return (
            <div
              key={ele.id}
              style={{
                border: "1px solid black",
                padding: "10px",
              }}
            >
              <h3>{ele.title}</h3>
              <img
                src={ele.image}
                alt={ele.title}
                style={{ width: "100px", height: "100px" }}
              />
              <p>Price: ${ele.price}</p>
            </div>
          );
        })}
    </div>
  );
};

export default Example;
