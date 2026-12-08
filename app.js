const express = require("express");
const path = require("node:path");
const indexRouter = require("./routes/indexRouter");

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Set EJS as the view engine and point to the views folder
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// 2. Middleware to parse URL-encoded form data into req.body (Assignment Step 7)
app.use(express.urlencoded({ extended: true }));

// 3. Connect the router
app.use("/", indexRouter);

// 4. Start the server
app.listen(PORT, () => {
  console.log(`Mini Message Board running at http://localhost:${PORT}`);
});