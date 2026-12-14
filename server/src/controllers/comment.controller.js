import CommentModel from "../models/comment.model.js";

export const createComment = async (req, res, next) => {
  try {
    console.log(req.body, "req.body");
    const { content } = req.body;

    const comment = new CommentModel({
      content
    });
    await comment.save();

    res.status(201).json({
      success: true,
      message: "Comment Created",
      data: comment,
    });
  } catch (err) {
    next(err);
  }
};


export const getAllCommentsByTicketId = async (req, res, next) => {
  try {
    const comment = await CommentModel.findById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Comments retrived successfully",
      data: comment,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteCommentById = async (req, res, next) => {
  try {
    const comment = await CommentModel.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Comment deleted successfully",
      data: comment,
    });
  } catch (err) {
    next(err);
  }
};

export const updateCommentById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { content } = req.body;

    const updateData = {};
    if (content !== undefined) updateData.content = content;

    const comment = await CommentModel.findByIdAndUpdate(
      id,
      { $set: updateData },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!comment) {
      return res.status(404).json({
        success: false,
        message: "Comment not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Comment updated successfully",
      data: comment,
    });
  } catch (err) {
    next(err);
  }
};
