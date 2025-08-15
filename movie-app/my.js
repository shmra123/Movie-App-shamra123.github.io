const parentElement = document.querySelector(".main");
const searchInput=document.querySelector(".input");

let searchValue="";
let filteredArray=[];
const URL = "https://gist.githubusercontent.com/saniyusuf/406b843afdfb9c6a86e25753fe2761f4/raw/523c324c7fcc36efab8224f9ebb7556c09b69a14/Film.JSON";
const getMovies = async (url) => {
    try {
        const { data } = await axios.get(url);
        return data;

    }
    catch (err) {

    }
};
let movies = await getMovies(URL);
// console.log(movies);


const createElement = (element) => document.createElement(element);


//creating movie cards

const createMovieCard = (movies) => {
    for (let movie of movies) {

        //created parent container
        const cardContainer=createElement("div");
        cardContainer.classList.add("card","shadow");

       //create image container
       const imageConatiner=createElement("div");
       imageConatiner.classList.add("card-image-container");

       //creating image in the container

       const  imageItem=createElement("img");
       imageItem.classList.add("card-image");
       imageItem.setAttribute("src",movie.Images[0]);
       imageItem.setAttribute("alt",movie.Title);
       imageConatiner.appendChild(imageItem);

       cardContainer.appendChild(imageConatiner);

       //creating card details conatiner
       
       const cardDetails=createElement("div");
       cardDetails.classList.add("movie-details");

       // card title

    const titleEle = createElement("p");
    titleEle.classList.add("title");
    titleEle.innerText = movie.Title;
    cardDetails.appendChild(titleEle);

    // card genre

    const genreEle = createElement("p");
    genreEle.classList.add("genre");
    genreEle.innerText = `Genre: ${movie.Genre}`;
    cardDetails.appendChild(genreEle);

    // ratings and length container
    const movieRating = createElement("div");
    movieRating.classList.add("ratings");

    // star/rating component

    const ratings = createElement("div");
    ratings.classList.add("star-rating");

    // star icon
    const starIcon = createElement("span");
    starIcon.classList.add("material-icons-outlined");
    starIcon.innerText = "star";
    ratings.appendChild(starIcon);
    
    // ratings
    const ratingValue = createElement("span");
    ratingValue.innerText = movie.imdbRating;
    ratings.appendChild(ratingValue);

    movieRating.appendChild(ratings);

    // length
    const length = createElement("p");
    length.innerText = `${movie.Runtime} mins`;

    movieRating.appendChild(length);
    cardDetails.appendChild(movieRating);
    cardContainer.appendChild(cardDetails);

    parentElement.appendChild(cardContainer);

    }
}

function handleSearch(event) 
{
  searchValue=event.target.value.toLowerCase();
//console.log(searchValue);
  filteredArray=searchValue?.length>0 ? movies.filter(movie=>
    searchValue === movie.Title.toLowerCase()||
    searchValue=== movie.Director.toLowerCase()||
    movie.Actors.toLowerCase().split(",").includes(searchValue)||
    //  movie.Genre.toLowerCase().split(",").includes(searchValue)||
    searchValue=== movie.Year.toLowerCase()||
    movie.Language.toLowerCase().split(",").includes(searchValue)):movies;
  console.log(filteredArray);
  parentElement.innerHTML="";
  createMovieCard(filteredArray);
}

function debounce(callback,delay){
    let timerId;
     return(...args)=>{
        clearTimeout(timerId);
        timerId=setTimeout(()=>{
            callback(...args);
        },delay);
     };

}
const debouncedInput=debounce(handleSearch,500);

searchInput.addEventListener("keyup",debouncedInput);




createMovieCard(movies);



