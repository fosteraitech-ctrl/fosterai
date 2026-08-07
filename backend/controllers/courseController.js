import sharp from "sharp";
import Course from "../model/courseSchema.js";

export const getCourses = async (req, res) => {
  try {
    const courses = await Course.findAll({ order: [["createdAt", "DESC"]] });
    res.status(200).json({ courses });
  } catch (error) {
    console.error("Error fetching courses:", error);
    res.status(500).json({ message: "Failed to fetch courses", error });
  }
};

export const addCourse = async (req, res) => {
  try {
    const {
      course_name,
      course_description,
      course_duration,
      course_price,
      course_start_date,
      course_status,
      course_category,
    } = req.body;

    if (!course_name || !course_description || !course_duration) {
      return res.status(400).json({ message: "Please provide all required fields" });
    }

    if (course_price && (Number.isNaN(Number(course_price)) || Number(course_price) <= 0)) {
      return res.status(400).json({ message: "Invalid course price" });
    }

    if (Number.isNaN(Date.parse(course_start_date))) {
      return res.status(400).json({ message: "Invalid course start date" });
    }

    let imageFile = null;
    if (req.files?.course_image) {
      imageFile = req.files.course_image[0];
    }

    if (imageFile && !imageFile.mimetype.startsWith("image/")) {
      return res.status(400).json({ message: "Only JPG, PNG, JPEG, WEBP allowed" });
    }

    const folder = req.courseFolder || "";
    const pdfFiles = [];
    const pdfUploads = [...(req.files?.pdfs || []), ...(req.files?.course_syllabus || [])];
    for (const file of pdfUploads) {
      pdfFiles.push(`/uploads/syllabus/${folder}/${encodeURIComponent(file.originalname)}`);
    }

    const course = await Course.create({
      course_name,
      course_description,
      course_image: imageFile ? `/uploads/courseimages/${folder}/${imageFile.originalname}` : "",
      course_duration,
      course_price,
      course_start_date,
      course_category,
      course_status: course_status === "active" || course_status === true || course_status === "true",
      course_syllabus: pdfFiles,
    });

    res.status(201).json({ message: "Course added successfully", course });
  } catch (error) {
    console.error("Error adding course:", error);
    res.status(500).json({ message: "Failed to add course", error });
  }
};

export const deleteCourse = async (req, res) => {
  try {
    const deletedCount = await Course.destroy({ where: { _id: req.params.id } });

    if (!deletedCount) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.status(200).json({ message: "Course deleted successfully" });
  } catch (error) {
    console.error("Error deleting Course:", error);
    res.status(500).json({ message: "Failed to delete Course", error });
  }
};

export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findByPk(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.status(200).json({ course });
  } catch (error) {
    console.error("Error fetching course by ID:", error);
    res.status(500).json({ message: "Error fetching course by ID", error });
  }
};

export const updateCourse = async (req, res) => {
  try {
    const updatedData = { ...req.body };
    if (updatedData.course_syllabus && !Array.isArray(updatedData.course_syllabus)) {
      updatedData.course_syllabus = [updatedData.course_syllabus];
    }

    const imageFile =
      (req.file && req.file.fieldname === "course_image" && req.file) ||
      (Array.isArray(req.files?.course_image) ? req.files.course_image[0] : null);

    if (imageFile?.mimetype?.startsWith("image/")) {
      const metadata = await sharp(imageFile.path).metadata();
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

      updatedData.course_image = imageFile.path;
    }

    const folder = req.courseFolder ? encodeURIComponent(req.courseFolder) : "";
    const newPdfUrls = [];
    const allPdfs = [...(req.files?.pdfs || []), ...(req.files?.course_syllabus || [])];
    for (const file of allPdfs) {
      newPdfUrls.push(`/uploads/pdf/${folder}/${encodeURIComponent(file.filename)}`);
    }

    const course = await Course.findByPk(req.params.id);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const retainedSyllabus = Array.isArray(updatedData.course_syllabus)
      ? updatedData.course_syllabus
      : (course.course_syllabus || []);

    if (newPdfUrls.length) {
      updatedData.course_syllabus = [...retainedSyllabus, ...newPdfUrls];
    } else if (!updatedData.course_syllabus) {
      updatedData.course_syllabus = retainedSyllabus;
    }

    await course.update(updatedData);
    res.status(200).json({ message: "Course updated successfully", course });
  } catch (error) {
    console.error("Error updating course:", error);
    res.status(500).json({ message: "Failed to update course ", error });
  }
};
