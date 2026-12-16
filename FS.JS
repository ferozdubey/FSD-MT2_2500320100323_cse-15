//update
fs.writeFileSync("example.txt", "Hello, World!");

// read
console.log(fs.readFileSync("example.txt", "utf8"));

// // Delete
// fs.unlinkSync('example.txt');

//console.log("File Deleted Successfully");

const http = require("http");

const server = http.createServer((req, res) => {
  res.write("Hello, Welcome to Node.js!");
  res.end();
});

server.listen(3000, () => {
  console.log("Server is running on port 3000");
});