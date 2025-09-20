import Card from "../components/Card";
import { useSearchParams } from "react-router-dom"
import UseEffect from "../assets/UseEffect";
import usetitle from "../assets/title";
const Search = ({apipath}) => {

  const[SearchParams]=useSearchParams();

  const queryTerm = SearchParams.get("q");

  usetitle(queryTerm);

  const {data:movies} = UseEffect(apipath,queryTerm)
  return (
    <main>
      <section className="text-3xl text-gray-900">
    <p>{movies.length == 0 ? `No Result found for : ${queryTerm}`: `Result found for :  ${queryTerm}` }</p>
      </section>
       <section className="max-w-7xl  mx-auto py-7" >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            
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

export default Search