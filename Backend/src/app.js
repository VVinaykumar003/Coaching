const express = require("express");
const connectDb = require("./db/db");
const app = express();
require('dotenv').config()
connectDb();
const adminRoutes = require("./routes/admin.route")
const testimonialRoutes = require("./routes/testimonial.route")
const courseRoutes = require("./routes/course.route")
const blogRoutes = require("./routes/blog.routes")
const batchRoutes = require("./routes/batch.route")
const cors = require("cors");

app.use(
  cors({
    origin: ["http://localhost:5173", "https://eunoiaeducation.vercel.app"],
  })
);



app.use(express.json());

app.use("/api/admin",adminRoutes)
app.use("/api/testimonials",testimonialRoutes)
app.use("/api/course",courseRoutes)
app.use("/api/blog",blogRoutes)
app.use("/api/batch",batchRoutes)



module.exports = app;