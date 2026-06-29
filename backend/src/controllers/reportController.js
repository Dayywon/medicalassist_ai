import Report from "../models/Report.js";
import { summarizeReportMetadata } from "../services/geminiService.js";

export const uploadMedicalReport = async (req, res, next) => {
  try {
    if (!req.file) {
      res.status(400);
      throw new Error("Report file is required.");
    }

    const aiSummary = await summarizeReportMetadata({
      originalName: req.file.originalname,
      notes: req.body.notes
    });

    const report = await Report.create({
      user: req.user._id,
      originalName: req.file.originalname,
      fileName: req.file.filename,
      filePath: req.file.path,
      mimeType: req.file.mimetype,
      size: req.file.size,
      notes: req.body.notes || "",
      aiSummary
    });

    res.status(201).json({ report });
  } catch (error) {
    next(error);
  }
};

export const listReports = async (req, res, next) => {
  try {
    const reports = await Report.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ reports });
  } catch (error) {
    next(error);
  }
};
