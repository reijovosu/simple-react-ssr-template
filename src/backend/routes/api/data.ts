import express from "express";
import { dataController } from "@backend/controllers";

export const router = express.Router({
  strict: true,
});

router.get("/", (req, res) => {
  dataController.read(req, res);
});
