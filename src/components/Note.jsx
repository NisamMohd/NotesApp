import React, { useState, useEffect } from 'react'

function Note() {
    const [title,setTitle] = useState("")
    const [content,setContent] = useState("")
    const [state,setState] = useState(true)
  
  const onsave = () => {
    const newNote = {title, content}
    const data = JSON.parse(localStorage.getItem("notes")) || [];
    const updatedData = [...data, newNote]
    localStorage.setItem("notes", JSON.stringify(updatedData))
    setState(false)
    alert("Saved")
    }


    useEffect(() => {
    if (!state) {
      const timer = setTimeout(() => {
        setState(true)
        setTitle("")
        setContent("")
      }, 2000)

      return () => clearTimeout(timer)
    }
  }, [state])
  return (
    <div className="flex flex-col gap-4 grid-bg">
        { state ? (
            <>
            <input 
                type="text" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                placeholder='title...'
                className="bg-white text-black p-2 rounded border w-full"
            />
            <textarea 
                value={content} 
                onChange={(e) => setContent(e.target.value)} 
                placeholder="Write..."
                className="bg-white text-black p-2 rounded border w-full"
                ></textarea>
            <button 
                onClick={onsave}
                className='bg-blue-600 w-12 rounded-2xl hover:bg-blue-400 '
            >save</button>
             </>) : (
                <>
                    <p>your note has been created</p>
                </>
            )
        
        }
    </div>
    )
}


export default Note