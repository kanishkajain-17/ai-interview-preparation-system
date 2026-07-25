const pdfjsLib = require("pdfjs-dist/legacy/build/pdf.js");
const { generateInterviewReport, generateResumePdf } = require("../services/ai.service");
const interviewReportModel = require("../models/interviewReport.model");

/**
 * @description Controller to generate interview report based on user self description, resume and job description.
 */
async function generateInterViewReportController(req, res) {
    let resumeText = "";

    if (req.file) {
        try {
            const data = new Uint8Array(req.file.buffer);
            const pdfDocument = await pdfjsLib.getDocument({ data }).promise;

            // Loop through each page to extract both text and hidden links
            for (let i = 1; i <= pdfDocument.numPages; i++) {
                const page = await pdfDocument.getPage(i);
                
                // 1. Extract visible text
                const textContent = await page.getTextContent();
                const pageText = textContent.items.map(item => item.str).join(" ");
                
                // 2. Extract hidden link annotations (URLs)
                const annotations = await page.getAnnotations();
                const pageLinks = annotations
                    .filter(anno => anno.subtype === "Link" && anno.url)
                    .map(anno => anno.url)
                    .join(" ");

                resumeText += `${pageText} \n ${pageLinks} \n`;
            }
        } catch (error) {
            console.error("Failed to parse PDF and extract links:", error);
            return res.status(500).json({ message: "Failed to extract text from the resume." });
        }
    }

    const { selfDescription, jobDescription } = req.body;

    console.log("SELF DESCRIPTION:", selfDescription);
    console.log("JOB DESCRIPTION:", jobDescription);
    
    // You should now see your GitHub and LinkedIn URLs printed here!
    console.log("EXTRACTED RESUME TEXT & LINKS:\n", resumeText);

    const interViewReportByAi = await generateInterviewReport({
        resume: resumeText,
        selfDescription,
        jobDescription
    });

    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeText,
        selfDescription,
        jobDescription,
        ...interViewReportByAi
    });

    res.status(201).json({
        message: "Interview report generated successfully.",
        interviewReport
    });
}

/**
 * @description Controller to get interview report by interviewId.
 */
async function getInterviewReportByIdController(req, res) {
    const { interviewId } = req.params;

    const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id });

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        });
    }

    res.status(200).json({
        message: "Interview report fetched successfully.",
        interviewReport
    });
}

/** 
 * @description Controller to get all interview reports of logged in user.
 */
async function getAllInterviewReportsController(req, res) {
    const interviewReports = await interviewReportModel.find({ user: req.user.id })
        .sort({ createdAt: -1 })
        .select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan");

    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    });
}

/**
 * @description Controller to generate resume PDF based on user self description, resume and job description.
 */
async function generateResumePdfController(req, res) {
    const { interviewReportId } = req.params;

    const interviewReport = await interviewReportModel.findById(interviewReportId);

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        });
    }

    const { resume, jobDescription, selfDescription } = interviewReport;

    const pdfBuffer = await generateResumePdf({ resume, jobDescription, selfDescription });

    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
    });

    res.send(pdfBuffer);
}

module.exports = { 
    generateInterViewReportController, 
    getInterviewReportByIdController, 
    getAllInterviewReportsController, 
    generateResumePdfController 
};