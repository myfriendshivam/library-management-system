const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const methodOverride = require("method-override");
const path = require("path");


const bookRoutes = require("./routes/bookRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();
const PORT = 3000;

// MongoDB connection
mongoose.connect("mongodb+srv://shivam123kant_db_user:srqCngkdIbYDUS4N@cluster0.i1yt4pz.mongodb.net/libraryDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

// EJS setup
app.set('views', './views');
app.set("view engine", "ejs");



// Routes
const indexRouter = require("./routes/content");
app.use("/", indexRouter);

app.use("/books", bookRoutes);
app.use("/users", userRoutes);

app.get("/", (req, res) => {
  res.render("index");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
