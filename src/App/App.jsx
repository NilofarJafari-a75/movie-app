import React from 'react'
import './App.css'
import Fire from '../assets/imges/fire.png'
import Star from '../assets/imges/star2.png'
import Party from '../assets/imges/partying_face.png'
import Navbar from '../components/Navbar/Navbar'
import MovieList from '../components/MovieList/MovieList';
const App = () => {
    return (
        <div className='app'>
            <Navbar/>
            <MovieList type ='popular'  title ="popular"  emoji = {Fire}/>
            <MovieList type ='top_rated'  title ="Top Rated"  emoji = {Star}/>
            <MovieList type ='upcoming'  title ="Upcoming"  emoji = {Party}/>
        </div>
    )
}

export default App