const express = require('express');
const port = 3000;
const data = require('./data/books.json');
const booksRouter = require('./routes/books');
const countriesRouter = require('./routes/countries');

const app = express();


app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    
//    res.download('server.js')
//    res.status(500).json({message: "internal error. Try again later."});
//    res.send('<h1>Hello from app get /</h1>');
//    res.sendStatus(500);
//    console.log('hello from app get /');
    res.render('index');
});

app.use('/books', booksRouter);
app.use('/countries', countriesRouter);
//app.get('/books', (req, res) =>{
//    res.status(200).json(data);
//    console.log(data);
//});

//app.get('/books/:bookId', (req, res) => {
//    const requestedBookId = req.params.bookId;
//    const book = data.books.filter(bookInData => {
//        if(bookInData.id === requestedBookId){
//             return bookInData   
//        }
//    })

//    res.status(200).json(book);

    //    console.log(data.books);
//});

app.listen(port, () => {
    console.log(`Server is running on port ${port}.`);
});
