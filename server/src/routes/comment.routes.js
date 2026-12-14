import { Router } from "express";
import authMiddleware from '../middlewares/auth.middleware.js';
import { createComment, deleteCommentById, getAllCommentsByTicketId, updateCommentById } from "../controllers/comment.controller.js";

const router = Router();

router.post('/', authMiddleware, createComment)
router.get('/:id', authMiddleware, getAllCommentsByTicketId)
router.put('/:id', authMiddleware, updateCommentById)
router.delete('/:id', authMiddleware, deleteCommentById)

export default router;