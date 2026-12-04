import { useState } from 'react';

function Arraya() {
  const [input, setInput] = useState("");
  const [food, setFood] = useState(["apple","banana","orange"]);
  const changeInput = (e) => {
    setInput(e.target.value);
  };


  return (
    <div>
      <h1>Shopping List</h1>
      <input type="text" value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={addItem}>Add Item</button>
      <ul>
        {food.map((item, index) => ( <li>{item}</li>))}
          <li key={index}>{item}</li>
      
      </ul>
    
    </div>
  );
}

export default Arraya;
