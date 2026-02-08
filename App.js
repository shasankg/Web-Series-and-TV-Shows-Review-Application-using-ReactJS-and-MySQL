import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [shows, setShows] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/shows") // Fetch TV shows from backend
      .then((response) => setShows(response.data))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  const filteredShows = shows.filter((show) =>
    show.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial", padding: "20px" }}>
      <h1 style={{ color: "#007bff" }}>📺 TV Shows</h1>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search TV Shows..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          padding: "10px",
          width: "50%",
          marginBottom: "20px",
          border: "2px solid #007bff",
          borderRadius: "5px",
          fontSize: "16px",
        }}
      />

      {filteredShows.length === 0 ? (
        <p style={{ fontSize: "18px", fontStyle: "italic" }}>No results found...</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {filteredShows.map((show) => (
            <li
              key={show.id}
              style={{
                marginBottom: "20px",
                padding: "15px",
                border: "2px solid #007bff",
                borderRadius: "10px",
                width: "50%",
                margin: "auto",
                backgroundColor: "#f8f9fa",
              }}
            >
              <h2 style={{ color: "#343a40" }}>{show.title}</h2>
              <p><b>Genre:</b> {show.genre}</p>
              <p><b>Rating:</b> {show.rating} ⭐</p>
              <p><b>Available on:</b> {show.platform}</p>
              <p><b>Summary:</b> {show.summary}</p>
              <a
                href={show.trailer}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  marginTop: "10px",
                  padding: "8px 15px",
                  backgroundColor: "#007bff",
                  color: "white",
                  textDecoration: "none",
                  borderRadius: "5px",
                }}
              >
                🎬 Watch Trailer
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
