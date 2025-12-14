const path = require("node:path");
const { randomUUID } = require("crypto");
const fs = require("node:fs");
const express = require("express");
const app = express();
port = 3001;
let users = [];
const filePath = path.resolve("./users.json");

app.use(express.json());
// ===================q1 Create an API that adds a new user to your users stored in a JSON file.
app.post("/signup", (req, res, next) => {
  console.log(req.body);
  const { username, age, email, password } = req.body;
  users = JSON.parse(fs.readFileSync(filePath));
  const findUser = users.find((user) => {
    return user.email === email;
  });
  if (findUser) {
    return res.status(409).json({ message: "user exist" });
  }

  users.push({ id: randomUUID(), username, age, email, password });
  fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
  res.status(201).json({ message: "User Added" });
});
// ================================================================================================
// ===================q2 Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved from the params.
app.patch("/updateUser/:id", (req, res, next) => {
  // console.log(req.body);
  console.log(req.params);
  const { id } = req.params;
  console.log({ id });
  const { email, password, username, age } = req.body;
  console.log({ id, email, password });
  users = JSON.parse(fs.readFileSync(filePath));

  const matchedAcc = users.find((user) => {
    if (user.id == id) {
      user.password = password;
      user.email = email;
      user.username = username;
      user.age = age;
      return user;
    }
  });
  console.log({ matchedAcc });
  if (matchedAcc) {
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
    console.log({ users });

    res.status(200).json({ message: "data uptaded" });
    return;
  }
  res.status(404).json({ message: "invalid resource" });
});
// ================================================================================================
// ===================q3 Create an API that deletes a User by ID. The user id should be retrieved from either the request body or optional params.
app.delete("/deleteUser/:id", (req, res, next) => {
  console.log(req.body);
  //   const { id, email, password } = req.body;
  const { id } = req.params;
  //   console.log({ id, email, password });
  users = JSON.parse(fs.readFileSync(filePath));
  const findAccount = users.find((user) => {
    return user.id == id;
  });
  console.log({ findAccount });

  if (findAccount) {
    users.splice(findAccount, 1);
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
    res.status(200).json({ message: "user deleted" });
    return;
  }
  res.status(404).json({ message: "invalid resource" });
});
// ================================================================================================
// ===================q4 Create an API that gets a user by their name. The name will be provided as a query parameter.
app.get("/user/getByName", (req, res, next) => {
  console.log(req.query);
  const username = req.query.username;
  console.log({ username });

  users = JSON.parse(fs.readFileSync(filePath));
  const findUserName = users.find((user) => {
    return user.username == username;
  });
  if (findUserName) {
    res.status(200).json({ message: "done", findUserName });
    return;
  }
  res.status(404).json({ message: "invalid resource" });
});
// ================================================================================================
// ===================q5 Create an API that gets all users from the JSON file.

app.get("/getUsers", (req, res) => {
  fs.readFile(filePath, (err, data) => {
    if (err) return res.status(404).json({ message: "failed data" });
    const users = JSON.parse(data);
    res.status(200).json({ message: "done", users });
  });
});

// ================================================================================================
// ===================q6 Create an API that filters users by minimum age.
app.get("/user/filter", (req, res, next) => {
  console.log(req.query);

  const { age } = req.query;
  console.log({ age });

  const minAge = Number(age);
  console.log({ minAge });
  users = JSON.parse(fs.readFileSync(filePath));
  const findAge = users.filter((user) => {
    return user.age >= minAge;
  });

  if (findAge.length === 0) {
    return res.status(404).json({ message: "no users found" });
  }

  res.status(200).json({
    message: "done",
    findAge,
  });
});
// ================================================================================================
// ===================q7 Create an API that gets User by ID.
app.get("/getUser/:id", (req, res, next) => {
  const { id } = req.params;
  users = JSON.parse(fs.readFileSync(filePath));

  const findSpecificUser = users.find((user) => {
    return user.id == id;
  });
  if (findSpecificUser) {
    res.status(200).json({ message: "done", findSpecificUser });
    return;
  }
  res.status(404).json({ message: "invalid resource" });
});
// ================================================================================================
app.listen(port, "127.0.0.1", 511, () => {
  console.log("server is running on port 3000");
});
