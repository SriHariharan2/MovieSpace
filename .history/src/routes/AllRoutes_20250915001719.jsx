import { Routes,Route } from "react-router-dom";
import { MoviesDetail,MoviesList,Search,PageNotfound } from "../pages";

export const AllRoutes = () =>{
    return(
        <Routes>
            <Route path="/" element={<MoviesList/>} />
             <Route path="movies/:id" element={<MoviesDetail/>} />
              <Route path="Movies/top" element={<MoviesList/>} />
               <Route path="Movies/popular" element={<MoviesList/>} />
            <Route path="Movies/upcoming" element={<MoviesList/>} />
            <Route path="search" element={<Search/>} />
            <Route path="*" element={<PageNotfound/>} />
            </Routes>
    )
}