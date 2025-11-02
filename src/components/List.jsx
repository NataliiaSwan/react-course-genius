import React from "react";
import { useState } from "react";
const List = () => {
  const [item, setItem] = useState(["First element"]);
  const [input, setInput] = useState("");

  const onClickHandler = (input) => {
    const updatedElement = [...item, input];
    setItem(updatedElement);
    setInput("");
  };
  const onChange = (e) => {
    const value = e.target.value;
    setInput(value);
  };
  return (
    <div>
      <input onChange={onChange} value={input} />

      <ul>
        {item.map((element, index) => (
          <li key={`${element}${index}`}>
            {element} {index}
          </li>
        ))}
      </ul>
      <button onClick={() => onClickHandler(input)}>Add new element</button>
    </div>
  );
};

export default List;
