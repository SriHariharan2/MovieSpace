import { Link } from "react-router-dom";

const Card = ({movie}) => {

    const {id,original_title,overview,poster_path} =movie ;
    const image = poster_path ?`https://image.tmdb.org/t/p/w500/${poster_path}` :"https://i.pinimg.com/736x/52/1f/d9/521fd92a2b405640c968bd030fa0a77a.jpg"
  return (
   <Link to={`/movies/${id}`}>
    <div className="max-w-sm mx-auto bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 ">
    
    <div className="p-5 "> 
    <img className="rounded-t-lg" src={image} alt="" />
    <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{original_title}</h5>
    <p className="mb-3 font-normal text-gray-700 dark:text-gray-400 line-clamp-2">{overview}</p>
    </div>
</div></Link>
  )
}

export default Card