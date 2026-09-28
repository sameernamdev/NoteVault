import { useState } from "react";
import { Children } from "react";
import { createContext } from "react";
import BACKEND_URL from "../api/url";
import { data } from "react-router-dom";
import { useEffect } from "react";
 
export const NoteContext=createContext()
export const Noteprovider=({children})=>{
    const [notes,setNotes]=useState([]);
    const[loading,setLoading]=useState(true)

    //fetch all notes
    const getNotes=async()=>{
        setLoading(true);
        try {
            const response=await BACKEND_URL.get("/noteapp/get-notes")
            setNotes(response.data)
        } catch (error) {
            console.log("error fetching notes",error)
        }
        finally{
            setLoading(false);
        }
    }
    useEffect(()=>{
        getNotes();
    },[])

    //create note
    const createNote=async(note)=>{
       const res=await BACKEND_URL.post("/noteapp/create-note",note)
       setNotes([res.data,...notes])
    }

    //update note
    const updateNote=async(id,updateNote)=>{
        const res=await BACKEND_URL.put(`/noteapp/update-note/${id}`,updateNote)
        setNotes(notes.map((note)=>(note._id===id?res.data:note)))
    }

    //delete note
    // const deleteNote=async(id)=>{
    //     await BACKEND_URL.delete(`/delete-note/${id}`)
    //     setNotes(notes.filter((note)=>(note._id!==id)))
    // }
    
// delete note
const deleteNote = async (id) => {
    try {
        await BACKEND_URL.delete(`/noteapp/delete-note/${id}`);

        setNotes((prevNotes) =>
            prevNotes.filter((note) => note._id !== id)
        );

        console.log("Note deleted successfully");
    } catch (error) {
        console.log(
            "Error deleting note:",
            error.response?.data || error.message
        );
    }
};


    return(
    
    <NoteContext.Provider value={{notes,loading,createNote,updateNote,deleteNote}}>
        {children}
    </NoteContext.Provider>

)
}

