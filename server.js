const Express = require("express");
const Cors = require("cors");
const Db = require("./mysql_db");


const App = Express();

// Middleware
App.use(Cors());
App.use(Express.json());

// Test route
// App.get("/", (req, res) => {
// res.send("API is running");
// });

// App.get("/students", (req, res) => {
// res.json([
//     { id: 1, name: "Juan Dela Cruz", course: "BSIT", year: 2 },
//     { id: 2, name: "Maria Clara", course: "BSCS", year: 1 }
//     ]);
// });


App.get("/students", (req, res) => {
    Db.query("SELECT * FROM students", (Err, Results) => {
        if (Err) {
        res.status(500).json(Err);
        } else {
        res.json(Results);
        }
    });
});


App.post("/students", (req, res) => {
    const { name, course, year } = req.body;
        Db.query(
        "INSERT INTO students (name, course, year) VALUES (?, ?, ?)",
        [name, course, year],
        (Err, Result) => {
            if (Err) {
            res.status(500).json(Err);
            } else {
            res.json({ id: Result.insertId });
            }
        }
    );
});


App.put("/students/:id", (req, res) => {
  const { id } = req.params;
  const { name, course, year } = req.body;

  Db.query(
    "UPDATE students SET name=?, course=?, year=? WHERE id=?",
    [name, course, year, id],
    (Err) => {
      if (Err) {
        res.status(500).json(Err);
      } else {
        res.json({
          id,
          name,
          course,
          year
        });
      }
    }
  );
});

App.delete("/students/:id", (req, res) => {
  const { id } = req.params;

  Db.query(
    "DELETE FROM students WHERE id=?",
    [id],
    (Err) => {
      if (Err) {
        res.status(500).json(Err);
      } else {
        res.json({ deleted: true });
      }
    }
  );    
});


// Start server
App.listen(3000, () => {
console.log("Server running on port 3000");
});