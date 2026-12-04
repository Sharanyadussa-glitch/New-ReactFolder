import { usestate} from 'react';
function Objects() {
  const [person, setPerson] = usestate({year: 2023, month: 'January', day: 1,});
  function handleMonthChange(e) {
    setPerson({...person, month: 'January'});
  }
  return (
    <div>
      <h2>Current Date: {person.year} {person.month} {person.day}</h2>
      <input type="number" value={person.year} onChange={handleMonthChange} /><br/>
      <input type="text" value={person.month}  /><br/>
      <input type="number" value={person.day}  /><br/>
    </div>
  )
};

export default Objects;
 