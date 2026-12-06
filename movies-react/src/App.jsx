import './css/App.css'
import {BrowserRouter} from "react-router-dom"
import Home from './pages/Home';
import {Routes,Route} from "react-router-dom"
import Favorites from './pages/Favourites';
import NavBar from "./components/NavrBar";
import {MovieProvider} from "./contexts/MovieContext";
function App() {
 

 
  return (
    <MovieProvider>
      <NavBar/>
    
    <main className="main-content">
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/favorites" element={<Favorites/>}/>
      </Routes>

    </main>
    </MovieProvider>
  );
}

export default App;
