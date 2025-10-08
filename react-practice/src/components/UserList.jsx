import React, { useEffect, useState } from "react";
import {fetchUsers} from "../api/userService";

export default function UserList(){
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Track if component is mounted
        let isMonunted = true;

        fetchUsers()
            .then(data=>{
                if(isMonunted){
                    setUsers(data);
                    setError(null);
                }
            })
            .catch(err=>{
                if(isMonunted){
                    setError(err.message);
                    setUsers([]);
                }
            })
            .finally(() => {
                if(isMonunted) setLoading(false);
            });
        
        return () => { isMonunted = false; }

    }, []);

    if(loading) return <div>Loading...</div>;
    if(error) return <div>Error: {error}</div>;

    return (
        <ul>
            {users.map(user => (
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
    );
}