import PDFDocument from "pdfkit";
import { Op } from "sequelize";
import TraineeIntern from "../model/TraineeIntern.js";

export const generateCertificate = async (req, res) => {
  const { fullName, startDate, endDate, email, phone, dateOfBirth, InternsTechnology } = req.body;

  if (!fullName || !startDate || !endDate || !email || !phone || !dateOfBirth || !InternsTechnology) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const trainee = await TraineeIntern.findOne({ where: { emailAddress: email } });
  const certNumber = await TraineeIntern.findOne({
    where: {
      CertificateNumber: {
        [Op.ne]: null,
      },
    },
    order: [["createdAt", "DESC"]],
  });

  if (
    !trainee ||
    trainee.fullName !== fullName ||
    trainee.emailAddress !== email ||
    trainee.phoneNumber !== phone ||
    trainee.InternsTechnology !== InternsTechnology
  ) {
    return res.status(404).json({ message: "Trainee not found. Certificate generation failed." });
  }

  const filename = `${trainee.fullName.replace(/\s+/g, "_")}_certificate.pdf`;
  const doc = new PDFDocument({ size: "A4", margin: 50 });

  res.setHeader("Content-Disposition", `attachment; filename=${filename}`);
  res.setHeader("Content-Type", "application/pdf");
  doc.pipe(res);

  doc.fontSize(24).text("Certificate of Internship", { align: "center" }).moveDown(2);
  doc.fontSize(18).text("This is to certify that", { align: "center" }).moveDown();
  doc.fontSize(20).text(fullName, { align: "center", underline: true }).moveDown();
  doc
    .fontSize(16)
    .text(
      `has successfully completed internship in ${InternsTechnology} from ${startDate} to ${endDate}.`,
      { align: "center" }
    )
    .moveDown(2);

  doc
    .fontSize(14)
    .text(`Email: ${email}`)
    .text(`Phone: ${phone}`)
    .text(`Date of Birth: ${dateOfBirth}`)
    .text(`Certificate No: ${certNumber?.CertificateNumber || trainee.CertificateNumber || "N/A"}`)
    .text(`Issued on: ${new Date().toLocaleDateString()}`)
    .moveDown(2);

  doc.text("Authorized Signature", { align: "right" });
  doc.end();
};
