import { useEffect, useState } from "react"
import Navbar from "./components/Navbar"
import Body from "./components/Body";
import Create from "./components/Create";
import Note from "./components/Note";
import MyNotes from "./components/MyNotes";



function App() {
  const [showBody, setShowBody] = useState(true);
  const [showNote, setShownote] = useState(false)

  useEffect(() =>{
    const timer = setTimeout(() => {
      setShowBody(false);
    }, 3000);
    return () => clearTimeout(timer)
  }, [])
  return (
    <>
      <Navbar/>
      <div className="flex justify-center items-center h-screen">
          <div>
            {showBody ? (<Body />) : showNote ? ( <Note/>) : (<Create onCreate={() => setShownote(true)}/>) }
          </div>
      </div>
      <div className="flex justify-between">
        {!showBody && <MyNotes/>}
      </div>
    </>
  )
}

export default App