import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { List } from "./LIste"

const KEY = import.meta.env.VITE_OMDB_KEY

export function Search({ save, setSave, favoris, setFavoris }) {
    // const [name, setName] = useState()
    const [search, setSearch] = useState([])
    const [option, setOption] = useState(null)
    const navigate = useNavigate()
    const { name } = useParams()
    const [value, setValue] = useState(name)

    useEffect(() => {

        Promise.all([
            axios.get(`https://www.omdbapi.com/?apikey=${KEY}&s=${name}&type=movie&page=1`),
            axios.get(`https://www.omdbapi.com/?apikey=${KEY}&s=${name}&type=movie&page=2`),
            axios.get(`https://www.omdbapi.com/?apikey=${KEY}&s=${name}&type=movie&page=3`),

            axios.get(`https://www.omdbapi.com/?apikey=${KEY}&s=${name}&type=series&page=4`),
            axios.get(`https://www.omdbapi.com/?apikey=${KEY}&s=${name}&type=series&page=5`),
            axios.get(`https://www.omdbapi.com/?apikey=${KEY}&s=${name}&type=series&page=6`)

        ])
            .then(([res1, res2, res3, res4, res5, res6]) => {
                const arr = [...res1.data.Search || [], ...res2.data.Search || [], ...res3.data.Search || [],
                ...res4.data.Search || [], ...res5.data.Search || [], ...res6.data.Search || []]

                setSearch(arr);
                setValue(name)

            })
            .catch((err) => console.log(err));


    }, [name])

    function saveMovie(saveM) {
        const found = save.find((m) => m.imdbID === saveM.imdbID)
        if (!found) {
            setSave([...save, saveM])

        }
    }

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
                    e.preventDefault()
                    navigate(`/Search/${value}`)
                }}
            >
                <input
                    type="text"
                    placeholder="Search"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>
            <List />
            <div className="movies">

                {search.length > 0 ? search.map((m) => (
                    <div key={m.imdbID} onClick={() => navigate(`/movie/${m.imdbID}`)} className="movie">
                        <img src={m.Poster} alt={m.Title} width="200"
                        onError={() =>
                                setSearch((old) => old.filter((x) => x.imdbID !== m.imdbID))
                            }
                        />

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
                                        <img src="../public/signet.png" alt="" height={20} width={20}/>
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

