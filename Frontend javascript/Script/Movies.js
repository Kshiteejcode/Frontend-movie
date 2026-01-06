const container = document.getElementById('watchlist')
let watchlist = JSON.parse(localStorage.getItem('watchlist')) || []

if (!watchlist.length) {
  container.innerHTML = `<p>Your watchlist is empty</p>`
}

function renderWatchlist() {
  container.innerHTML = ''
  watchlist.forEach(movie => {
    container.innerHTML += `
      <article class="movie-card">
        <img src="${movie.Poster}" alt="${movie.Title}" />
        <h3>${movie.Title}</h3>
        <p>⭐ ${movie.imdbRating}</p>
        <button data-id="${movie.imdbID}">Remove</button>
      </article>
    `
  })
}

renderWatchlist()

document.addEventListener('click', e => {
  if (e.target.dataset.id) {
    watchlist = watchlist.filter(m => m.imdbID !== e.target.dataset.id)
    localStorage.setItem('watchlist', JSON.stringify(watchlist))
    renderWatchlist()
  }
})
