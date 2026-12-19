import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
const KEY = import.meta.env.VITE_OMDB_KEY

export function Information() {

    const { id } = useParams()
    const [info, setinfo] = useState()
    const navigate=useNavigate()

    useEffect(() => {
        axios.get(`https://www.omdbapi.com/?apikey=${KEY}&i=${id}&plot=full`)
            .then((res) => {
                setinfo(res.data)
            })
    }, [id])

    if (!info) return <p>Loading...</p>

    return (
        <>
            <button onClick={() => navigate(-1)} className="retour" >← Retour</button>
          <div
                className="info-bg"
                style={{ backgroundImage: `url("${info.Poster}")` }}/>
            <div className="info">
      
                <img src={info.Poster} alt="" />
                <div>
                    <h2>{info.Title} ({info.Year})</h2>
                    <p>⭐ {info.imdbRating} · {info.Runtime}</p>
                    <p>{info.Plot}</p>
                </div>
            </div>



        </>
    )
}