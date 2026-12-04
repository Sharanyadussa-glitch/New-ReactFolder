//onchange = event handler used primarily for input fields to handle changes in their values.
//  It is commonly used in React components to update the state based on user input.
//  Here's an example of how to use the `onChange` event handler in a React component:
// ex: <input type="text" onChange={(e) => setValue(e.target.value)} />
//ex: <textarea onChange={(e) => setText(e.target.value)} />
//ex: <select onChange={(e) => setSelectedOption(e.target.value)} >
//<radio onChange={(e) => setSelectedOption(e.target.value)} />
import React, { useState } from 'react';

const OnChangeExample = () => {
  const [inputValue, setInputValue] = useState('');
  const [textAreaValue, setTextAreaValue] = useState('');
  const [selectedOption, setSelectedOption] = useState('');