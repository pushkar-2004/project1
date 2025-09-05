import mongoose from "mongoose";
import express from "express";
import Product from "../models/product.model.js";
import {
  deleteProduct,
  getAllProducts,
  postProduct,
  putProduct,
} from "../controller/product.controller.js";

const router = express.Router();

router.post("/", postProduct);

router.get("/", getAllProducts);

router.put("/:id", putProduct);

router.delete("/:id", deleteProduct);

export default router;
