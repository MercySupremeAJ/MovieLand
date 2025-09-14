// src/App.jsx
import React from "react";

const movies = [
  { title: "Inception", year: "2010", genre: "Sci-Fi", poster: "https://m.media-amazon.com/images/I/51zUbui+gbL._AC_.jpg" },
  { title: "Interstellar", year: "2014", genre: "Adventure", poster: "https://m.media-amazon.com/images/I/71y7+U5qfZL._AC_SY679_.jpg" },
  { title: "The Dark Knight", year: "2008", genre: "Action", poster: "https://m.media-amazon.com/images/I/51k0qa6zY-L._AC_.jpg" },
  { title: "Avatar", year: "2009", genre: "Fantasy", poster: "https://m.media-amazon.com/images/I/41vu1n04DIL._AC_.jpg" },
  { title: "Avengers: Endgame", year: "2019", genre: "Action", poster: "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SY679_.jpg" },
  { title: "Titanic", year: "1997", genre: "Romance", poster: "https://m.media-amazon.com/images/I/71rNJQ2g-EL._AC_SY679_.jpg" },
  { title: "Joker", year: "2019", genre: "Drama", poster: "https://m.media-amazon.com/images/I/71KkR7lnoaL._AC_SY679_.jpg" },
  { title: "Frozen II", year: "2019", genre: "Animation", poster: "https://m.media-amazon.com/images/I/81aA7hEEykL._AC_SY679_.jpg" },
  { title: "Black Panther", year: "2018", genre: "Action", poster: "https://m.media-amazon.com/images/I/81rHhUq6tJL._AC_SY679_.jpg" },
  { title: "Doctor Strange", year: "2016", genre: "Fantasy", poster: "https://m.media-amazon.com/images/I/91hKc7xCE3L._AC_SY679_.jpg" },
];

function App() {
  return (
    <main className="bg-gray-100 min-h-screen">
      {/* Header */}
      <header className="bg-gray-900 text-white p-6 shadow-md">
        <h1 className="text-3xl font-bold">🎬 Movieland</h1>
      </header>

      {/* Movie Grid */}
      <section className="grid gap-6 px-6 py-10
                          w-screen max-w-full
                          grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {movies.map((movie, index) => (
          <div key={index} className="bg-white shadow-lg rounded-lg overflow-hidden">
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold">{movie.title}</h2>
              <p className="text-gray-600">
                {movie.year} • {movie.genre}
              </p>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}

export default App;
