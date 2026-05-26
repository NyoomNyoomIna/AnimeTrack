const express = require('express');
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');

// Updated dynamic database array structured to store image covers via absolute URL paths
let animeList = [
  { 
    name: "Attack on Titan", 
    episodes: 89, 
    status: "Completed",
    imageUrl: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500",
    remarks: "Incredible plot twists and dark fantasy world-building." 
  },
  { 
    name: "My Hero Academia", 
    episodes: 138, 
    status: "Reading",
    imageUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500",
    remarks: "Very inspiring shonen progression arcs and great animation." 
  }
];

app.get('/', (req, res) => {
  res.render('index');
});

// Reading Log Dashboard Route - Compiles master grid listing view matrix
app.get('/anime-list', (req, res) => {
  res.render('list', { animeList });
});

app.get('/anime', (req, res) => {
  res.render('add');
});

// Single Dynamic Item Details Page View
app.get('/anime/:name', (req, res) => {
  const animeName = req.params.name;
  const anime = animeList.find(a => a.name === animeName);
  
  if (anime) {
    res.render('anime', { anime });
  } else {
    res.redirect('/anime-list');
  }
});

app.post('/anime', (req, res) => {
  const { name, episodes, status, imageUrl, remarks } = req.body;
  
  // Safe default thumbnail if user submits a completely empty text field string
  const fallbackImg = imageUrl.trim() || "https://images.unsplash.com/photo-1560942485-b2a11cc13456?w=500";
  
  const newAnime = { 
    name: name.trim(), 
    episodes: parseInt(episodes) || 0, 
    status, 
    imageUrl: fallbackImg, 
    remarks 
  };
  
  animeList.push(newAnime);
  res.redirect('/anime-list');
});

app.get('/update/:name', (req, res) => {
  const animeName = req.params.name;
  const anime = animeList.find(a => a.name === animeName);
  
  if (anime) {
    res.render('update', { anime });
  } else {
    res.redirect('/anime-list');
  }
});

app.post('/update/:name', (req, res) => {
  const oldName = req.params.name;
  const { name, episodes, status, imageUrl, remarks } = req.body;
  
  const animeIndex = animeList.findIndex(a => a.name === oldName);
  const fallbackImg = imageUrl.trim() || "https://images.unsplash.com/photo-1560942485-b2a11cc13456?w=500";

  if (animeIndex !== -1) {
    animeList[animeIndex] = { 
      name: name.trim(), 
      episodes: parseInt(episodes) || 0, 
      status, 
      imageUrl: fallbackImg, 
      remarks 
    };
  }
  
  res.redirect('/anime-list');
});

// Individual Entity Parameter Removal Channel
app.get('/delete/:name', (req, res) => {
  const animeName = req.params.name;
  animeList = animeList.filter(a => a.name !== animeName);
  res.redirect('/anime-list');
});

app.listen(port, () => {
  console.log(`Server is running beautifully at http://localhost:${port}`);
});