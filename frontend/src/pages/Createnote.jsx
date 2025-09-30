import { useContext } from "react";
import Noteform from "../components/Noteform";
import { NoteContext } from "../context/NoteContext";

export default function Createnote()
{

    return(
        <>
        <div>
            
            <Noteform/>
        </div>
        </>
    )
}