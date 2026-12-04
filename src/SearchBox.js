import React from 'react';


const SearchBox = ({searchChange}) => {

    return (
        <div className = "pa3">

            <input
            className= 'tc bg-light-green dib pa3 ma2 shadow-3' 
            type = 'search' 
            placeholder = 'search robots'
            onChange={searchChange}/>

        </div>
    )
}

export default SearchBox;