import express from "express";
import stocksRoutes from "./routes/stocks.routes.js";

const app = express();
app.use(express.json());

app.use("/stocks/stock-analysis", stocksRoutes);

export default app;