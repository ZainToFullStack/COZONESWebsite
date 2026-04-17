import React, { useEffect, useState } from 'react'
import "../components/style/pages/scrolltotoop.css"

function Cozonesscrolltotop() {
    const [visible, setvisible] = useState(false)
    const ScrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" })
    }
    useEffect(() => {
        const handlescroll = () => {
            if (window.scrollY > 200) {
                setvisible(true)
            } else {
                setvisible(false)
            }
        }
        window.addEventListener("scroll", handlescroll)
    }, [])

    return (
        <>
            <button onClick={ScrollToTop}
                className={`cozonesscroltotop_button ${visible ? "show" : ""}`}
            > ↑ </button >
        </>
    )
}

export default Cozonesscrolltotop
