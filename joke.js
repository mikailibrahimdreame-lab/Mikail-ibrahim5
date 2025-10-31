const jokecont = document.getElementById("joke");
const btn = document.getElementById("btn");
const url = "https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,sexist&type=single";

let getjoke = () => {
    jokecont.classList.remove("fade");
fetch(url)
.then(data => data.json())
.then(item => {
    jokecont.textContent = `${item.joke}`;
    jokecont.classList.add("fade");
});
}
btn.addEventListener("click",getjoke);
getjoke();