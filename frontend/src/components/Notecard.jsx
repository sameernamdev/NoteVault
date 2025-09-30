import { useContext, useState } from "react"
import { NoteContext } from "../context/NoteContext"
import "./Notecard.css"

export default function Notecard({note})
{
    const {deleteNote,updateNote}=useContext(NoteContext)
    const [isEditing,setIsEditing]=useState(false)
    const[editData,setEditData]=useState({
        title:note.title,
        content:note.content
    })
    const handleUpdate=()=>{
        updateNote(note._id,editData)
        setIsEditing(false)
    }
    return(
        <div className="card" >
            {
                isEditing?(
                <>
                <input type="text" value={editData.title}
                 onChange={(e)=>setEditData({...editData,title:e.target.value})}/>
                 
                 <textarea name="" rows="3" value={editData.content}
                 onChange={(e)=>setEditData({...editData, content:e.target.value})}
                 ></textarea>

                    <div className="buttons">
                    <button onClick={handleUpdate}>Save</button>

                    <button onClick={()=>setIsEditing(false)}>Cancel</button>
                    </div>
                </>
                ):(
                <>
                {/* view mode */}
                <h2>{note.title}</h2>
                <p>{note.content}</p>
                    <div className="foot">
                        <span>
                            {new Date(note.createdAt).toLocaleDateString("en-GB",{
                                day:"numeric",
                                month:"short",
                                year:"numeric"
                            })}
                        </span>
                        <div>
                            <button onClick={()=>setIsEditing(true)}>Edit</button>
                            <button onClick={()=>deleteNote(note._id)}>Delete</button>
                        </div>
                    </div>

                </>)
            }
        </div>

    )
}