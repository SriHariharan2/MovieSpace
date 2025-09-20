import { Link } from "react-router-dom"
import  pageNotfound from "../assets/404.png"

const PageNotfound = () => {
  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-100 p-5">
      <section className="text-center">
      <img src={pageNotfound} alt="404"/>
      <Link to="/">
        <button type="button" class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">
          Back To Home</button>
      </Link>
      </section>
    </main>
  )
}

export default PageNotfound