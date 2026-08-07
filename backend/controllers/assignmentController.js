import AssignSchema from "../model/assignmentSchema.js";

export const getAssignment = async (req, res) => {
  try {
    const { traineeId, courseId } = req.params;

    if (!traineeId || !courseId) {
      return res.status(400).json({ message: "Id in not available or incorrect" });
    }

    const [assignment] = await AssignSchema.findOrCreate({
      where: { traineeId, courseId },
      defaults: { traineeId, courseId },
    });

    res.status(200).json({ assignment });
  } catch (error) {
    console.error("Error find assignment:", error);
    res.status(500).json({ error: "Failed to find assignment" });
  }
};

export const updatedAssignment = async (req, res) => {
  try {
    const { assign_name, traineeId, courseId } = req.body;

    if (!assign_name) {
      return res.status(400).json({ error: "ID and assignment name are required" });
    }

    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded or invalid file type" });
    }

    if (req.file.mimetype !== "application/pdf") {
      return res.status(400).json({ error: "Only PDF files are allowed" });
    }

    const [assignment] = await AssignSchema.findOrCreate({
      where: { traineeId, courseId },
      defaults: { traineeId, courseId },
    });

    const submit_date = new Date();
    const due_date = assignment.due_date;
    const diffInDays = due_date
      ? Math.abs(new Date(due_date) - submit_date) / (1000 * 60 * 60 * 24)
      : Number.POSITIVE_INFINITY;

    await assignment.update({
      assign_name,
      assign_pdf: req.file.path,
      due_date,
      submit_date,
      status: diffInDays <= 10 ? "completed" : "overdue",
    });

    res.status(200).json({
      message: "Assignment created successfully",
      assignment,
    });
  } catch (err) {
    console.error("Upload Error:", err);
    res.status(500).json({ error: "Error uploading PDF" });
  }
};

export const downloadAndCreatepdf = async (req, res) => {
  try {
    const { traineeId, courseId, due_date } = req.body;

    if (!traineeId || !courseId) {
      return res.status(400).json({ message: "Id in not available or incorrect" });
    }

    const [assignment] = await AssignSchema.findOrCreate({
      where: { traineeId, courseId },
      defaults: { traineeId, courseId, due_date },
    });

    await assignment.update({ due_date });
    res.status(200).json({ message: "Assignment downloaded successfully", assignment });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error });
  }
};
