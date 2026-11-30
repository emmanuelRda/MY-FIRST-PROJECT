//load express module
const express = require('express');

require('dotenv').config();  //this will load the environment variables from the .env file

//create an express app
const app = express();

const path = require('path');

app.use(express.static(path.join(__dirname, 'public'))); //middleware to serve static files from the 'public' directory
app.use(express.urlencoded({ extended: true })); //middleware to parse URL-encoded bodies



const PORT = process.env.PORT;

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'pag', 'index.html'));
});



app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages', 'about.html'));
});

app.get('/home', (req, res) =>{

    res.send("This is your Home page");
});

app.get('/register', (req, res) => {
    res.sendFile(path.join(__dirname, 'register.html'));
});

app.post('/register', (req, res) => {
 console.log(req.body);
 res.send(`registration was well done! for ${req.body.fullName}  <span>I will email you at ${req.body.email}</span>`);
 res.redirect('/register');

});

app.use((req, res) => {
    res.status(404).send('<h1>404</h1><p>Sorry, this page does not exist.</p><br> <a link href="/">Go back to Home</a>');
});


app.listen(PORT, () =>{
    console.log(`server has started successfully, and running at http://localhost:${PORT}`);
});
