import { Routes,Route } from "react-router-dom";
import { MoviesDetail,MoviesList,Search,PageNotfound } from "../pages";

export const AllRoutes = () =>{
    return(
        <Routes>
            <Route path="/" element={<MoviesList apipath="movie/now_playing" title="RecentMovie"/>} />
            <Route path="movies/:id" element={<MoviesDetail/>} title="Home" />
            <Route path="movies/top" element={<MoviesList apipath="movie/top_rated" title="TopMovies"/>} />
            <Route path="movies/popular" element={<MoviesList apipath="movie/popular" title="Popular Movies"/>} />
            <Route path="movies/upcoming" element={<MoviesList apipath="movie/upcoming" title="Upcoming Movies"/>} />
            <Route path="search" element={<Search apipath={"search/movie"}/>} />
            <Route path="*" element={<PageNotfound/>} />
            </Routes>
    )
}


