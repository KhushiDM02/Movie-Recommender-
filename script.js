const movies = [
    {
        name: "Inception",
        genre: "Sci-Fi",
        rating: "⭐ 8.8/10",
        description: "A thief enters people's dreams to steal secrets.",
        image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"
    },
    {
        name: "The Dark Knight",
        genre: "Action",
        rating: "⭐ 9.0/10",
        description: "Batman fights crime in Gotham City.",
        image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
    },
    {
        name: "The Hangover",
        genre: "Comedy",
        rating: "⭐ 7.7/10",
        description: "Friends experience a crazy night in Las Vegas.",
        image: "https://image.tmdb.org/t/p/w500/uluhlXubGu1VxU63X9VHCLWDAYP.jpg"
    },
    {
        name: "Titanic",
        genre: "Romance",
        rating: "⭐ 7.9/10",
        description: "A beautiful love story aboard a famous ship.",
        image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg"
    },
    {
        name: "The Conjuring",
        genre: "Horror",
        rating: "⭐ 7.5/10",
        description: "Paranormal investigators explore a haunted house.",
        image: "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg"
    },
    {
        name: "Shutter Island",
        genre: "Thriller",
        rating: "⭐ 8.2/10",
        description: "A detective investigates a mysterious disappearance.",
        image: "https://image.tmdb.org/t/p/w500/4GDy0PHYX3VRXUtwK5ysFbg3kEx.jpg"
    },
    {
        name: "Interstellar",
        genre: "Sci-Fi",
        rating: "⭐ 8.7/10",
        description: "Astronauts travel through space to save humanity.",
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
    },
    {
        name: "Avengers: Endgame",
        genre: "Action",
        rating: "⭐ 8.4/10",
        description: "Superheroes unite to save the universe.",
        image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"
    }
];

// Display movies on the website
function displayMovies(movieArray) {

    const movieList = document.getElementById("movieList");

    movieList.innerHTML = "";

    if (movieArray.length === 0) {
        movieList.innerHTML = "<p>No movies found!</p>";
        return;
    }

    movieArray.forEach(movie => {

        const card = document.createElement("div");

        card.className = "movie-card";

        card.innerHTML = `
            <img src="${movie.image}" 
                 alt="${movie.name}"
                 onerror="this.style.display='none'">

            <h3>${movie.name}</h3>

            <p>${movie.genre}</p>

            <p class="rating">${movie.rating}</p>

            <p>${movie.description}</p>
        `;

        movieList.appendChild(card);
    });
}

// Recommend movies based on selected genre
function recommendMovies() {

    const selectedGenre = document.getElementById("genre").value;

    if (selectedGenre === "All") {

        displayMovies(movies);

    } else {

        const filteredMovies = movies.filter(
            movie => movie.genre === selectedGenre
        );

        displayMovies(filteredMovies);
    }
}

// Display all movies when website opens
displayMovies(movies);