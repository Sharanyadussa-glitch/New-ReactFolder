import React, { usestate, useEffect } from "react";

function API() {
    const fetchData = async () => {
        try {
            const response = await fetch('https://official-joke-api.appspot.com/random_joke');
            const data = await response.json();
            console.log(data);
        } 
        catch (error) {
            console.log('Error fetching API data:', error);
        }
    };
    useEffect(() => {
        fetchData();
    }, []);

  return (
    <div>
      <h1>API Page</h1>
    </div>
  );
}

export default API;
