import UserCard from "../../components/UserCard/UserCard";
import WeatherWidget from "../../components/WeatherWidget/WeatherWidget";
import TimerWidget from "../../components/TimerWidget/TimerWidget";
import NotesWidget from "../../components/NotesWidget/NotesWidget";
import NewsWidget from "../../components/NewsWidget/NewsWidget";

import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">

      {/* LEFT SIDE */}
      <div className="left-section">

        <div className="top-row">
          <UserCard />
          <WeatherWidget />
        </div>

        <div className="middle-row">
          <NotesWidget />
        </div>

        <div className="bottom-row">
          <TimerWidget />
        </div>

        {/* MOVIES BUTTON (FULL WIDTH CTA) */}
        <div className="cta-section">
          <button
            className="browse-btn"
            onClick={() => navigate("/movies")}
          >
            Browse Movies
          </button>
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="right-section">
        <NewsWidget />
      </div>

    </div>
  );
}

export default Dashboard;