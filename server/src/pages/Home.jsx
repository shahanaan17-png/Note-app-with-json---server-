import { useState } from "react";
import { toast } from "react-toastify";

import { useNotes } from "../context/NotesContext";

import Navbar from "../components/Navbar";
import NoteCard from "../components/NoteCard";
import NoteForm from "../components/NoteForm";
import SearchBar from "../components/SearchBar";
import Loading from "../components/Loading";

function Home() {

  const {
    notes,
    loading,
    createNote,
    updateNote,
    deleteNote,
    toggleArchive,
    searchNotes
  } = useNotes();

  const [search, setSearch] = useState("");
  const [editingNote, setEditingNote] = useState(null);

  const handleSave = async (note) => {
    try {
      if (editingNote) {
        await updateNote(editingNote.id, note);
        toast.success("Note updated successfully!");
        setEditingNote(null);
      } else {
        await createNote(note);
        toast.success("Note created successfully!");
      }
    } catch {
      toast.error("Something went wrong!");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteNote(id);
      toast.success("Note deleted successfully!");
    } catch {
      toast.error("Delete failed!");
    }
  };

  const handleArchive = async (id) => {
    try {
      await toggleArchive(id);
      toast.success("Archive status updated!");
    } catch {
      toast.error("Archive failed!");
    }
  };

  const filteredNotes = searchNotes(search).filter(
    note => !note.archived
  );

  return (
    <div className="min-h-screen bg-[#f5f5f5] p-5 font-sans">

      <Navbar />

      <h1 className="my-5 text-3xl font-bold text-neutral-900">My Notes</h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <NoteForm
        onSave={handleSave}
        editingNote={editingNote}
        onCancel={() => setEditingNote(null)}
      />

      {loading ? (
        <Loading />
      ) : (

        <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
          {filteredNotes.map(note => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={setEditingNote}
              onDelete={handleDelete}
              onArchive={handleArchive}
            />
          ))}

          {filteredNotes.length === 0 && (
            <p className="col-span-full py-4 text-neutral-600">No notes found.</p>
          )}

        </div>

      )}

    </div>
  );
}

export default Home;