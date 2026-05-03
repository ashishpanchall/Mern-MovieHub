import axios from "axios"
import React, { useState } from "react"

const App = () => {

  const [movie, setMovie] = useState("")
  const [data, setData] = useState([])

  const API_KEY = "9f3ff144"

  const SearchMovie = async () => {
    if (!movie) return;

    try {
      const res = await axios.get(`https://www.omdbapi.com/?t=${movie}&apikey=${API_KEY}`)
      setData(res.data)
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div style={styles.container}>

      <h1 style={styles.title}>🎬 Movie Finder</h1>

      {/* Search Bar */}
      <div style={styles.searchBox}>
        <input
          type="text"
          placeholder="Search movie..."
          value={movie}
          onChange={(e) => setMovie(e.target.value)}
          style={styles.input}
        />

        <button onClick={SearchMovie} style={styles.button}>
          Search
        </button>
      </div>

      {/* Result */}
      {data && data.Response === "True" && (
        <div style={styles.card}>

          <img src={data.Poster} alt="poster" style={styles.image} />

          <div style={styles.details}>
            <h2 style={{ margin: "0 0 10px 0" }}>{data.Title}</h2>
            <p><b>Year:</b> {data.Year}</p>
            <p><b>IMDB Rating:</b> ⭐ {data.imdbRating}</p>
          </div>

        </div>
      )}

      {data && data.Response === "False" && (
        <p style={styles.error}>❌ Movie not found</p>
      )}

    </div>
  )
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingTop: "40px",
    background: "#f1f5f9",
    fontFamily: "Inter, system-ui, Arial, sans-serif"
  },

  title: {
    marginBottom: "20px",
    color: "#0f172a"
  },

  searchBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "30px"
  },

  input: {
    padding: "10px",
    width: "250px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px"
  },

  button: {
    padding: "10px 16px",
    background: "#6366f1",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  card: {
    display: "flex",
    gap: "20px",
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    maxWidth: "500px",
    alignItems: "center"
  },

  image: {
    width: "150px",
    borderRadius: "8px"
  },

  details: {
    textAlign: "left"
  },

  error: {
    color: "red",
    fontWeight: "bold"
  }
}

export default App