const movieInput = document.querySelector(".movieInput")
const movieContainer = document.querySelector(".movieContainer")

async function getData(movie){
    const URL = `http://www.omdbapi.com/?t=${movie}&apikey=d1db0625`
    const res = await fetch(`${URL}`)
    const data = await res.json()
    adddatatoHtml(data)
    console.log(data)
}


movieInput.addEventListener("keydown",(e)=>{
    if(e.key === "Enter"){
        getData(movieInput.value.trim())
    }
})

function adddatatoHtml(data){
    movieContainer.innerHTML = ""
    movieContainer.innerHTML = `<div class="movieimgContainer">
            <img src="${data.Poster}" alt="">
        </div>
        <div class="movieinfoContainer">
            <h1 class="MovieTitle">${data.Title}</h1>
            <div class="ratingandyearContainer">
                <p><b>Year : </b><span class="MovieYear">${data.Year}</span></p>
                <p><b>Rating : </b><span class="MovieRating">${data.Rated}</span></p>
                <p><b>Released : </b><span class="MovieReleased">${data.Released}</span></p>
            </div>
            <p><b>Genre : </b><span class="MovieGenre">${data.Genre}</span></p>
            <p><b>Writer : </b><span class="movieWriter">${data.Writer}</span></p>
            <p><b>Actors : </b><span class="movieActors">${data.Actors}</span></p>
            <p><b>Plot : </b><span class="moviePlot">${data.Plot}</span></p>
            <p class="language"><b>Language : </b><span class="MovieLanguage">${data.Language}</span></p>
            <div class="awardContainer">
                <i class="fa-solid fa-award"></i>
                <p class="MovieAward">${data.Awards}
                </p>
            </div>

        </div>`
}

