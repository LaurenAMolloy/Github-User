import { useState, useEffect } from 'react'
import Header from './Header.jsx';
import ProfileCard from './ProfileCard.jsx';
import Search from './Search.jsx';
import fetchUser from './api.jsx'
import './App.css'

function App() {
   const [user, setUser] = useState(null);

   //default fetch on mount 
   useEffect(() => {
    fetchUser("octocat").then(setUser)
   }, []);


  return (
    <>
    <Header />
    <Search />
    <ProfileCard user={user} />
    </>
     
  )
}

export default App
