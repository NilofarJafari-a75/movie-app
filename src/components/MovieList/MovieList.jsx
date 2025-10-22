import React, { useEffect, useState } from 'react';
import _ from 'lodash';

import './MovieList.css'
import Fire from '../../assets/imges/fire.png'
import MovieCard from './MovieCard';
import FilterGroup from './FilterGroup';
import ScrollToTopButton from '../ScrollToTopButton/ScrollToTopButton';

const MovieList = ({type , title , emoji}) => {
    const [movies, setMovies] = useState([])
    //برای نشان دادن فیلم های فیلتر شده دسته بندی شده این هوک را ساختیم
    const [filtermovie, setFiltermovie] = useState([])
    //امتیاز هارا چک میکند
    const [minrate, setMinrate] = useState(0)
    // sorting- useState----------------
    const [sort, setSort] = useState({
        by: 'dafault',
        order :'asc'
    })

    // calling fetch function --------------
    useEffect(() => {
        fetchMovie()
    }, [])
    
    // use efrct for sort handeling-------------
    useEffect(()=>{
        if(sort.by !== 'default'){
            const sortedMovies = _.orderBy(filtermovie , [sort.by] , [sort.order] ,);
            setFiltermovie(sortedMovies)
        }

    },[sort])

    // fetching movie api -----------------
    const fetchMovie = async () => {
        const response = await fetch(`https://api.themoviedb.org/3/movie/${type}?api_key=183928bab7fc630ed0449e4f66ec21bd`)
        const data = await response.json();
        setMovies(data.results)
        setFiltermovie(data.results)


    }
    // با توجه به امتیاز فیلم ها; تابع فیلتر تعریف شده و امتیاز بندی می کند
    const handlefilter = (rate) => {
        if (rate === minrate) {
            setMinrate(0)
            setFiltermovie(movies)
        } else {
            setMinrate(rate)
            const filtered = movies.filter((movie) => movie.vote_average >= rate)
            setFiltermovie(filtered)

        }

    }

    //handling sort-----------------
    const handleSort = e =>{
        const {name , value} = e.target;
        setSort(prev =>{
            return {...prev ,[name] :value}
        })
    }



    return (
        <section className="movie_list" id={type}>
            <header className='movie_list_header align_center'>
                <ScrollToTopButton/>

                <h2 className='movie_list_heading align_center'>{title} <img src={emoji} alt="fire emoji" className='navbar_emoji' /></h2>

                <div className="movie_list_fs align_center">

                    <FilterGroup minrate={minrate} handlefilter={handlefilter} numbers={[8,7,6]}/>

                    <select name="by" id="" onChange={handleSort} value={sort.by} className="movie_sorting">

                        <option value="default">SortBy</option>
                        <option value="release_date">Date</option>
                        <option value="vote_average">Rating</option>

                    </select>

                    <select name="order" id="" onChange={handleSort} value={sort.order} className="movie_sorting">

                        <option value="asc">Ascending</option>
                        <option value="desc">Descensing</option>

                    </select>

                </div>
            </header>

            <div className="movie_cards">
                {
                    filtermovie.map((movie) => <MovieCard key={movie.id} movie={movie} />)
                }

            </div>

        </section>
    )
}

export default MovieList