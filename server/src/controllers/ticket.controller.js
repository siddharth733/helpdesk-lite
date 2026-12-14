import TicketModel from "../models/ticket.model.js";

export const createTicket = async (req, res, next) => {
  try {
    console.log(req.body, "req.body");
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
    let tickets;
    console.log(req.user, "req.user");
    if (req.user.role === "employee") {
      tickets = await TicketModel.find({
        assignedTo: req.user.id,
      });
    } else {
      tickets = await TicketModel.find();
    }
    console.log(tickets, "tickets");

    res.status(200).json({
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
    const tickets = await TicketModel.findById(req.params.id).populate('assignedTo createdBy');

    res.status(200).json({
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
    const tickets = await TicketModel.findByIdAndDelete(req.params.id);

    res.status(200).json({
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
    const { id } = req.params; // Get the ticket ID from the URL
    const { title, description, priority, status, assignedTo } = req.body;

    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (priority !== undefined) updateData.priority = priority;
    if (status !== undefined) updateData.status = status;
    if (assignedTo !== undefined) updateData.assignedTo = assignedTo;

    const ticket = await TicketModel.findByIdAndUpdate(
      id,
      { $set: updateData },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Ticket updated successfully",
      data: ticket,
    });
  } catch (err) {
    next(err);
  }
};
