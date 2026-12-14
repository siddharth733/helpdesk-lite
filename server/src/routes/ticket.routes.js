import { Router } from "express";
import authMiddleware from '../middlewares/auth.middleware.js';
import { createTicket, deleteTicketById, getAllTickets, getTicketById, updateTicketById } from "../controllers/ticket.controller.js";

const router = Router();

router.post('/', authMiddleware, createTicket)
router.get('/', authMiddleware, getAllTickets)
router.get('/:id', authMiddleware, getTicketById)
router.put('/:id', authMiddleware, updateTicketById)
router.delete('/:id', authMiddleware, deleteTicketById)

export default router;