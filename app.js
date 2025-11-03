const express = require('express');
const app = express();
const path = require('path');
app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, 'public')));
const model = require('./userModel');



app.get('/', (req, res) =>{
    res.render('index');
});

app.get('/delete/:user', async (req, res) =>{
    await model.findOneAndDelete({name: req.params.user});
    res.redirect('/read')
});

app.get('/change/:user', async (req, res) =>{
    res.render('Change', {user: req.params.user})
});

app.post('/update/:user', async (req, res) =>{
    await model.findOneAndUpdate(
  { name: req.body.currentName },   
  { name: req.body.newName },  
  { new: true } ,
);
    res.redirect('/read');
});

app.post('/create/user',async (req, res) =>{
    if(req.body.username === '' || req.body.email === '' || req.body.img ===''){
        res.redirect('/');
    }else {
        const newUser = await model.create({
        name: req.body.username,
        image: req.body.img,
        email: req.body.email,
    });
    res.redirect('/');
    }
});


app.get('/read', async (req, res) =>{
    const allUsers = await model.find();
   
    res.render('read', {allUsers} );
});
app.listen(3000);