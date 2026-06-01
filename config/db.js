import mongoose from "mongoose";
const URI =
  "mongodb+srv://bohdanhodov:fVcVcATBimOLYf1b@cluster0.0wlrk.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
mongoose
  .connect(URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((e) => {
    console.log(e);
  });
