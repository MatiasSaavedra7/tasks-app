import app from "./app";
import { connectToDatabase } from "./db";
import { PORT } from "./config";

const port = PORT || 3030;

async function main() {
  try {
    // Conectar a la Base de datos
    await connectToDatabase();
    
    // Iniciar el servidor
    app.listen(port);
    console.log(`Server running on http://localhost:${port}/api/v1`);
  } catch (error) {
    console.log(error);
  }
}

main();
