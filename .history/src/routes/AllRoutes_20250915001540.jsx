import { Routes,Route } from "react-router-dom";
import { MoviesDetail,MoviesList,Search,PageNotfound } from "../pages";

export const AllRoutes = () =>{
    return(
        <Routes>
            <Route path="/" element={<MoviesList/>} />
             <Route path="movies/:id" element={<MoviesDetail/>} />
              <Route path="Movies/" element={<MoviesList/>} />
               <Route path="/" element={<MoviesList/>} />
            <Route />
        </Routes>
    )
}