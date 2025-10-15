const jokeEl = document.getElementById('joke');
const jokeBtn = document.getElementById('jokeBtn');

const apiURL = 'https://v2.jokeapi.dev/joke/Any?type=single';

async function getJoke() {
  try {
    jokeEl.textContent = 'Loading joke... 😂';
    const response = await fetch(apiURL);
    const data = await response.json();
    jokeEl.textContent = data.joke;
  } catch (error) {
    jokeEl.textContent = 'Oops! Failed to fetch a joke 😅';
    console.error(error);
  }
}

jokeBtn.addEventListener('click', getJoke);
