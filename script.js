const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");

const app = express();
const port = 3009;

app.use(bodyParser.urlencoded({ extended: true }));


// READ HTML FORM
app.get("/", (req, res) => {

    fs.readFile("protectaccess.html", "utf8", (err, data) => {

        if (err) {
            res.send("Error loading HTML file");
            return;
        }

        res.send(data);

    });

});
app.post("/protectaccess", (req, res) => {

    const name = req.body.name;
    const password = req.body.pw;
    const idnumber = req.body.IDnumber;

    const nameRegex = /^(?!\d+$).+/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{10,}$/;
    const idRegex = /^\d{3}-?\d{3}-?\d{3}-?\d{3}$/;

    let valid =
        nameRegex.test(name) &&
        passwordRegex.test(password) &&
        idRegex.test(idnumber);
    let hiddenPassword = password.replace(/./g,"*");
    let cleanID = idnumber.replace(/[-.]/g,"");

    fs.readFile("content.txt","utf8",(err,fileData)=>{

        if(err){
            res.send("Error reading text file");
            return;
        }

        if(valid){

            res.send(`
            <h1 style="color:green;">Successful</h1>

            <p>${name}, ${hiddenPassword}, ${cleanID}</p>

            <p>${fileData}</p>
            `);

        }

        else{

            res.send(`
            <h1 style="color:red;">Access Denied Invalid Data</h1>

            <p>${name}, ${hiddenPassword}, ${cleanID}</p>

            <p>${fileData}</p>
            `);

        }

    });

});
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});