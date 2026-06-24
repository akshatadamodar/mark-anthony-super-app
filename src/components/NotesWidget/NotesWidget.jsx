import { useSelector, useDispatch } from "react-redux";
import { setNote } from "../../store/noteSlice";

import "./NotesWidget.css";

function NotesWidget() {
  const note = useSelector((state) => state.note.note);

  const dispatch = useDispatch();

  const handleChange = (e) => {
    dispatch(setNote(e.target.value));

    localStorage.setItem("note", e.target.value);
  };

  return (
    <div className="notes-card">

      <h2>All Notes</h2>

      <textarea
        placeholder="Write your notes here..."
        value={note}
        onChange={handleChange}
      />

    </div>
  );
}

export default NotesWidget;