import { Router } from "express";
const router: Router = Router();

import taskRoutes from "./tasks.routes";
import authRoutes from "./auth.routes";

router.use("/auth", authRoutes);
router.use("/tasks", taskRoutes);

export default router;
