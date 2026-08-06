const API_KEY = "54d93d159214be0454ee455afa93365b"; 
const BASE_URL = "https://api.themoviedb.org/3"; 
const IMAGE = "https://image.tmdb.org/t/p/w500"; 

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");
const mainContainer = document.getElementById("mainContainer");

async function getMovies() {
    try {
        const response = await fetch(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}`);
        const data = await response.json();
        
        console.log("TMDB Response:", data);

        if (data.results) {
            display(data.results);
        } else {
            message.innerText = data.status_message || "Error: No results found.";
        }
    } catch (error) {
        message.innerText = "Network Error. TMDB might be blocked on your internet.";
        console.log("Error details:", error);
    }
}

async function searchMovies(event) {
    if (event) {
        event.preventDefault();
    }
    
    const query = searchInput.value.trim();
    
    if (query !== "") {
        try {
            const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`);
            const data = await response.json();
            
            console.log("Search Response:", data);

            if (data.results) {
                display(data.results);
            } else {
                message.innerText = data.status_message || "Error: No results found.";
            }
        } catch (error) {
            message.innerText = "Network Error. TMDB might be blocked on your internet.";
            console.log("Error details:", error);
        }
    } else {
        getMovies();
    }
}

function display(movies) {
    mainContainer.innerHTML = ""; 

    if (movies.length === 0) {
        message.innerText = "No movies match your search!";
        return;
    } else {
        message.innerText = "";
    }

    movies.forEach(movie => {
        const card = document.createElement("div");
        card.classList.add("card");

        const img = document.createElement("img");
        if (movie.poster_path) {
            img.src = IMAGE + movie.poster_path;
        } else {
            img.src = "https://via.placeholder.com/500x750?text=No+Image";
        }

        const title = document.createElement("h3");
        title.innerText = movie.title;

        card.appendChild(img);
        card.appendChild(title);
        
        mainContainer.appendChild(card);
    });
}

searchBtn.addEventListener("click", searchMovies);

searchInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        searchMovies(event);
    }
});

getMovies();