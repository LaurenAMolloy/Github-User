import {useState } from 'react'
import fetchUser from './api.jsx'

function Search(){
    const [term, setTerm] = useState("");

    const handleChange = (e) => {
        const newTerm = (e.target.value);
        setTerm(newTerm)

    }

    const handleSubmit = (e) => {
        e.preventDefault();
        //Use current state to fetch users
        fetchUser(term)
        //Reset state to empty string
        setTerm('');
    }

    //Add Debouncer Here!
    return (
        <form onSubmit={handleSubmit}>
           <input
           type="text"
           value={term}
           placeholder="Search users..."
           onChange={handleChange}
        ></input>
        <button>Submit</button>
        </form>  
    )
}
export default Search