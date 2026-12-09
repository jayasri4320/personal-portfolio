
const db = require("./database");

const result = db.prepare(
    "DELETE FROM projects WHERE title = ?"
).run("Book Rental System");

console.log("Deleted rows:", result.changes);

db.close();
