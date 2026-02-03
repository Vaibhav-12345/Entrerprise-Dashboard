// env 
require("dotenv").config();

const app = require("./app");
// const connectDB = require("./config/db");

// database connect
// connectDB();

const PORT = process.env.PORT || 5000;


// server start  
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
