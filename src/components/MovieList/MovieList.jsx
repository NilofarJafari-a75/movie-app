import React, { useEffect , useState } from 'react'
import './MovieList.css'
import Fire from '../../assets/imges/fire.png'
import MovieCard from './MovieCard'
const MovieList = () => {
    const [movies, setMovies] = useState([])
    const [minrate, setMinrate] = useState(0)
    useEffect(() => {
        fetchMovie()
    }, [])

    const fetchMovie = async () => {
        const response =await fetch('https://api.themoviedb.org/3/movie/popular?api_key=183928bab7fc630ed0449e4f66ec21bd')
        const data = await response.json();
        setMovies(data.results)
      

    }
    const handlefilter=(rate)=>{
        setMinrate(rate)
        const filtered = movies.filter((movie)=> movie.vote_average >= rate)
        setMovies(filtered)
        console.log(filtered);
    }

    return (
        <section className="movie_list">
            <header className='movie_list_header align_center'>

                <h2 className='movie_list_heading align_center'>Popular <img src={Fire} alt="fire emoji" className='navbar_emoji' /></h2>

                <div className="movie_list_fs align_center">
                    <ul className="movie_filter align_center">
                        <li id='active' className="movie_filter_item active"  onClick={()=>handlefilter(8)}>8+ Star</li>
                        <li className="movie_filter_item" onClick={()=>handlefilter(7)}>7+ Star</li>
                        <li className="movie_filter_item" onClick={()=>handlefilter(6)}>6+ Star</li>
                    </ul>
                    <select name="" id="" className="movie_sorting">
                        <option value="">SortBy</option>
                        <option value="">Date</option>
                        <option value="">Rating</option>
                    </select>

                    <select name="" id="" className="movie_sorting">
                        <option value="">Ascending</option>
                        <option value="">Descensing</option>
                    </select>

                </div>
            </header>

            <div className="movie_cards">
                {
                    movies.map((movie)=> <MovieCard key={movie.id}  movie= {movie}/>)
                }

            </div>

        </section>
    )
}

export default MovieList