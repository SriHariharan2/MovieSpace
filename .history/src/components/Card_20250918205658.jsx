const Card = ({movie}) => {

    const {id,original_title,overview,poster_path} =movie
  return (
    <div className="max-w-sm mx-auto bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
    
        <img className="rounded-t-lg" src="https://i.pinimg.com/736x/52/1f/d9/521fd92a2b405640c968bd030fa0a77a.jpg" alt="" />
  
    <div className="p-5">
     
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Noteworthy technology acquisitions 2021</h5>
   
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.</p>

    </div>
</div>
  )
}

export default Card