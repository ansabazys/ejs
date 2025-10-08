const express = require("express");

const app = express();


app.set("view engine", "ejs");
app.use(express.static(__dirname+"/public"))
app.use(express.urlencoded())

app.get("/", (req, res) => {
  res.render("index", { msg: "<h1>Home Page</h1>"});
});

app.get("/users", (req, res) => {
  const users = [
    {
      name: "Ansab",
      age: 22,
      email: "ansabazys@gmail.com",
    },
    { name: "Asna", age: 32, email: "asnaazys@gmail.com" },
  ];

  res.render("users", { users });
});



app.get("/register", (req, res) => {
    res.render("register")
})

app.post("/register", (req, res) => {
    if(Object.values(req.body).length == 4) {
        res.redirect("login")
    }
})

app.get("/login", (req, res) => {
    res.render("login", {message: "please log in to continue"})
})

app.post("/login", (req, res) => {
    console.log(req.body)
})

app.listen(3000, () => console.log("Server is running"));
