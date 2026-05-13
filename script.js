const textInput = document.getElementById("textInput");
const searchButton = document.getElementById("searchButton");
const section = document.querySelector("section");


if (localStorage.getItem("lastTitle") !== "null") {
  section.innerHTML = `<p>
    Title: ${localStorage.getItem("lastTitle")},</br>
    Year: ${localStorage.getItem("lastYear")},</br>
    Genre: ${localStorage.getItem("lastGenre")},</br>
    Director: ${localStorage.getItem("lastDirector")},</br>
    Poster: 
    <img src="${localStorage.getItem("lastPoster")}" style="max-width: 100%; height: auto; display: block;" onerror="this.style.display = 'none'; this.nextElementSibling.style.display = 'block';" />
    <span style="display: none;">Couldn't find poster.</span>
    </p>`;
}

searchButton.addEventListener("click", async (e) => {
  const data = await getAPI();
  if (data != -1) {
    section.innerHTML = `<p>
    Title: ${data.Title},</br>
    Year: ${data.Year},</br>
    Genre: ${data.Genre},</br>
    Director: ${data.Director},</br>
    Poster: 
    <img src="${data.Poster}" style="max-width: 100%; height: auto; display: block;" onerror="this.style.display = 'none'; this.nextElementSibling.style.display = 'block';" />
    <span style="display: none;">Couldn't find poster.</span>
    </p>`;
    localStorage.setItem("lastTitle", data.Title);
    localStorage.setItem("lastYear", data.Year);
    localStorage.setItem("lastGenre", data.Genre);
    localStorage.setItem("lastDirector", data.Director);
    localStorage.setItem("lastPoster", data.Poster);
  } else {
    section.innerHTML = `Couldn't find movie "${textInput.value}"`;
  }
})

async function getAPI(){
  const res = await fetch(`http://www.omdbapi.com/?apikey=b41c7f49&t=${textInput.value}`)
  const data = await res.json();
  if (data.Title == undefined){
    return -1;
  }
  return data
}