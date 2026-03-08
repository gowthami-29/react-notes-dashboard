import NoteInput from "./components/NoteInput";
import NotesCount from "./components/NotesCount";
import NoteList from "./components/NotesList";

function App(){
    return(
        <div style={{padding:"20px"}}>
            <h1>Notes Dashboard</h1>
            <NoteInput/>
            <NotesCount/>
            <NoteList/>
        </div>
    )
}
export default App;