const express = require('express');
const path = require('path');
const app = express();
const port = 3000;
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

app.use(express.urlencoded({ extended: true }));
mongoose.connect('mongodb://localhost:27017/TRIHA')
.then(() => {
    console.log('connection successful');
})
.catch((err) => {
    console.log('no connection');
});

app.listen(port, () => {
    console.log(`server is running at http://localhost:${port}`);
});
app.use(express.static("public"));


app.get("/",(req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});
const User = require("./user");

app.post("/sing-up", async (req, res) => {
  const hashpas = await bcrypt.hash(req.body.password, 10);
  const user = await User.findOne({ email: req.body.email });
  if (!user) {
     const user = new User({
    name: req.body.name,
    email: req.body.email,
    password: hashpas
  });

  await user.save();
      res.send("hello " + req.body.name + " your account has been created successfully");

  }
 else{

  res.send("حسابك مسجب مسبثا ");

 }
 

});
app.post("/log-in", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) {
    return res.send(`
      <p style="color:red">الحساب غير موجود</p>
      <a href="/index.html">الرجوع</a>
    `);
  }

  const isCorrect = await bcrypt.compare(
    req.body.password,
    user.password
  );

  if (!isCorrect) {
    return res.send(`
      <p style="color:red">كلمة المرور غير صحيحة</p>
      <a href="/index.html">الرجوع</a>
    `);
  }

  res.redirect("/home.html");
});

