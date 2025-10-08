
 
export async function fetchUsers(){
    // Example API call to fetch users
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    // Error handling
    if(!response.ok){
        throw new Error('HTTP error'+response.status);
    }
    // Parse and return JSON data
    return await response.json();
}