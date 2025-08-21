import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'

const Home = () => {
  const [randomContent, setrandomContent] = useState({
    title: "Initial Title",
    plot: "Quickly design and customize responsive mobile-first sites with Bootstrap, the world’s most popular front-end open source toolkit, featuring Sass variables and mixins, responsive grid system,",
    poster: " https://m.media-amazon.com/images/M/MV5BOTUwODM5MTctZjczMi00OTk4LTg3NWUtNmVhMTAzNTNjYjcyXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg"
  })
  const fetchRandomContent = async () => {
    const result = await axios.get("https://fooapi.com/api/movies/rand");
    setrandomContent({
      title: result.data.data.title,
      plot: result.data.data.plot,
      poster: result.data.data.poster
    })

    console.log(result.data.data);
  }

  useEffect(() => {
    fetchRandomContent();
  }, []);
  return (
    <div>
      <div className="px-4 py-5 my-5 text-center">
        <img className="d-block mx-auto mb-4" src={randomContent.poster} alt="" width="72" height="57" />
        <h1 className="display-5 fw-bold text-body-emphasis">{randomContent.title}</h1>
        <div className="col-lg-6 mx-auto">
          <p className="lead mb-4">{randomContent.plot}</p>
          <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
            <button type="button" className="btn btn-primary btn-lg px-4 gap-3">Primary button</button> <button type="button" className="btn btn-outline-secondary btn-lg px-4">Secondary</button> </div>
          <button type="button" className="btn btn-outline-secondary btn-lg px-4" onClick={fetchRandomContent}>random</button>
        </div>
      </div>
    </div>

  )
}

export default Home
