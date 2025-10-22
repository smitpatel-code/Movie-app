import React from 'react'
import SearchImage from '../assets/search.png';

const Search = ({searchTerm, setSearchTerm}) => {
  return (
   <div className="search">
    <div>
      <img className="text-white" src={SearchImage} alt="Search Icon" />
      <input 
        type="text" 
        placeholder="Search for movies or TV series" 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
   </div>
  )
}

export default Search