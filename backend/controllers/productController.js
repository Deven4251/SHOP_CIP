const Product = require('../models/Product');

// 1. Create a brand new product
exports.createProduct = async (req, res) => {
    try {
        const { catid, pname, price, offerprice, description } = req.body;

        if (!req.file) {
            return res.status(400).json({ msg: 'Product picture is required' });
        }

        const pic = req.file.filename;
        const rec = new Product({
            catid,
            pname,
            price,
            offerprice,
            pic,
            description,
        });

        const data = await rec.save();
        if (data) {
            res.status(201).json({ msg: 'New Product Saved' });
        } else {
            res.status(400).json({ msg: 'Something went wrong while saving' });
        }
    } catch (e) {
        console.error("Create Product Error:", e);
        res.status(500).json({ msg: 'Technical Error' });
    }
};

// 2. Main query route: Handles fetching all, category filtering, letter-sorting, and price-sorting
exports.getProducts = async (req, res) => {
    try {
        const { categoryId, sortName, sortPrice } = req.query;
        let query = {};

        // Filter by category if a specific ID is provided (ignores 'all')
        if (categoryId && categoryId !== 'all') {
            query.catid = categoryId; // Matched with your schema's lowercase field 'catid'
        }

        let dbQuery = Product.find(query);

        // Letter-wise Alphabetical Sorting (A-Z or Z-A)
        if (sortName === 'asc') {
            dbQuery = dbQuery.sort({ pname: 1 });
        } else if (sortName === 'desc') {
            dbQuery = dbQuery.sort({ pname: -1 });
        }

        // Price-wise Sorting (Low to High or High to Low)
        if (sortPrice === 'low') {
            dbQuery = dbQuery.sort({ offerprice: 1 });
        } else if (sortPrice === 'high') {
            dbQuery = dbQuery.sort({ offerprice: -1 });
        }

        const products = await dbQuery.exec();
        res.json(products);
    } catch (error) {
        console.error("Get Products Filter Error:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

// 3. Alternate category route using req.body (Kept for compatibility with legacy components)
exports.getProductsByCategory = async (req, res) => {
    try {
        const targetCategory = req.body.catid || req.params.catid;
        if (!targetCategory) {
            return res.status(400).json({ msg: 'Category ID is missing' });
        }

        const rec = await Product.find({ catid: targetCategory });
        res.json(rec);
    } catch (e) {
        console.error("Get Category Error:", e);
        res.status(500).json({ msg: 'Technical Error' });
    }
};
