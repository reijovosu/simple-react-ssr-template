import { Request, Response } from "express";
import { RandomNumber } from "@types";

export const dataController = {
  read(req: Request, res: Response<RandomNumber>) {
    res.status(200).send({ number: Math.round(Math.random() * 100) });
  },
};
