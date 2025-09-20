import {useState ,useEffect} from "react"
import Card from "../components/Card"
const MoviesList = () => {
 
  const dummy =new Array(6).fill(null)
  
  const [movies,setMovies]= useState([]);

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiMWU2Mjk0MTAxZmZlODdhMzc4Yjk3YTEyOTQyYjI3NiIsIm5iZiI6MTc1NzgyMjY4Ny4zMywic3ViIjoiNjhjNjNlZGZkOTcyMDM5NWZhZjIxYTY4Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.4SKVDZ8fHrthruIZi_FbWCIzYdIFO2SL1eTZzc6GGuY'
  }
};

  useEffect(()=>{
    async function fetchmovies(){
      const response = await fetch("https://api.themoviedb.org/3/https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1/now_playing?language=en-US&page=1",options)
      const data = await response.json();
      setMovies(data.results)
    }

    fetchmovies()
  },[])

return(
    <main>
       <section className="max-w-7xl  mx-auto py-7" >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            
            {/* {dummy.map((_,index)=>(
               <Card key={index}/>
            )

            )} */}

            {
              movies.map((movie) =>(
                <Card key={movie.id} movie={movie}/>
              ))
            }
              </div>
      </section>
    </main>
  )
}

export default MoviesList