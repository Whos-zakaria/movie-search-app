import { useNavigate } from "react-router-dom"
import { List } from "./LIste"
export function Favoris({ favoris }) {
    const navigate = useNavigate()
    return (
                           
        <div className="movies">
           <List/>

            {favoris.map((m) => (
                <div key={m.imdbID} onClick={() => navigate(`/movie/${m.imdbID}`)}>
                    <img src={m.Poster} alt={m.Title} width="200" />
                    <h3>{m.Title}</h3>
                </div>
            ))}
        </div>
    )
}