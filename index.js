// import express from "express";
// import cors from "cors";
// import morgan from "morgan";

// import mysql from "mysql2";
// const app = express();

// app.use(cors());
// app.use(express.json());
// app.set("view engine", "ejs");
// app.use(morgan("dev"));
// app.use(express.json());
// app.use(express.urlencoded({extended:true}))
// const db = mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   password: "root",
//   database: "myproject",
// });

// // Check Connection
// db.connect((err) => {
//   if (err) throw err;
//   console.log("MySQL Connected");
// });

// // Example Route
// app.get("/users", (req, res) => {
//   const q = "SELECT * FROM users";
//   db.query(q, (err, data) => {
//     if (err) return res.json(err);
//     return res.json(data);
//   });
// });

// app.get("/", (req, res) => {
//   res.render("index");
// });

// app.use((res, req, next) => {
//   console.log("Sdgfkjdbfjdb");
//   return next();
// });

// app.get("/home", (req, res) => {
//   res.send("Server se response: Home Pageeee");
// });

// app.get("/about", (req, res) => {
//   res.send("Server se response: About Page");
// });
// app.post("/get-input-data", (req, res) => {
//   console.log(req.body);
//   res.send("data received");
// });

// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });

import express from "express";
import cors from "cors";
import morgan from "morgan";
import mysql from "mysql2";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

// EJS Setup
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use(express.urlencoded({ extended: true }));

// MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root", // correct password
  database: "myproject",
});

db.connect((err) => {
  if (err) {
    console.log("MySQL Connection Failed", err);
    return;
  }
  console.log("MySQL Connected");
});

// SHOW FORM
app.get("/", (req, res) => {
  res.render("index");
});

// RECEIVE FORM DATA + INSERT INTO MySQL
app.post("/get-input-data", (req, res) => {
  const { Username, Email, Password } = req.body;

  const q =
    "INSERT INTO users (`username`, `email`, `password`) VALUES (?, ?, ?)";
  const values = [Username, Email, Password];

  db.query(q, values, (err, result) => {
    if (err) {
      console.log(err);
      return res.send("Database Error");
    }
    res.send("Form Submitted Successfully & Data Saved in MySQL!");
  });
});

// Run Server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
