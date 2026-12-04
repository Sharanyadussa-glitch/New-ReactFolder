import { useState } from 'react';
function Objects() {
  const [person, setPerson] = useState({year: 2023, month: 'January', day: 1,});
   function handleMonthChange(e) {
     setPerson(current =>({...current, month: e.target.value}));
   }

  function handleYearChange(e) {
    setPerson(current =>({...current, year: e.target.value}));
  }

  function handleDayChange(e) {
    setPerson(current =>({...current, day: e.target.value}));
  }

  return (
    <div>
      <h2>Current Date: {person.year} {person.month} {person.day}</h2>
      <input type="number" value={person.year} onChange={handleYearChange} /><br/>
      <input type="text" value={person.month} onChange={handleMonthChange} /><br/> */
      <input type="number" value={person.day} onChange={handleDayChange} /><br/>
    </div>
  )
};

export default Objects;
 