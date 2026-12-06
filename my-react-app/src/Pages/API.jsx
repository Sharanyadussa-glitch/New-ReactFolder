import React, { useState, useEffect } from "react";

function API() {
    const [user, setUser] = useState({ });
    const fetchData = async () => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/users');
            const data = await response.json();
            setUser(data[Math.floor(Math.random() * data.length)]);
        } 
        catch (error) {
            console.log('Error fetching API data:', error);
        }
    };
      useEffect(() => {
        fetchData();
       }, []);
    const generateUser = () => {
      fetchData();
    }

  return (
    <div>
      <h1>API Page</h1>
      <button onClick={generateUser}>Generate User</button>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}

export default API;
