import React, { useState } from "react";
import plusIcon from "../assets/plus.svg";
import editIcon from "../assets/edit.svg";
import deleteIcon from "../assets/delete.svg";
import emptyImage from "../assets/empty.png";

export default function TodoList() {
  const [notes, setNotes] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentNote, setCurrentNote] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleApply = () => {
    if (!currentNote.trim()) return;

    const newNote = {
      text: currentNote,
      time: new Date().toLocaleString(),
    };

    if (editIndex !== null) {
      const updated = [...notes];
      updated[editIndex] = newNote;
      setNotes(updated);
    } else {
      setNotes([...notes, newNote]);
    }

    setCurrentNote("");
    setEditIndex(null);
    setShowModal(false);
  };

  const handleDelete = (i) => {
    setNotes(notes.filter((_, index) => index !== i));
  };

  const handleEdit = (i) => {
    setCurrentNote(notes[i].text);
    setEditIndex(i);
    setShowModal(true);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="relative w-full max-w-lg bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-center text-lg font-semibold mb-4">TODO LIST</h1>

        {notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-gray-500">
            <img
              src={emptyImage}
              alt="Empty"
              className="w-56 h-56 mb-3 opacity-80"
            />
            <p className="text-sm">Empty...</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {notes.map((note, index) => (
              <li
                key={index}
                className="flex justify-between items-center bg-purple-50 p-3 rounded-lg border border-purple-200 hover:shadow-md transition"
              >
                <div>
                  <p className="text-gray-700">{note.text}</p>
                  <p className="text-xs text-gray-400">{note.time}</p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleEdit(index)}
                    className="hover:scale-110 transition"
                  >
                    <img
                      src={editIcon}
                      alt="Edit"
                      className="w-5 h-5"
                    />
                  </button>

                  <button
                    onClick={() => handleDelete(index)}
                    className="hover:scale-110 transition"
                  >
                    <img
                      src={deleteIcon}
                      alt="Delete"
                      className="w-5 h-5"
                    />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Qo‘shish tugmasi */}
        <button
          onClick={() => setShowModal(true)}
          className="absolute bottom-15 right-5  p-4 rounded-full  transition"
        >
          <img src={plusIcon} alt="Add" className="w-5 h-5 invert" />
        </button>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10">
            <div className="bg-white p-6 rounded-md w-80 shadow-lg">
              <h2 className="text-center font-semibold mb-3">
                {editIndex !== null ? "EDIT NOTE" : "NEW NOTE"}
              </h2>

              <input
                type="text"
                value={currentNote}
                onChange={(e) => setCurrentNote(e.target.value)}
                placeholder="Input your note..."
                className="w-full border border-gray-300 rounded px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
              />

              <div className="flex justify-end gap-3">
                <button
                  onClick={() => {
                    setShowModal(false);
                    setCurrentNote("");
                    setEditIndex(null);
                  }}
                  className="px-3 py-1 text-gray-600 border border-gray-300 rounded hover:bg-gray-100"
                >
                  CANCEL
                </button>

                <button
                  onClick={handleApply}
                  className="px-4 py-1 bg-purple-600 text-white rounded hover:bg-purple-700"
                >
                  APPLY
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
