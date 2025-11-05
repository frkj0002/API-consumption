import { API_KEY, BASE_URL } from './info.js';
// import { BASE_URL } from './info.js';

const endpoints = {
    "now-playing": "/now_playing?language=en-US&page=1",
    "popular": "/popular?language=en-US&page=1",
    "top-rated": "/top_rated?language=en-US&page=1",
    "upcoming": "/upcoming?language=en-US&page=1"
};

const imageBase = "https://image.tmdb.org/t/p/w200";

function fetchMovies(category) {
    const container = document.querySelector('#movies-container');
    const template = document.querySelector('#movie-template');

    fetch(`${BASE_URL}${endpoints[category]}`, {
        headers: {
            accept: "application/json",
            Authorization: `Bearer ${API_KEY}`
        }
    })
    
    .then(res => res.json())
    .then(data => {
        console.log(data);
        container.innerHTML = "";
        data.results.forEach(movie => {
            const clone = template.content.cloneNode(true);

            clone.querySelector(".title").textContent = movie.title;
            clone.querySelector(".overview").textContent = movie.overview || 'Overview not available';
            

            clone.querySelector(".original-title").textContent = movie.original_title;
            clone.querySelector(".release-date").textContent = movie.release_date;

            const img = clone.querySelector(".poster");
            if (movie.poster_path) {
                img.src = imageBase + movie.poster_path;
                img.alt = movie.title + "poster";
            } else {
                img.alt = "No poster available"
            }

            container.appendChild(clone);
        });
    })
    .catch(error => console.log(error));
}

document.querySelectorAll("nav > ul > li > button").forEach(menuOption => {
    menuOption.addEventListener('click', function (e) {
        e.preventDefault();
 
        document.querySelectorAll("nav > ul > li > button")
            .forEach(option => option.classList.remove("selected"));
 
        this.classList.add('selected');
 
        const dataTarget = this.getAttribute('data-target');
 
        fetchMovies(dataTarget);
    });
});
 
document.querySelector('nav > ul > li > button').click();


// Object.keys(endpoints).forEach(category => {
//     document.getElementById(category).addEventListener("click", e => {
//         e.preventDefault();
//         fetchMovies(category);
//     });
// });

// fetchMovies("now-playing");

// document.querySelectorAll('nav > ul > li > a').forEach(menuOption => {
//     menuOption.addEventListener('click', function() {
        
//         // Only the clicked menu option is displayed as selected.
//         document.querySelectorAll(`nav > ul > li > a`).forEach(option => {
//             option.classList.remove('selected');
//         });
//         this.classList.add('selected');
        
//         // The page title is updated accordingly
//         document.title = `${this.innerText} | Restaurant EK`;
        
//         // The corresponding page is shown. The rest are hidden
//         const dataTarget = this.getAttribute('data-target');        
//         document.querySelector(`#${dataTarget}`).classList.remove('hidden');
//         document.querySelectorAll(`.page:not(#${dataTarget})`).forEach(page => {
//             page.classList.add('hidden');
//         });
//     });
// });