import { app } from "./app.js";


app.get("/", (req, res) => res.send("My world"));

app.listen(process.env.PORT, () => {
  console.log(`Server listening on port ${process.env.PORT}`);
});