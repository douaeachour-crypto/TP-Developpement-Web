import '../css/Favorites.css';
import {useMovieContext} from "../contexts/MovieContext"
import MovieCard from "../components/MovieCard"

function Favorite(){
    const {favorites}=useMovieContext();

    if(favorites){
        return (
        <div className="favorites">
            <h2>Your Favorites</h2>
        <div className="movie-grid">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
        </div>
        );
    }

    return <div className="favorites-empty">
        <h3> No fav movies yet</h3>
        <p>Start adding movies to your favs and they will appear here  </p>
    </div>

}

export default Favorite;