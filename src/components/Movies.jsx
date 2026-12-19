import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { List } from "./LIste"
const KEY = import.meta.env.VITE_OMDB_KEY
const url = `https://www.omdbapi.com/?apikey=${KEY}&s=home&type=movie`;

export function Movies({ save, setSave, favoris, setFavoris }) {

    const [movies, setMovies] = useState([])
    const [name, setName] = useState()
    const [option, setOption] = useState(null)
    useEffect(() => {
        Promise.all([
            axios.get(`${url}&page=1`),
            axios.get(`${url}&page=2`),
            axios.get(`${url}&page=3`),
        ])
            .then(([res1, res2, res3]) => {
                const arr = [...res1.data.Search, ...res2.data.Search, ...res3.data.Search]

                setMovies(arr);
            })
            .catch((err) => console.log(err));
    }, [])


    const navigate = useNavigate()

    // function Search() {
    //     Promise.all([
    //         axios.get(`https://www.omdbapi.com/?apikey=${KEY}&s=${name}&type=movie&page=1`),
    //         axios.get(`https://www.omdbapi.com/?apikey=${KEY}&s=${name}&type=movie&page=2`),
    //         axios.get(`https://www.omdbapi.com/?apikey=${KEY}&s=${name}&type=movie&page=3`),

    //         axios.get(`https://www.omdbapi.com/?apikey=${KEY}&s=${name}&type=series&page=4`),
    //         axios.get(`https://www.omdbapi.com/?apikey=${KEY}&s=${name}&type=series&page=5`),
    //         axios.get(`https://www.omdbapi.com/?apikey=${KEY}&s=${name}&type=series&page=6`)

    //     ])
    //         .then(([res1, res2, res3, res4, res5, res6]) => {
    //             const arr = [...res1.data.Search || [], ...res2.data.Search || [], ...res3.data.Search || [],
    //             ...res4.data.Search || [], ...res5.data.Search || [], ...res6.data.Search || []]

    //             setMovies(arr);


    //         })
    //         .catch((err) => console.log(err));

    // }


    function saveMovie(saveM) {
        const found = save.find((m) => m.imdbID === saveM.imdbID)
        if (!found) {
            setSave([...save, saveM])

        }
    }

    useEffect(() => {
        function close(e) {
            if (e.target.closest(".option") || e.target.closest(".alloption")) return
            setOption(null)
        }

        document.addEventListener("click", close, true)


    }, [])

    function FavorisMovie(favo) {
        const found = favoris.find((m) => m.imdbID === favo.imdbID)
        if (!found) {
            setFavoris([...favoris, favo])

        }
    }
    return (

        <>

            <form
                className="search"
                onSubmit={(e) => {
                    navigate(`/Search/${name}`)
                    e.preventDefault()
                    // Search()
                }}
            >
                <input type="text" placeholder="Search" onChange={(e)=>setName(e.target.value)}/>
                <button type="submit">Search</button>
            </form>

            <List />
            <div className="movies">

                {movies.length > 0 ? movies.map((m) => (
                    <div key={m.imdbID} onClick={() => navigate(`/movie/${m.imdbID}`)} className="movie">
                        <img src={m.Poster} alt={m.Title} width="200" />
                        <button className="option"
                            onClick={(e) => {

                                setOption(option === m.imdbID ? null : m.imdbID)
                                e.stopPropagation()
                            }}

                        >...</button>
                        <h3>{m.Title}</h3>

                        {
                            option == m.imdbID ?
                                <ul className="alloption">
                                    <li onClick={(e) => {
                                        saveMovie(m)
                                        e.stopPropagation()
                                    }}>
                                        <img src="../public/signet.png" alt="" height={20} width={20} />
                                        <p>Save</p>
                                    </li>
                                    <li onClick={(e) => {
                                        FavorisMovie(m)
                                        e.stopPropagation()
                                    }}

                                    >
                                        <img src="../public/amour-du-coeur.png" alt="" height={20} width={20} />
                                        <p>Favoris</p>
                                    </li>

                                </ul>
                                : ""

                        }
                    </div>

                )) :
                    <p className="not-found">Not found</p>}
            </div >
        </>
    )
}