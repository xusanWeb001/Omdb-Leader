
const API_KEY = "197d2ca3";

async function searchMovie() {

    const query = document.getElementById("searchInput").value;

    if (!query) return;

    document.getElementById("loading").style.display = "block";

    const res = await fetch(
        `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`
    );

    const data = await res.json();

    document.getElementById("loading").style.display = "none";

    const movies = document.getElementById("movies");

    movies.innerHTML = "";

    if (data.Search) {

        data.Search.forEach(movie => {

            movies.innerHTML += `
<div class="movie-card"
onclick="showMovie('${movie.imdbID}')">

<img src="${movie.Poster}" alt="">

<div class="movie-info">
<h3>${movie.Title}</h3>
<p>${movie.Year}</p>
</div>

</div>
`;

        });

    } else {

        movies.innerHTML =
            "<h2 style='text-align:center;width:100%'>No Movies Found</h2>";

    }

}

async function showMovie(id) {

    const res = await fetch(
        `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`
    );

    const movie = await res.json();

    document.getElementById("movieDetails").innerHTML = `

<div class="details">

<img src="${movie.Poster}" alt="">

<div class="text">

<h2>${movie.Title}</h2>

<p><strong>Year:</strong> ${movie.Year}</p>

<p><strong>Genre:</strong> ${movie.Genre}</p>

<p><strong>Director:</strong> ${movie.Director}</p>

<p><strong>IMDb Rating:</strong> ⭐ ${movie.imdbRating}</p>

<p><strong>Runtime:</strong> ${movie.Runtime}</p>

<p><strong>Plot:</strong> ${movie.Plot}</p>

<div class="actors">

<h3>🎭 Actors</h3>

<p>${movie.Actors}</p>

</div>

</div>

</div>

`;

    document.getElementById("modal").style.display = "flex";

}

document.getElementById("close").onclick = () => {
    document.getElementById("modal").style.display = "none";
}

window.onclick = (e) => {
    if (e.target.id === "modal") {
        document.getElementById("modal").style.display = "none";
    }
}

document.getElementById("searchInput")
    .addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            searchMovie();
        }
    });