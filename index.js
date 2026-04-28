const express = require("express");
require("./database/db");
let MyModel = require("./models/usermodel");
const app = express();
const port = 9000;
app.use(express.json());
app.get("/api/user", async (req, res) => {
  //res.send("Fetching Data!");
  try {
    let result = await MyModel.find();
    res.send(result);
  } catch (error) {}
});
app.post("/api/user", async (req, res) => {
  // res.send("Creating new user!");
  try {
    let instance = new MyModel(req.body);
    let result = await instance.save();
    res.send("User Updated SuccessFully");
  } catch (error) {}
});
app.put("/api/user/:userid", async (req, res) => {
  // res.send("Updating Data!");
  try {
    let result = await MyModel.findByIdAndUpdate(req.params.userid, req.body);
    res.send("User Updated SuccessFully");
  } catch (error) {
    res.send(error);
  }
});
app.delete("/api/user/:userid", async (req, res) => {
  // res.send("deleting Data!");
  try {
    let result = await MyModel.findByIdAndDelete(req.params.userid);
    res.send("User deleted SuccessFully");
  } catch (error) {
    res.send(error);
  }
});
app.get("/addUser", async (req, res) => {
  //res.render("addUser.ejs");
});
app.get("/showUser", async (req, res) => {
  // res.render("showUser.ejs");
  try {
    let result = await MyModel.find();
    res.render("showUser.ejs", { data: result });
  } catch (error) {
    res.send(error);
  }
});
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
