import sharp from "sharp";
import Trainer from "../model/trainerSchema.js";

export const getTrainers = async (req, res) => {
  try {
    const trainers = await Trainer.findAll({ order: [["createdAt", "DESC"]] });
    res.status(200).json({ trainers });
  } catch (error) {
    console.error("Error fetching trainers:", error);
    res.status(500).json({ message: "Failed to fetch trainers", error });
  }
};

export const addTrainer = async (req, res) => {
  try {
    const {
      trainer_name,
      trainer_description,
      trainer_linkedin_url,
      trainer_instagram_url,
      trainer_email,
      trainer_phone_number,
      trainer_expertise,
      trainer_experience,
    } = req.body;

    if (
      !trainer_name ||
      !trainer_description ||
      !trainer_email ||
      !trainer_expertise ||
      !trainer_experience
    ) {
      return res.status(400).json({ message: "Please provide all required fields" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trainer_email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    const phoneRegex = /^\d+$/;
    if (trainer_phone_number && !phoneRegex.test(trainer_phone_number)) {
      return res.status(400).json({ message: "Invalid phone number" });
    }

    if (Number.isNaN(Number(trainer_experience)) || Number(trainer_experience) <= 0) {
      return res.status(400).json({ message: "Invalid experience value" });
    }

    const trainer = await Trainer.create({
      trainer_name,
      trainer_description,
      trainer_image: req.file ? req.file.path : null,
      trainer_linkedin_url,
      trainer_instagram_url,
      trainer_email,
      trainer_phone_number: trainer_phone_number || null,
      trainer_expertise,
      trainer_experience,
    });

    res.status(201).json({ message: "Trainer added successfully", trainer });
  } catch (error) {
    console.error("Error adding trainer:", error);
    res.status(500).json({ message: "Failed to add trainer", error });
  }
};

export const deleteTrainer = async (req, res) => {
  try {
    const deletedCount = await Trainer.destroy({ where: { _id: req.params.id } });

    if (!deletedCount) {
      return res.status(404).json({ message: "Trainer not found" });
    }

    res.status(200).json({ message: "Trainer deleted successfully" });
  } catch (error) {
    console.error("Error deleting Trainer:", error);
    res.status(500).json({ message: "Failed to delete Trainer", error });
  }
};

export const getTrainerById = async (req, res) => {
  try {
    const trainer = await Trainer.findByPk(req.params.id);

    if (!trainer) {
      return res.status(404).json({ message: "Trainer not found" });
    }

    res.status(200).json({ trainer });
  } catch (error) {
    console.error("Error fetching trainer by ID:", error);
    res.status(500).json({ message: "Error fetching trainer by ID", error });
  }
};

export const updateTrainer = async (req, res) => {
  try {
    const updatedData = { ...req.body };

    if (req.file) {
      const metadata = await sharp(req.file.path).metadata();
      if (!["jpeg", "png", "jpg", "webp"].includes(metadata.format)) {
        return res.status(400).send("Only JPG, PNG, JPEG and WEBP are allowed!");
      }

      const isValidSize =
        metadata.width >= 300 &&
        metadata.width <= 500 &&
        metadata.height >= 300 &&
        metadata.height <= 500;

      if (!isValidSize) {
        return res.status(400).send("Image dimensions must be under 300x300 pixels");
      }

      updatedData.trainer_image = req.file.path;
    }

    const trainer = await Trainer.findByPk(req.params.id);
    if (!trainer) {
      return res.status(404).json({ message: "Trainer not found" });
    }

    await trainer.update(updatedData);
    res.status(200).json({ message: "Trainer updated successfully", trainer });
  } catch (error) {
    console.error("Error updating trainer:", error);
    res.status(500).json({ message: "Failed to update trainer", error });
  }
};
