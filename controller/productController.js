const productModel = require("../model/productModel.js");

// create product
const createproduct = async ( req, res) => {
    try {
        const {title, description, image, price, category} = req.body;

        // check required fields
        if (!title || !description || ! image || !price || !category) {
            return res.status(400).json({
                massage: "please fill all fields",
            });
        }
                const product = await productModel.create({
            title,
            description,
            image,
            price,
            category,
        });
        res.status(201).json(product);

    } catch (error) {
        
    }
}

      // get product by id
      const getproductById =async(req, res) =>{
        try {
            const{ id }  = req.params;
            const product = await productModel.findById(id);
            if (!product) {
                return res.status(404).json({massage: "product not found"});
            }
            res.status(200).json(product);
        } catch (error) {
          res.status(500) .json({massage: error.massage}) ;
        }
      };
      // update product
const updateproduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await productModel.findByIdAndUpdate(id, req.body, { new: true });
        if (!product) {
            return res.status(404).json({ message: "product not found" });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
// delete product
const deleteproduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await productModel.findByIdAndDelete(id);
        if (!product) {
            return res.status(404).json({ message: "product not found" });
        }
        res.status(200).json({ message: "product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
      module.exports = {
    createproduct,
    getproductById,
     updateproduct,
    deleteproduct
};
