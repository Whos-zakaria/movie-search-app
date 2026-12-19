import { Movies } from "./components/Movies"
import { Information } from "./components/information"
import { Favoris } from "./components/Liked"
import { Search } from "./components/Search"

import { Routes, Route, BrowserRouter } from "react-router-dom"
import { Saved } from "./components/Save"
import { useState } from "react"

function App() {
  const [save, setSave] = useState([])
  const [favoris, setFavoris] = useState([])



  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Movies save={save} setSave={setSave} favoris={favoris} setFavoris={setFavoris} />} />
          <Route path="/movie/:id" element={<Information />} />
          <Route path="/saved" element={<Saved save={save} />} />
          <Route path="/liked" element={<Favoris favoris={favoris} />} />
          <Route path="/Search/:name" element={<Search save={save} setSave={setSave} favoris={favoris} setFavoris={setFavoris}/>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
