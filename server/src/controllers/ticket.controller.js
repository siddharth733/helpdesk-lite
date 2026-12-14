import TicketModel from "../models/ticket.model.js";

export const createTicket = async (req, res, next) => {
  try {
    console.log(req.body, 'req.body')
    const { title, description, priority, status, assignedTo } = req.body;

    const ticket = new TicketModel({
      title,
      description,
      priority,
      status,
      createdBy: req.user.id,
      assignedTo,
    });
    await ticket.save();

    res.status(201).json({
      success: true,
      message: "Ticket Created",
      data: ticket,
    });
  } catch (err) {
    next(err);
  }
};

export const getAllTickets = async (req, res, next) => {
  try {
    const tickets = await TicketModel.find();

    res.status(201).json({
      success: true,
      message: "Tickets retrived successfully",
      data: tickets,
    });
  } catch (err) {
    next(err);
  }
};

export const getTicketById = async (req, res, next) => {
  try {
    const tickets = await TicketModel.findById(req.user.id);

    res.status(201).json({
      success: true,
      message: "Ticket retrived successfully",
      data: tickets,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteTicketById = async (req, res, next) => {
  try {
    const tickets = await TicketModel.findByIdAndDelete(req.user.id);

    res.status(201).json({
      success: true,
      message: "Ticket deleted successfully",
      data: tickets,
    });
  } catch (err) {
    next(err);
  }
};

export const updateTicketById = async (req, res, next) => {
  try {
    const { title, description, priority, status, assignedTo } = req.body;

    const tickets = await TicketModel.findByIdAndUpdate(
      req.user.id,
      {
        title,
        description,
        priority,
        status,
        assignedTo,
      },
      {
        new: true,
      },
    );

    res.status(201).json({
      success: true,
      message: "Ticket updated successfully",
      data: tickets,
    });
  } catch (err) {
    next(err);
  }
};
