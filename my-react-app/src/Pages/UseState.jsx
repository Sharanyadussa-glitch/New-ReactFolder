//React HOOK = A React Hook is a function that lets a component use React features such as state, context, or effects. 
// For example, useState gives a component a value it can update across renders. useState(0) starts the counter at zero. 
// Each click calls setCount, and React renders the button with the updated count.
//Call useState at the top level of a function component or custom Hook, outside conditions, loops, and event handlers.
//  Calling its setter inside an event handler, as shown above, is fine.
//(usestate, useeffect, usecontent, usereducer, usecallback, usememo, useref, uselayouteffect, useimperativehandle, usedebugvalue)

//useState is a React Hook that lets a function component store a value between renders. 
// It returns the current value and a function you can call to update it.
//import { useState } from 'react';
// Inside your component
//const [state, setState] = useState(initialValue);

import { useState } from 'react';
function UseState() {
    const [name, setName] = useState('guest');
    const UpdateName = () => {
        setName('Sharanya');
    }
    const [age, setAge] = useState(0);
    const IncreaseAge = () => {
        setAge(age + 1);
    }
    const [IsEmployed, setIsEmployed] = useState(true);
    const toggleEmployment = () => {
        if (IsEmployed) {
            setIsEmployed(false);
        } else {
            setIsEmployed(true);
        }


    }
    return (
        <div>
            <button onClick={UpdateName}>Set Button</button>
            <h2>Name: {name}</h2>
            <br />
            <button onClick={IncreaseAge}>Increase Age</button>
            <h2>Age: {age}</h2>
            <br />

            <button onClick={toggleEmployment}>Toggle employement</button>
            <h2>I am {IsEmployed ? 'employed' : 'unemployed'}</h2>


        </div>
    )
}

export default UseState;


