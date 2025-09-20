import usetitle from "../assets/title"
import UseEffect from "../assets/UseEffect"
import Card from "../components/Card"

const MoviesList = ({apipath,title}) => {
 
usetitle(title)
 const {data:movies} = UseEffect(apipath)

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