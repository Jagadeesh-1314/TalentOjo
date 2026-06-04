import dotenv from "dotenv";
import listEndpoints from "express-list-endpoints";
import app from "./app";
import { bootstrap } from "./scripts/bootstrap";

dotenv.config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  await bootstrap();
  console.log(`\nServer Running on Port ${PORT}\n`);
});