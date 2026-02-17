import express from "express";
// import { dataController } from "../../controllers/controllers";

export const router = express.Router({
  strict: true,
});

router.get("/", (req, res) => {
  res.send("Hello World!");
  // dataController.read(req, res);
});
