require("dotenv").config();
const http = require("http");

const mongodb = require("mongodb");

let db;
const connectionString =
  "mongodb+srv://mukhammadyornizomidinov432_db_user:UqsOXtdpXOW0ILdws@mukhammadyor.7yxrcg7.mongodb.net/Reja?retryWrites=true&w=majority";
mongodb.MongoClient.connect(
  connectionString,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
  (err, client) => {
    if (err) console.log("ERROR on connection MongoDB", err.message);
    else {
      console.log("MongoDB connection succeed");
      module.exports = client;
      const app = require("./app");
      const server = http.createServer(app);
      let PORT = 3000;

      server.listen(PORT, function () {
        console.log(
          `The server is running successfully on port: ${PORT}, http://localhost:${PORT}`,
        );
      });
    }
  },
);
