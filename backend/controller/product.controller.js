import Product from "../models/product.model.js";

export const postProduct = async (req, res) => {
  const product = req.body;
  if (!product.name || !product.price || !product.image) {
    return res
      .status(400)
      .json({ success: false, message: "provide all information\n" });
  }
  const newProduct = new Product(product);

  try {
    await newProduct.save();
    return res
      .status(201)
      .json({ success: true, message: "product saved in db successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: `error ${err}` });
  }
};

export const getAllProducts = async (req, res) => {
  const items = await Product.find({});
  return res.send({ data: items });
};

export const putProduct = async (req, res) => {
  const { id } = req.params;
  const product = req.body;
  await Product.findByIdAndUpdate(id, product, { new: true });
  res.send("product updated successfully");
};

export const deleteProduct = async (req, res) => {
  const { id } = req.params;
  await Product.findByIdAndDelete(id);
  res.send(`product deleted successfully`);
};
