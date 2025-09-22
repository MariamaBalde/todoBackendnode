import dotenv from "dotenv";
import express, { type Request, type Response, type NextFunction, type ErrorRequestHandler } from "express";
import cors from "cors";
import tacheRouter from "./route/Router.js";
import { routeUser } from "./route/RouteUser.js";
import { authRoute } from "./route/AuthRout.js";

dotenv.config();

const app = express();

// Configuration CORS simplifiée et plus permissive pour le développement
app.use(cors({
  origin: true, // Permet toutes les origines en développement
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
}));

app.use(express.json());

// Routes API
app.use("/taches", tacheRouter);
app.use("/users", routeUser);
app.use("/auth", authRoute);

// Properly typed error handling middleware
const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
};

app.use(errorHandler);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
