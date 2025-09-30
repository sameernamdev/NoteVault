import { useContext } from "react"
import { NoteContext } from "../context/NoteContext"
import Notecard from "../components/Notecard"

export default function Home(){
    const {notes,loading}=useContext(NoteContext)
    console.log(notes)
    
    if(loading){
        return(
            <div className="loading">
                <p>Loading....</p>
            </div>
        )
    }
    if(notes.length===0)
    {
        return(
            <div className="note" style={{"color":"white",alignSelf:"center"}}                                                                                                                                             >
                <p>No note available</p>
            </div>
        )
    }
    return(
        <>
        <div className="home" style={{display:"flex",flexWrap:"wrap"}}>
            {notes.map((note)=>(
                <Notecard key={note._id} note={note}/>
            ))}
        </div>
       
        </>
    )
}