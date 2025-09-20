import { useEffect } from "react";

const usetitle = (pass) => {
  return (
    useEffect(()=>{
    document.title = `${pass}/MoviesSpace`
})
  ),[pass]}

export default usetitle
