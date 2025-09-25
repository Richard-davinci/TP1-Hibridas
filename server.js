import express from "express";

import RecetasRoute from "./routes/recetas.routes.js"
 import RecetasApiRoute from "./api/routes/recetas.api.routes.js"
const app = express();

app.use( express.urlencoded({extended: true}) )
app.use( express.json() )
app.use(RecetasRoute)
app.use("/api/recetas",RecetasApiRoute)

app.listen(3333, () => console.log("Cocinando"));