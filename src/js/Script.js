// selecao de elementos
const moodTextArea = document.getElementById("mood-textarea");
const searchButton = document.getElementById("search-button");
const resultsDiv = document.getElementById("results");
const movieGrid = document.getElementById("movie")


// funcoes
const setupEventListeners = () => {

    moodTextArea.addEventListener("keypress", (e) => {

        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSearchClick();
        }
    })

    searchButton.addEventListener("click", handleSearchClick);
}

const handleSearchClick = async () => {
    const mood = moodTextArea.value.trim();
    if (!mood) {
        alert("Por favor, insira algo para busca");
        return;
    }

    const response = await fetch('https://nyamh.app.n8n.cloud/webhook/botflix', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ userPrompt: mood })
    });

    const data = await response.json();
    const posterUrl = `https://image.tmdb.org/t/p/w500${data.results[0].poster_path}`;

    if (data && data.results.length > 0) {
        const resultsDiv = document.getElementById("results");

        const movieGrid = document.getElementById("movie") || document.createElement('div');

        resultsDiv.style.display = "block";

        movieGrid.innerHTML = `
                        <div id="movie-card">
                            <p id="movie-release-date">Data de Lançamento: ${data.results[0].release_date}</p>
                            <img src="${posterUrl}" alt="Poster de ${data.results[0].title}" id="movie-poster"/>
                            <h3 id="movie-title">${data.results[0].title}</h3>
                            <p id="movie-overview">${data.results[0].overview}</p>
                            <p id="movie-rating"><span>&#9733;</span>
                                ${Number(data.results[0].vote_average).toFixed(1)} / 10
                            </p>
                        </div>
                `;

        if (!document.getElementById("movie")) resultsDiv.appendChild(movieGrid);
    }
}

//eventos
document.addEventListener("DOMContentLoaded", () => {
    setupEventListeners();
});