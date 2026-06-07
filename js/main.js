const API_KEY = "197d2ca3";

const searchInput = document.querySelector(".search-input");
const searchBtn = document.querySelector(".search-btn");
const moviesList = document.querySelector(".movies-list");
const themeBtn = document.querySelector(".theme-btn");
const spinner = document.querySelector(".spinner-box");

let theme = localStorage.getItem("theme") || "dark";

if (theme === "light") {
    document.body.classList.add("light");
    themeBtn.textContent = "☀️";
} else {
    themeBtn.textContent = "🌙";
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        localStorage.setItem("theme", "light");
        themeBtn.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "dark");
        themeBtn.textContent = "🌙";
    }

});

searchBtn.addEventListener("click", () => {
    searchMovie();
});

searchInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {
        searchMovie();
    }

});

async function searchMovie() {

    const value = searchInput.value.trim();

    if (!value) return;

    spinner.style.display = "flex";
    moviesList.innerHTML = "";

    const res = await fetch(
        `https://www.omdbapi.com/?s=${value}&apikey=${API_KEY}`
    );

    const data = await res.json();

    spinner.style.display = "none";

    if (data.Search) {

        data.Search.forEach((movie) => {

            moviesList.innerHTML += `
                <div class="card">
                    <img src="${movie.Poster}" alt="${movie.Title}">

                    <div class="info">
                        <h3>${movie.Title}</h3>
                        <p>${movie.Year}</p>
                    </div>
                </div>
            `;

        });

    } else {

        moviesList.innerHTML = `
            <h2>No Movies Found</h2>
        `;

    }

}