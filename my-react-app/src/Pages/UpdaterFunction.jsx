//updater function =  A function that updates the state based on user input. FOR A argunment to setState()
//ex: setYear(Year + 1) is an updater function that increments the year by 1.

import { useState } from 'react';

function Updater() {
  const [year, setYear] = useState(2023);

  const incrementYear = () => {
    setYear((prevYear) => prevYear + 1);
  };

  const decrementYear = () => {
    setYear((prevYear) => prevYear - 1);
  };

  return (
    <div>
      <h2>Current Year: {year}</h2>
      <button onClick={incrementYear}>Next Year</button>
      <button onClick={decrementYear}>Previous Year</button>
    </div>
  );
}

export default Updater;