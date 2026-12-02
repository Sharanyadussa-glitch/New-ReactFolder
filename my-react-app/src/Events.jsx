//Events:
// onclick, onChange, onSubmit, onMouseEnter, onMouseLeave, onFocus, onBlur, onKeyDown, onKeyUp, onKeyPress
//Vanilla JavaScript way: reference.addEventListener('keydown', function() { ... });
/*
Events.jsx
This component handles user events such as clicks and form submissions.
*/

function Events() {
    const handleEvent=() => {
        console.log('You clicked the button!');
    }
    return (
        <div>
            <h1>Events</h1>
            <button className="home-btn" onClick={handleEvent}>Click Me</button>
        </div>
    );
}
 
export default Events;