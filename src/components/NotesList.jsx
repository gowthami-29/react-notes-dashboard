import { useContext, useState } from "react";
import { NotesContext } from "../context/NotesContext";
const NoteList=()=>{
    const {notes}=useContext(NotesContext)
    const [selected, setSelected]=useState(null)
    return(
        <div>
            <h3>Notes</h3>
            {
                notes.map((note)=>(
                    <div key={note.id} onClick={()=>setSelected(note.id)}
                    style={{padding:"10px", margin:"5px", border:"1px solid black",
                        background:selected===note.id?"yellow":"white",cursor:"pointer"
                    }}>{note.text}</div>
                ))
            }
        </div>
    )
}
export default NoteList;