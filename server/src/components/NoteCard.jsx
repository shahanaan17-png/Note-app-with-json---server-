function NoteCard({ note, onEdit, onDelete, onArchive }) {

  return (
    <div
      className="m-[10px] rounded-[10px] p-[15px]"
      style={{
        backgroundColor: note.color,
      }}
    >

      <h3 className="text-lg font-semibold">{note.title}</h3>

      <p className="my-3">{note.content}</p>

      <p className="mb-3">
        Tags: {note.tags.join(", ")}
      </p>

      <button className="m-[5px] cursor-pointer rounded-[5px] border-0 bg-[#333] px-[15px] py-[10px] text-white hover:bg-neutral-700" onClick={() => onEdit(note)}>
        Edit
      </button>

      <button className="m-[5px] cursor-pointer rounded-[5px] border-0 bg-[#333] px-[15px] py-[10px] text-white hover:bg-neutral-700" onClick={() => onDelete(note.id)}>
        Delete
      </button>

      <button className="m-[5px] cursor-pointer rounded-[5px] border-0 bg-[#333] px-[15px] py-[10px] text-white hover:bg-neutral-700" onClick={() => onArchive(note.id)}>
        {note.archived ? "Unarchive" : "Archive"}
      </button>

    </div>
  );
}

export default NoteCard;