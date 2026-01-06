const form = document.getElementById('search-form')
const input = document.getElementById('search-input')
const results = document.getElementById('results')

let moviesData = []
let watchlist = JSON.parse(localStorage.getItem('watchlist')) || []

form.addEventListener('submit', e => {
  e.preventDefault()
  results.innerHTML = ''
  moviesData = []
  fetchMovies(input.value)
})

async function fetchMovies(query) {
  try {
    const res = await fetch(
      `https://www.omdbapi.com/?s=${query}&type=movie&apikey=7a84a77`
    )
    const data = await res.json()

    if (data.Response === "False") {
      results.innerHTML = `<p>No movies found for "${query}"</p>`
      return
    }

    data.Search.forEach(movie => getMovieDetails(movie.imdbID))
  } catch (err) {
    results.innerHTML = `<p>Error fetching movies. Check API key & internet.</p>`
    console.error(err)
  }
}

async function getMovieDetails(id) {
  const res = await fetch(
    `https://www.omdbapi.com/?i=${id}&apikey=7a84a77`
  )
  const movie = await res.json()
  moviesData.push(movie)
  renderMovie(movie)
}


function renderMovie(movie) {
  const isAdded = watchlist.some(m => m.imdbID === movie.imdbID)

  results.innerHTML += `
    <article class="movie-card">
      <img src="${movie.Poster}" alt="${movie.Title}" />
      <h3>${movie.Title}</h3>
      <p>⭐ ${movie.imdbRating}</p>
      <button data-id="${movie.imdbID}" ${isAdded ? 'disabled' : ''}>
        ${isAdded ? 'Added' : 'Add to Watchlist'}
      </button>
    </article>
  `
}

document.addEventListener('click', e => {
  if (e.target.dataset.id) {
    const movie = moviesData.find(m => m.imdbID === e.target.dataset.id)
    watchlist.push(movie)
    localStorage.setItem('watchlist', JSON.stringify(watchlist))
    e.target.textContent = 'Added'
    e.target.disabled = true
  }
})
