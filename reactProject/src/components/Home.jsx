import React from 'react'
import mountain from '../assets/mountain.jpg'
const Home = () => {
  return (
    <div>
      <h2>Welcome to the Home Page</h2>
      <img src={mountain} alt="mountain" />
      <p>This is the home page of our React application.</p>
    </div>
  )
}

export default Home
