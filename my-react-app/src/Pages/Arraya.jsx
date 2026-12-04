import { useState } from 'react';

function Arraya() {
  const [input, setInput] = useState("");
  const [food, setFood] = useState(["apple","banana","orange"]);
  const changeInput = (e) => {
    setInput(e.target.value);
  };

  const addItem = () => {
    setFood(current => [...current, input]);
    setInput("");
  };

  const removeItem = (index) => {
    setFood(current => current.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h1>Shopping List</h1>
      <input type="text" value={input} onChange={(e) => changeInput(e)} />
      <button onClick={addItem}>Add Item</button>
      <ul>
    {food.map((item, index) => (
        <li key={index} onClick={() => removeItem(index)}>{item}</li>
    ))}
</ul>
    
    </div>
  );
}

export default Arraya;
