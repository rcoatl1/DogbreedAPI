const breedInput = document.getElementById("breedInput");
const breedList = document.getElementById("dogBreeds");
const ImgBtn = document.getElementById("ImgBtn");
const message = document.getElementById("message");
const dogImgs = document.getElementById("dogImgs");

let breeds = [];
let Imginterval = null;

fetch("/breeds")
    .then(res => res.json())
    .then(data => {
        breeds = data;

        breeds.forEach(breed => {
            const option = document.createElement("option");
            option.value = breed;
            breedList.appendChild(option);
        });
    });

ImgBtn.addEventListener("click", () => {
    const breed = breedInput.value.toLowerCase().trim();

    if (Imginterval) clearInterval(Imginterval);

    if (!breeds.includes(breed)) {
        message.textContent = "No such breed.";
        dogImgs.style.display = "none";
        return;
    }

    message.textContent = "";

    function loadImgRandom() {
        fetch(`/image/${breed}`)
            .then(res => res.json())
            .then(data => {
                dogImgs.src = data.image;
                dogImgs.style.display = "block";
            });
    }

    loadImgRandom();
    Imginterval = setInterval(loadImgRandom, 5000);
});