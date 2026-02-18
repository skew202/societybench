
import { useState } from 'preact/hooks';
import { useTranslation } from 'react-i18next';
import jsPDF from 'jspdf';
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';
import { saveAs } from 'file-saver';

interface LawmakerViewProps {
    onBack: () => void;
}

export function LawmakerView({ onBack }: LawmakerViewProps) {
    const { t } = useTranslation();
    const [isExporting, setIsExporting] = useState(false);

    // Mock data for demonstration - in real app, pass this via props or context
    const summaryData = {
        criticalIssues: [
            "Job Displacement in White Collar Sectors (50% projection)",
            "Mental Health Crisis linked to Identity Loss",
            "Lack of Social Safety Nets for AI Transition"
        ],
        policyRecommendations: [
            "Implement Robot Tax for Retraining Funds",
            "Mandate Human-in-the-Loop for High-Stakes AI Decisions",
            "Expand Mental Health Services for Displaced Workers"
        ]
    };

    const exportPDF = () => {
        setIsExporting(true);
        const doc = new jsPDF();

        doc.setFontSize(20);
        doc.text("SocietyBench: Lawmaker Briefing", 20, 20);

        doc.setFontSize(14);
        doc.text("Critical Issues:", 20, 40);
        doc.setFontSize(12);
        summaryData.criticalIssues.forEach((issue, index) => {
            doc.text(`- ${issue}`, 25, 50 + (index * 10));
        });

        doc.setFontSize(14);
        doc.text("Policy Recommendations:", 20, 90);
        doc.setFontSize(12);
        summaryData.policyRecommendations.forEach((rec, index) => {
            doc.text(`- ${rec}`, 25, 100 + (index * 10));
        });

        doc.save("SocietyBench_Lawmaker_Brief.pdf");
        setIsExporting(false);
    };

    const exportDOCX = () => {
        setIsExporting(true);
        const doc = new Document({
            sections: [{
                properties: {},
                children: [
                    new Paragraph({
                        text: "SocietyBench: Lawmaker Briefing",
                        heading: HeadingLevel.TITLE,
                    }),
                    new Paragraph({
                        text: "Critical Issues",
                        heading: HeadingLevel.HEADING_2,
                    }),
                    ...summaryData.criticalIssues.map(issue =>
                        new Paragraph({
                            children: [new TextRun({ text: `• ${issue}`, size: 24 })],
                        })
                    ),
                    new Paragraph({
                        text: "Policy Recommendations",
                        heading: HeadingLevel.HEADING_2,
                    }),
                    ...summaryData.policyRecommendations.map(rec =>
                        new Paragraph({
                            children: [new TextRun({ text: `• ${rec}`, size: 24 })],
                        })
                    ),
                ],
            }],
        });

        Packer.toBlob(doc).then(blob => {
            saveAs(blob, "SocietyBench_Lawmaker_Brief.docx");
            setIsExporting(false);
        });
    };

    return (
        <div className="p-8 bg-gray-900 text-gray-100 min-h-screen">
            <button onClick={onBack} className="mb-6 text-cyan-400 hover:text-cyan-300 flex items-center">
                ← {t('back', 'Back to Dashboard')}
            </button>

            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                    {t('lawmaker_title', 'Lawmaker Briefing')}
                </h1>
                <p className="text-xl text-gray-400 mb-8">
                    {t('lawmaker_subtitle', 'Executive Summary & Policy Implications')}
                </p>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                        <h3 className="text-xl font-semibold mb-4 text-red-400">
                            {t('critical_issues', 'Critical Issues')}
                        </h3>
                        <ul className="space-y-3">
                            {summaryData.criticalIssues.map((issue, idx) => (
                                <li key={idx} className="flex items-start">
                                    <span className="text-red-500 mr-2">⚠️</span>
                                    {issue}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                        <h3 className="text-xl font-semibold mb-4 text-green-400">
                            {t('policy_recs', 'Policy Recommendations')}
                        </h3>
                        <ul className="space-y-3">
                            {summaryData.policyRecommendations.map((rec, idx) => (
                                <li key={idx} className="flex items-start">
                                    <span className="text-green-500 mr-2">✅</span>
                                    {rec}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="bg-gray-800 p-8 rounded-lg border border-gray-700 text-center">
                    <h3 className="text-2xl font-bold mb-6">{t('download_report', 'Download Full Report')}</h3>
                    <div className="flex justify-center gap-4">
                        <button
                            onClick={exportPDF}
                            disabled={isExporting}
                            className="px-6 py-3 bg-red-600 hover:bg-red-500 rounded-lg font-bold flex items-center gap-2 transition-all"
                        >
                            📄 {t('download_pdf', 'Download PDF')}
                        </button>
                        <button
                            onClick={exportDOCX}
                            disabled={isExporting}
                            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-bold flex items-center gap-2 transition-all"
                        >
                            📝 {t('download_docx', 'Download DOCX')}
                        </button>
                    </div>
                    <p className="mt-4 text-sm text-gray-500">
                        {t('export_note', 'Contains full Q&A, methodology, and GNH analysis.')}
                    </p>
                </div>
            </div>
        </div>
    );
}
