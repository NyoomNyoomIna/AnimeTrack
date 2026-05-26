
const app = express();
const port = 3000;
let animeList = [{ name: "Attack on Titan", episodes: 89 }, { name: "My Hero Academia", episodes: 138 }];

app.get('/', (req, res) => {
  res.render('index');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});