import { useEffect,useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import heroImage from './assets/hero-img.png';
import Search from './Components/Search.jsx';
import MovieCard from './Components/MovieCard.jsx';
import { updateSearchCount } from './appwrite.js';
const API_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
};




function App() {
  const[searchTerm, setSearchTerm] = useState('');
  
const[errorMessage, setErrorMessage] = useState('');
const[movieList, setMovieList] = useState([]);
const[isLoading, setIsLoading] = useState(false);



const fetchMovies = async (query='') => {
setIsLoading(true);
setErrorMessage('');

  try{

    const endpoint=query ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`:`${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;
    const response = await fetch(endpoint, API_OPTIONS);
    if(!response.ok){
      throw new Error ('Network response was not ok');
    }
    const data = await response.json();
    
    if(data.Response === "False"){
      setErrorMessage(data.Error);
      setMovieList([]);
      return;
    }
    setMovieList(data.results || []);
    if(query && data.results.length > 0){
      await updateSearchCount(query, data.results[0]);
    }
  }

  catch(error){
    console.error(`Error fetching movies: ${error}`);
    setErrorMessage('Failed to fetch movies. Please try again later.');
  } finally{
    setIsLoading(false);
  }
}


  useEffect(() => {
    fetchMovies(searchTerm);
   
  },[searchTerm]);
  return (
    <main>
      <div  className="pattern"/>
    <div className="wrapper">
      <header>
       <img src={heroImage} alt="Hero Image" />
       
       <h1>Find <span className="text-gradient">Movies</span> You'll Enjoy Without the Hassle</h1>
       <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
      </header>
     
<section className="all-movies">
  <h2 className="mt-[40px]">All Movies</h2>
{ isLoading ? (
  <div className="text-white">Loading...</div>
) : errorMessage ? (
  <div className="test-red-500">{errorMessage}</div>
) : (
  <ul>
    {movieList.map((movie)=>(
     <MovieCard key={movie.id} movie={movie}/>
    ))}
  </ul>
)}

</section>

    </div>
  </main>
  )
}

export default App
