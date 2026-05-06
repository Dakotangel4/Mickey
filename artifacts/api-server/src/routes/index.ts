import { Router, type IRouter } from "express";
import healthRouter from "./health";
import contactRouter from "./contact";
import openaiRouter from "./openai";
import blogRouter from "./blog";

const router: IRouter = Router();

router.use(healthRouter);
router.use(contactRouter);
router.use(openaiRouter);
router.use(blogRouter);

export default router;
