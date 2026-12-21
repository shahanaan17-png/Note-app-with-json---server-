import { toast } from "react-toastify";
import { useNotes } from "../context/NotesContext";

import Navbar from "../components/Navbar";
import NoteCard from "../components/NoteCard";

function Archive() {

  const {
    notes,
    deleteNote,
    toggleArchive
  } = useNotes();

  const archivedNotes = notes.filter(
    note => note.archived
  );

  const handleDelete = async (id) => {
    try {
      await deleteNote(id);
      toast.success("Note deleted!");
    } catch {
      toast.error("Delete failed!");
    }
  };

  const handleArchive = async (id) => {
    try {
      await toggleArchive(id);
      toast.success("Note unarchived!");
    } catch {
      toast.error("Action failed!");
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] p-5 font-sans">

      <Navbar />

      <h1 className="my-5 text-3xl font-bold text-neutral-900">Archived Notes</h1>

      {archivedNotes.length === 0 ? (
        <p className="py-4 text-neutral-600">No archived notes.</p>
      ) : (

        <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
          {archivedNotes.map(note => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={() => {}}
              onDelete={handleDelete}
              onArchive={handleArchive}
            />
          ))}
        </div>

      )}

    </div>
  );
}

export default Archive;