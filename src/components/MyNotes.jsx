import React, { useEffect, useState } from 'react'

function MyNotes() {
  const [notes, setNotes] = useState([])

  // Edit states
  const [editIndex, setEditIndex] = useState(null)
  const [editTitle, setEditTitle] = useState("")
  const [editContent, setEditContent] = useState("")

  // Load notes from localStorage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("notes")) || []
    setNotes(data)
  }, [])

  // Delete note
  const deleteNote = (index) => {
    const updatedNotes = notes.filter((_, i) => i !== index)
    setNotes(updatedNotes)
    localStorage.setItem("notes", JSON.stringify(updatedNotes))
  }

  // Start editing
  const startEdit = (index) => {
    setEditIndex(index)
    setEditTitle(notes[index].title)
    setEditContent(notes[index].content)
  }

  // Save edited note
  const saveEdit = () => {
    const updatedNotes = [...notes]

    updatedNotes[editIndex] = {
      title: editTitle,
      content: editContent
    }

    setNotes(updatedNotes)
    localStorage.setItem("notes", JSON.stringify(updatedNotes))

    setEditIndex(null)
  }

  // Cancel editing
  const cancelEdit = () => {
    setEditIndex(null)
  }

  return (
    <div className="p-4 grid-bg">
      <h3 className="text-xl font-bold mb-4">My Notes</h3>

      {notes.length === 0 ? (
        <p>No notes found</p>
      ) : (
        notes.map((note, index) => (
          <div key={index} className="border p-3 rounded mb-3">

            {editIndex === index ? (
              <>
                <input
                  className="block w-full mb-2 p-2 border rounded"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />

                <textarea
                  className="block w-full mb-2 p-2 border rounded"
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                />

                <button
                  className="bg-green-500 text-white px-3 py-1 rounded mr-2"
                  onClick={saveEdit}
                >
                  Save Changes
                </button>

                <button
                  className="bg-gray-500 text-white px-3 py-1 rounded"
                  onClick={cancelEdit}
                >
                  Close
                </button>
              </>
            ) : (
              <>
                <h4 className="font-semibold">{note.title}</h4>
                <p className="mb-2">{note.content}</p>

                <button
                  className="bg-red-500 text-white px-3 py-1 rounded mr-2"
                  onClick={() => deleteNote(index)}
                >
                  Delete
                </button>

                <button
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                  onClick={() => startEdit(index)}
                >
                  Edit
                </button>
              </>
            )}

          </div>
        ))
      )}
    </div>
  )
}

export default MyNotes