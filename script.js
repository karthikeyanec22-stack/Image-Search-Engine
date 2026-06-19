const accessKey = "e-lpvP9j8--HFkoL4Ap4yLw_nbehiT29a4mLpz1sYlY";

const searchBar = document.getElementById("search-bar");
const searchBox = document.getElementById("search-box");
const searchResult = document.getElementById("search-result");
const showBtn = document.getElementById("show");

let keyword = "";
let page = 1;

async function searchImages(){

    keyword = searchBox.value;

    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accessKey}`;

    const response = await fetch(url);

    const data = await response.json();

    if(page == 1){
      searchResult.innerHTML="";
    }

    const results = data.results;

results.forEach((result)=>{

    const image = document.createElement("img");

    image.src = result.urls.small;

    searchResult.appendChild(image);

});
showBtn.style.display="block";

}

searchBar.addEventListener("submit",(e)=>{

    e.preventDefault();

    page = 1;

    searchImages();

});

showBtn.addEventListener("click",()=>{
  page++;
  searchImages();
})