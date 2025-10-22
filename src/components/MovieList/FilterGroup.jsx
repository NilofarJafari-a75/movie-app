import React from 'react'

const FilterGroup = ({ minrate, handlefilter, numbers }) => {
    return (
        <ul className="movie_filter align_center">
            {numbers.map((rate) =>
                <li className={minrate === rate
                    ? `movie_filter_item active`
                    : 'movie_filter_item '}
                    onClick={() => handlefilter(rate)}>

                    {rate} + Star
                </li>)}
        </ul>

    )
}

export default FilterGroup