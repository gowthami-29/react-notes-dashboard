import { useContext, useEffect, useRef, useState } from "react";
import {NotesContext} from "../context/NotesContext"
const NoteInput =()=>{
    const [text,setText]=useState("");
    const {notes,setNotes}=useContext(NotesContext)
    const inputRef=useRef();
    useEffect(()=>{
        inputRef.current.focus();
    },[]);
    const addNote=()=>{
        if(text.trim()==="") return;
        const newNote={
            id:Date.now(),
            text:text
        };
        setNotes([...notes,newNote]);
        setText("")
    };
    return(
        <div>
            <input ref={inputRef} value={text} onChange={(e)=>setText(e.target.value)
                
            } placeholder="Enter note"/>
            <button onClick={addNote}> Add Note</button>
        </div>
    )
}
export default NoteInput;