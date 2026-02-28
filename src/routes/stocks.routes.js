import { Router } from "express";

const router = Router();

router.post(`/`, (req, res) => {
    console.log(req.body);
    return res.status(200).json({ message: "Stock data received successfully" });
});

export default router;