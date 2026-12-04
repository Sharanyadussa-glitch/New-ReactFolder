//onchange = event handler used primarily for input fields to handle changes in their values.
//  It is commonly used in React components to update the state based on user input.
//  Here's an example of how to use the `onChange` event handler in a React component:
// ex: <input type="text" onChange={(e) => setValue(e.target.value)} />
//ex: <textarea onChange={(e) => setText(e.target.value)} />
//ex: <select onChange={(e) => setSelectedOption(e.target.value)} >
//<radio onChange={(e) => setSelectedOption(e.target.value)} />
import  { useState } from 'react';
function OnChange() {
  const [name, setName] = useState('Guest');
  function handleChange(event) {
    setName(event.target.value);
 
  }
  const [quantity, setQuantity] = useState(0);
  const handleQuantityChange = (event) => {
    setQuantity(event.target.value);
  }
  const [comment, setComment] = useState('');
  const handleCommentChange = (event) => {
    setComment(event.target.value);
  }
  const [payment, setPayment] = useState('');
  const handlePaymentChange = (event) => {
    setPayment(event.target.value);
  }
  const [shipping, setShipping] = useState('Pick-up');
  const handleRadioChange= (event) => {
    setShipping(event.target.value);
  }
  return (
    <div>
      <h2>Checkout</h2>
      <input type= "text" value={name} onChange={(handleChange)} />
       <p>Name: {name}</p>
       <br/>
       <input type= "number" value={quantity} onChange={handleQuantityChange} />
         <p>Quantity: {quantity}</p>
         <br/>
         <textarea value={comment}  placeholder="enter delivery instructions" onChange={handleCommentChange}></textarea>
         <p>comment: {comment}</p>
         <br/>
         <select value={payment} onChange={handlePaymentChange}>
           <option value="credit">Credit Card</option>
           <option value="paypal">PayPal</option>
           <option value="bank">Bank Transfer</option>
         </select>
         <p>Payment Method: {payment}</p>

         <label><input type="radio" value="Pick-up" checked={shipping === 'Pick-up'} onChange={handleRadioChange} />Pick-up</label>
            <label><input type="radio" value="Delivery" checked={shipping === 'Delivery'} onChange={handleRadioChange} />Delivery</label>
            <p>Shipping: {shipping}</p>

    </div>
  );
}
export default OnChange;