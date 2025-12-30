import React from 'react'
import Navbar from '../components/Navbar'
import { useContext } from 'react'
import { userDataContext } from '../context/Usercontext'
import axios from 'axios'
import { API_URL } from '../utils/env'
import UserProfile from '../components/UserProfile'

function Home() {

    const {user} = useContext(userDataContext)
    
    console.log(user)
  return (
    <div>
      <Navbar user={user}  />
      <UserProfile  user={user} />
    </div>
  )
}

export default Home
