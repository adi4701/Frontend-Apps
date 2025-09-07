import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import Card_data from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom'

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1NmE0ZTk4ZWRiMjQ3ZmIwZmRhODI3MDE1NTM5ODE0NiIsIm5iZiI6MTc1NjM3NjU5NC4zODcsInN1YiI6IjY4YjAyZTEyYThlYzU0MGI3MzVlZDUzZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.RXczS39ra3qDpBJ4_5zu4x5WrAB9T-mD7M_FjzlTq04'
  }
};

const TitleCards = ({title,category}) => {
  const[apiData, setApiData] = useState([]);  
  const[isLoading, setIsLoading] = useState(true);
  const[error, setError] = useState(null);
  const cardsRef = useRef(null);



const handleWheel = (event)=>{
  event.preventDefault();
  cardsRef.current.scrollLeft += event.deltaY;
}   

useEffect(() => {
  setIsLoading(true);
  setError(null);
  
  fetch(`https://api.themoviedb.org/3/movie/${encodeURIComponent(category || "now_playing")}?language=en-US&page=1`, options)
    .then(res => {
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      return res.json();
    })
    .then(res => {
      setApiData(res.results || []);
      setIsLoading(false);
    })
    .catch(err => {
      console.error(err);
      setError(err.message);
      setIsLoading(false);
    });

  const currentRef = cardsRef.current;
  if (currentRef) {
    currentRef.addEventListener('wheel', handleWheel);
  }

  return () => {
    if (currentRef) {
      currentRef.removeEventListener('wheel', handleWheel);
    }
  };
}, [category]); // removed options from dependencies

return (
  <div className='titlecards'>
    <h2>{title || "Popular on Netflix"}</h2>
    <div className="card-list" ref={cardsRef}>
      {isLoading && <div>Loading...</div>}
      {error && <div>Error: {error}</div>}
      {!isLoading && !error && apiData && apiData.map((card) => (
        <Link to={`/player/${card.id}`} className="card" key={card.id}>
          <img 
            src={`https://image.tmdb.org/t/p/w500${card.poster_path}`} 
            alt={card.original_title || ''} 
            className='card-image' 
          />
          <p>{card.original_title}</p>
        </Link>
      ))}
    </div>
    
    </div>
  )
}

export default TitleCards