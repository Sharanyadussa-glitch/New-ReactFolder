//Events:
// onclick, onChange, onSubmit, onMouseEnter, onMouseLeave, onFocus, onBlur, onKeyDown, onKeyUp, onKeyPress
//Vanilla JavaScript way: reference.addEventListener('keydown', function() { ... });
/*
Events.jsx
This component handles user events such as clicks and form submissions.
*/

 //eg:1, before let count=0;  
 // *const handleEvent=() => {
// console.log('You clicked the button!');
    

function Events() {
    let count=0;
    const handleEvent=() => {
        if(count<5){
            count++;
            console.log(`You clicked the button ${count} times!`);
        } else {
            console.log('You have reached the maximum number of clicks.');
        }
       
    }
    return (
        <div>
            <h1>Events</h1>
            <button className="home-btn" onClick={() => handleEvent("Sharanya")}>Click Me</button>
        </div>
    );
}
 
export default Events;