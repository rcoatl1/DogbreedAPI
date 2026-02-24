const express = require("express"), app = express();

app.use(express.static("public"));

const breeds = {
    boxer: ['boxer.webp','boxer_2.jpg','boxer_3.jpg'],
    goldenretriever: ['golden.jpg','golden_2.jpg','golden_3.png'],
    beagle: ['beagle.webp','beagle_2.jpg','beagle_3.jpg'],
    dachshund: ['dachshund.webp','dachshund_2.jpg','dachshund_3.webp'],
    americancorgi: ['american_corgi.jpg','american_corgi2.jpg','american_corgi3.jpg'],
    pug: ['pug.jpg','pug_2.jpg','pug_3.webp'],
    pomeranian: ['pomeranian.JPG','pomeranian_2.jpg','pomeranian_3.webp'],
    toypoodle: ['toy_poodle.webp','toy_poodle2.jpg','toy_poodle3.jpg'],
    germanshepherd: ['german_shepherd.jpg','german_shepherd2.jpg','german_shepherd3.jpg'],
    chihuahua: ['chihuahua.webp','chihuahua_2.webp','chihuahua_3.webp'],
    carolinashepherd: ['carolina_shepherd.webp','carolina_shepherd2.jpg','carolina_shepherd3.webp'],
    puggle: ['puggle.jpg','puggle_2.jpg','puggle_3.webp'],
};


app.get("/breeds", (req, res) => {
    res.json(Object.keys(breeds));
});

function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

app.get("/image/:breed", (req, res) => {
    const breed = req.params.breed.toLowerCase();

    if (breeds[breed]) {
        const randomImage = getRandomItem(breeds[breed]);
        res.json({ image: `/img/${randomImage}` });
    } else {
        res.status(404).json({ error: "Breed not found" });
    }
});


app.listen(3000, () => {
  console.log('Running... http://localhost:3000/');
});