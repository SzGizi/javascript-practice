
/**
 * This script demonstrates how to perform an asynchronous API request using modern JavaScript (ES6+).
 * It fetches user data from a public REST API (https://jsonplaceholder.typicode.com/users),
 * handles possible network or HTTP errors, and extracts only the user names from the JSON response.
 *
 * The exercise focuses on:
 *  - Practicing async/await syntax for asynchronous operations
 *  - Implementing proper error handling with try/catch
 *  - Transforming JSON data using Array.map()
 *  - Understanding how to make API requests in Node.js
 *
 * Expected console output:
 *   Users: [ 'Leanne Graham', 'Ervin Howell', 'Clementine Bauch', ... ]
 */

async function getUserNames() {
    try{

        // Fetch user data from a public API    
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        // Check if the response is ok (status in the range 200-299)
        if (!response.ok) {
            // If not, throw an error
            throw new Error('Http error! status:'+response.status);
        }
        // Parse the JSON response
        const data = await response.json();
        // Extract and return user names    
        return data.map(user => user.name);
    }catch(error){
        // Handle any errors 
        console.error("Error fetching user names:", error);
    }
}
// Call the function and log the user names
getUserNames().then(names=>console.log("User names:",names));