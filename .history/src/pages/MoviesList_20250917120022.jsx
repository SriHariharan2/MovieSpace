import Card from "../components/Card"
const MoviesList = () => {
 
  const dummy =new Array(6).fill(null)
  

  return (
    <main>
       <section className="max-w-7xl  mx-auto py-7" >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            
            {dummy.map((_,index)=>(
               <Card key={index}/>
            )
               
            )}
              </div>
      </section>
    </main>
  )
}

export default MoviesList