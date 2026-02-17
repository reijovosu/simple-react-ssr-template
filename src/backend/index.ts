import { Router } from "express";
import { dataApiRouter } from "./routes";

const router = Router();

router.use("/data", dataApiRouter);

router.use((req, res) => {
  res
    .status(404)
    .json({ error: `API route not found: ${req.method} ${req.originalUrl}` });
});

export default router;
