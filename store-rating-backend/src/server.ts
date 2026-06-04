import dotenv from "dotenv";
import listEndpoints from "express-list-endpoints";
import app from "./app";

dotenv.config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`\nServer Running on Port ${PORT}\n`);

  // wait for event loop to finish route mounting
  setTimeout(() => {
    console.log("\n📌 Available Routes:\n");

    listEndpoints(app).forEach((route) => {
      console.log(`${route.methods.join(", ")} -> ${route.path}`);
    });
  }, 0);
});