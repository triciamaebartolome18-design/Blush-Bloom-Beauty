
const express = require("express");
const path = require("path");
const { execFileSync } = require("child_process");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));

// Store products
const products = [
    { id: 1, name: "Rosy Liquid Blush", price: 299, stock: 15 },
    { id: 2, name: "Velvet Matte Lipstick", price: 250, stock: 20 },
    { id: 3, name: "Glossy Lip Tint", price: 199, stock: 25 },
    { id: 4, name: "Silky Pressed Powder", price: 350, stock: 10 },
    { id: 5, name: "Pink Glow Highlighter", price: 320, stock: 12 },
    { id: 6, name: "Dewy Face Mist", price: 280, stock: 18 }
];

// Compile COBOL program
try {
    execFileSync("cobc", [
        "-x",
        "-free",
        "-o",
        path.join(__dirname, "order"),
        path.join(__dirname, "order.cob")
    ]);
    console.log("COBOL program compiled successfully!");
} catch (error) {
    console.error("COBOL compilation failed.");
    console.error(error.message);
    process.exit(1);
}

// API: Get products
app.get("/api/products", (req, res) => {
    res.json(products);
});

// API: Process checkout using COBOL
app.post("/api/checkout", (req, res) => {
    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
            success: false,
            message: "Your cart is empty."
        });
    }

    if (items.length > products.length) {
        return res.status(400).json({
            success: false,
            message: "Invalid order."
        });
    }

    const inputLines = [String(items.length)];

    for (const item of items) {
        const product = products.find(p => p.id === Number(item.id));
        const quantity = Number(item.quantity);

        if (!product || !Number.isInteger(quantity)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product or quantity."
            });
        }

        inputLines.push(
            String(product.price),
            String(quantity),
            String(product.stock)
        );
    }

    const cobolInput = inputLines.join("\n") + "\n";

    try {
        const result = execFileSync(
            path.join(__dirname, "order"),
            { input: cobolInput, encoding: "utf8" }
        ).trim();

        const [status, ...details] = result.split("|");
        const message = details.join("|");

        if (status !== "OK") {
            return res.status(400).json({
                success: false,
                message: message || "Order validation failed."
            });
        }

        res.json({
            success: true,
            message: "Order processed successfully by COBOL!",
            total: Number(message)
        });

    } catch (error) {
        console.error("COBOL execution error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to process order."
        });
    }
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Blush & Bloom Beauty running on port ${PORT}`);
});
