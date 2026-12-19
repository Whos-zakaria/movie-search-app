import { useState, useEffect, useRef } from "react"
import { useNavigate } from "react-router-dom"

export function List() {
    const [list, setList] = useState(false)
    const ref = useRef(null)
    const navigate = useNavigate()

    useEffect(() => {
        function close(e) {
            if (ref.current && ref.current.contains(e.target)) {
                return

            } else {
                setList(false)

            }
        }

        document.addEventListener("click", close, true)

    }, [])

    return (
        <div className="save" ref={ref}>
            <img src="/liste-a-puces.png" alt="" width={50} onClick={() => setList(!list)} />

            {list && (
                <div className="list">
                    <p onClick={() => { navigate("/"); setList(false) }}>Home</p>
                    <p onClick={() => { navigate("/saved"); setList(false) }}>Saved</p>
                    <p onClick={() => { navigate("/liked"); setList(false) }}>Liked</p>
                </div>
            )}
        </div>
    )
}