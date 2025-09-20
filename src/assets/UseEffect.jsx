
import { useEffect,useState } from "react";
import { options } from "../utills/options";

const UseEffect = (apipath ,queryTerm="") => {

    console.log(apipath)
const [data,setData]= useState([]);



  useEffect(()=>{
    async function fetchmovies(){
      const response = await fetch(`https://api.themoviedb.org/3/${apipath}?query=${queryTerm}`,options)
      const data = await response.json();
      setData(data.results)
    }

    fetchmovies()
  },[apipath, queryTerm])
  return {data}
  
}

export default UseEffect