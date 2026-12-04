import { usestate} from 'react';
function Objects() {
  const [person, setPerson] = usestate({year: 2023, month: 'January', day: 1});
  function handleMonthChange(e) {
    setPerson({...person, month: e.target.value});
  }
  return (
    <div>
      <h2>Current Date: {person.year}-{person.month}-{person.day}</h2>
      <input type="number" value={person.year} onChange={(e) => setPerson({...person, year: e.target.value})} /><br/>
      <input type="text" value={person.month} onChange={(e) => setPerson({...person, month: e.target.value})} /><br/>
      <input type="number" value={person.day} onChange={(e) => setPerson({...person, day: e.target.value})} /><br/>
    </div>
  )
};

export default Objects;
 