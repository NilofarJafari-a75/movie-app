import React from 'react'
import './Navbar.css';
import Fire from '../../assets/imges/fire.png';
import Star from '../../assets/imges/star2.png';
import Party from '../../assets/imges/partying_face.png';
import DarkMode from '../DarkMode/DarkMode'
const Navbar = () => {
  return (
    <nav className="navbar">
        <h1>Movie Maniac</h1>
        <div className="navbar_links">
        <DarkMode/>

            <a href="#popular">Popular <img src={Fire} alt="fire imoji" className='navbar_emoji'/></a>
            <a href="#top_rated">Top Rated <img src={Star} alt="star imoji" className='navbar_emoji'/></a>
            <a href="#upcoming">Upcoming <img src={Party} alt="Party imoji" className='navbar_emoji'/></a>
        </div>
    </nav>
  )
}

export default Navbar