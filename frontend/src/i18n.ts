import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
    en: {
        translation: {
            "title": "SocietyBench",
            "research_sources": "Research Sources",
            "research_subtitle": "The warnings and insights that shaped this benchmark.",
            "subtitle": "Testing humanity's resilience against the Singularity.",
            "white_collar": "White Collar Suite",
            "blue_collar": "Blue Collar Suite",
            "run_sim": "Run Simulation",
            "bootstrapped": "BOOTSTRAPPED BY RESEARCH FROM: HINTON, GAWDAT, BENGIO, HARRIS",
            "stability_score": "Societal Stability Score",
            "job_survival": "Job Survival Probability (2027)",
            "critical_failure": "Critical Failure Imminent",
            "back": "Back to Dashboard",
            "for_lawmakers": "For Lawmakers",
            "for_citizens": "For Citizens",
            "lawmaker_title": "Lawmaker Briefing",
            "lawmaker_subtitle": "Executive Summary & Policy Implications",
            "critical_issues": "Critical Issues",
            "policy_recs": "Policy Recommendations",
            "download_report": "Download Full Report",
            "download_pdf": "Download PDF",
            "download_docx": "Download DOCX",
            "export_note": "Contains full Q&A, methodology, and GNH analysis.",
            "citizen_title": "Your Future: 2025-2030",
            "citizen_subtitle": "Understanding the impact on your life and career",
            "take_action": "Take Action Now",
            "action_desc": "Don't let the future just happen to you. Use these data points to pressure your representatives.",
            "email_rep": "Draft Email to Rep",
            "share_social": "Share Data on X"
        }
    },
    de: {
        translation: {
            "title": "SocietyBench",
            "subtitle": "Testet die Widerstandsfähigkeit der Menschheit gegen die Singularität.",
            "white_collar": "Angestellten-Suite",
            "blue_collar": "Arbeiter-Suite",
            "run_sim": "Simulation starten",
            "bootstrapped": "BASIEREND AUF FORSCHUNG VON: HINTON, GAWDAT, BENGIO, HARRIS",
            "stability_score": "Gesellschaftlicher Stabilitätswert",
            "job_survival": "Arbeitsplatz-Überlebenswahrscheinlichkeit (2027)",
            "critical_failure": "Kritischer Ausfall steht bevor"
        }
    },
    fr: {
        translation: {
            "title": "SocietyBench",
            "subtitle": "Tester la résilience de l'humanité face à la Singularité.",
            "white_collar": "Suite Cols Blancs",
            "blue_collar": "Suite Cols Bleus",
            "run_sim": "Lancer la simulation",
            "bootstrapped": "BASÉ SUR LES RECHERCHES DE : HINTON, GAWDAT, BENGIO, HARRIS",
            "stability_score": "Score de Stabilité Sociétale",
            "job_survival": "Probabilité de Survie de l'Emploi (2027)",
            "critical_failure": "Échec Critique Imminent"
        }
    },
    es: {
        translation: {
            "title": "SocietyBench",
            "subtitle": "Probando la resiliencia de la humanidad contra la Singularidad.",
            "white_collar": "Suite Cuello Blanco",
            "blue_collar": "Suite Cuello Azul",
            "run_sim": "Ejecutar Simulación",
            "bootstrapped": "BASADO EN INVESTIGACIONES DE: HINTON, GAWDAT, BENGIO, HARRIS",
            "stability_score": "Puntuación de Estabilidad Social",
            "job_survival": "Probabilidad de Supervivencia Laboral (2027)",
            "critical_failure": "Fallo Crítico Inminente"
        }
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources,
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
