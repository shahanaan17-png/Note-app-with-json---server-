import { useState } from "react";

function NoteForm({ onSave, editingNote, onCancel }) {

  const [title, setTitle] = useState(editingNote?.title || "");
  const [content, setContent] = useState(editingNote?.content || "");
  const [color, setColor] = useState(editingNote?.color || "yellow");
  const [tags, setTags] = useState(editingNote?.tags?.join(", ") || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) return;

    onSave({
      title,
      content,
      color,
      tags: tags.split(",").map(tag => tag.trim()).filter(Boolean),
      archived: editingNote?.archived || false,
      stock: editingNote?.stock ?? 1
    });

    if (!editingNote) {
      setTitle("");
      setContent("");
      setColor("yellow");
      setTags("");
    }
  };

  return (
    <form className="mb-6 rounded-[10px] bg-white p-5 shadow-sm" onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Note title"
        className="my-[10px] block w-full rounded-[5px] border border-[#ccc] p-3"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Write your note..."
        className="my-[10px] block min-h-32 w-full resize-y rounded-[5px] border border-[#ccc] p-3"
        value={content}
        onChange={e => setContent(e.target.value)}
      />

      <select
        className="my-[10px] block w-full rounded-[5px] border border-[#ccc] bg-white p-3"
        value={color}
        onChange={e => setColor(e.target.value)}
      >
        <option value="yellow">Yellow</option>
        <option value="green">Green</option>
        <option value="blue">Blue</option>
        <option value="pink">Pink</option>
      </select>

      <input
        type="text"
        placeholder="Tags (comma separated)"
        className="my-[10px] block w-full rounded-[5px] border border-[#ccc] p-3"
        value={tags}
        onChange={e => setTags(e.target.value)}
      />

      <button className="m-[5px] cursor-pointer rounded-[5px] border-0 bg-[#333] px-[15px] py-[10px] text-white hover:bg-neutral-700" type="submit">
        {editingNote ? "Update Note" : "Add Note"}
      </button>

      {editingNote && (
        <button className="m-[5px] cursor-pointer rounded-[5px] border-0 bg-[#333] px-[15px] py-[10px] text-white hover:bg-neutral-700" type="button" onClick={onCancel}>
          Cancel
        </button>
      )}

    </form>
  );
}

export default NoteForm;