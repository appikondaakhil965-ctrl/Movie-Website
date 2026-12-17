import React, { useEffect, useState } from "react";
import "./App.css";
import MovieCard from "./compoents/MovieCard";
import MovieModal from "./compoents/MovieModal";
import Header from "./compoents/Header";
import mockMovies from "./data/mockMovies";
const MOVIES_INITIAL = 20;
const MOVIES_PER_LOAD = 10;
const App = () => {
  const [movies, setMovies] = useState([]);
  const [visiblecount, setVisibleCount] = useState(MOVIES_INITIAL);
  const [modalMovie, setModalMovie] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortYear, setSortYear] = useState(null);
  const [darkmode, setDarkMode] = useState(false);
  useEffect(() => {
    setMovies(mockMovies);
  }, []);
  const handleMoreMovies = () => {
    setVisibleCount((prev) => prev + MOVIES_PER_LOAD);
  };
  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );
  if(sortYear === "asc"){
     filteredMovies.sort((a,b)=> a.year-b.year)
  } else if(sortYear === 'desc'){
     filteredMovies.sort((a,b)=>b.year-a.year);
  }
  const displayedMovies = filteredMovies.slice(0, visiblecount);
  return (
    <div className={darkmode ? "app dark": "app"}>
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        sortYear={sortYear}
        setSortYear={setSortYear}
        darkmode ={darkmode}
        setDarkMode={setDarkMode}
      />
      <div className="movie-list">
        {displayedMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} openModal={setModalMovie} />
        ))}
      </div>
      {visiblecount < movies.length && (
        <div className="load-more-container">
          <button onClick={handleMoreMovies} className="load-more-btn">
            Show More
          </button>
        </div>
      )}
      {modalMovie && (
        <MovieModal movie={modalMovie} closeModal={() => setModalMovie(null)} />
      )}
    </div>
  );
};

export default App;
