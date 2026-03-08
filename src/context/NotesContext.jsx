import { createContext, useEffect, useState } from "react";
export const NotesContext=createContext()
export const NotesProvider=({children})=>{
    const [notes,setNotes]=useState([])
    useEffect(()=>{
        const saveNotes=JSON.parse(localStorage.getItem("notes"));
        if(saveNotes){
            setNotes(saveNotes)
        }
    },[]);
    useEffect(()=>{
        localStorage.setItem("notes",JSON.stringify(notes))
    },[notes])
    return(
        <NotesContext.Provider value={{notes,setNotes}}>
            {children}
        </NotesContext.Provider>
    )
}
