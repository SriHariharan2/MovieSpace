import { useEffect,useState } from "react";
import { useParams } from "react-router-dom"
import { options } from "../utills/options";
import title from "../assets/title";  
import usetitle from "../assets/title";

const MoviesDetail = ({title}) => {


  const params = useParams();
  const[data,setData] =useState({});
  const {id,original_title,overview,poster_path ,genres,vote_average,vote_count} =data;
    const image = poster_path ?`https://image.tmdb.org/t/p/w500/${poster_path}` :"https://i.pinimg.com/736x/52/1f/d9/521fd92a2b405640c968bd030fa0a77a.jpg"
  usetitle(original_title);
  console.log(params)
    console.log(data);

  useEffect( () => {

    async function fetchmovies() {
      const response = await fetch(`https://api.themoviedb.org/3/movie/${params.id}?language=en-US`,options)
      const datar = await response.json();
      setData(datar);
    }
    fetchmovies();
  },[]);

  

  return (
    <main className="pt-24">
      <section className="flex justify-around flex-wrap py-5 items-center">
        <div className="max-w-sm pr-5">
          <img className="rounded" src={image} alt=""/>
        </div>
        <div className="max-w-3xl text-gray-700 text-lg">
          <h1 className="text-4xl font-bold my-3 text-center lg:text-left">{original_title}</h1>
          <p className="my-6 text-center lg:text-left">
            {overview}
          </p>
          <p className="my-7 flex flex-wrap gap-2 justify-center lg:justify-start">
            {genres ? genres.map((genre)=>{
              return(
              <span className=" border border-gray-800 rounded p-2">{genre.name}</span>)
            }) :"heyyy"
            }
          </p>
           <div class="flex items-center">
            <svg class="w-4 h-4 text-yellow-300 me-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
              <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
            </svg>
            <p class="ms-2 text-sm font-bold text-gray-900">{vote_average}</p>
            <span class="w-1 h-1 mx-1.5 bg-gray-500 rounded-full"></span>
            <a href="#" class="text-sm font-medium text-gray-900 underline hover:no-underline">{vote_count}</a>
          </div>
        </div>
      </section>
    </main>
  )
}

export default MoviesDetail