import { useContext, useState } from "react"
import { NoteContext } from "../context/NoteContext"
import "./Noteform.css"
export default function Noteform()
{
    const {createNote}=useContext(NoteContext)
    const[note,setNote]=useState({
        title:"",
        content:""
    })
     const handleSubmit = (e) => {
    e.preventDefault();
    if (!note.title || !note.content) return;
    createNote(note);
    setNote({ title: "", content: "" });
  }
    return(
        <>
         <div className="noteform-container">
      <h2 className="noteform-title">Create a New Note</h2>
      <form onSubmit={handleSubmit} className="noteform-form">
        <input
          type="text"
          placeholder="Enter title..."
          value={note.title}
          onChange={(e) => setNote({ ...note, title: e.target.value })}
          className="noteform-input"
        />
        <textarea
          placeholder="Write your note here..."
          rows="5"
          value={note.content}
          onChange={(e) => setNote({ ...note, content: e.target.value })}
          className="noteform-textarea"
        />
        <button type="submit" className="noteform-button">
          Add Note
        </button>
      </form>
    </div>
        </>
    )
}