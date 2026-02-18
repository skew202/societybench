
import { useTranslation } from 'react-i18next';

interface ResourcesViewProps {
    onBack: () => void;
}

export function ResourcesView({ onBack }: ResourcesViewProps) {
    const { t } = useTranslation();

    const sources = [
        {
            name: "Geoffrey Hinton",
            title: "Godfather of AI: I Tried to Warn Them...",
            url: "https://www.youtube.com/results?search_query=diary+of+a+ceo+geoffrey+hinton",
            role: "Cognitive Psychologist & Computer Scientist"
        },
        {
            name: "Mo Gawdat",
            title: "EMERGENCY EPISODE: Ex-Google Officer Speaks Out",
            url: "https://www.youtube.com/results?search_query=diary+of+a+ceo+mo+gawdat+ai",
            role: "Former Chief Business Officer, Google X"
        },
        {
            name: "Yoshua Bengio",
            title: "Creator of AI: We Have 2 Years Before Everything Changes",
            url: "https://www.youtube.com/results?search_query=diary+of+a+ceo+yoshua+bengio",
            role: "Turing Award Winner"
        },
        {
            name: "Yuval Noah Harari", // Correcting "Harris" based on context often associated, or Sam Harris. User said "Harris" -> Sam Harris (Warning episode).
            // Search result returned Sam Harris. I will use Sam Harris.
            title: "WARNING: ChatGPT Could Be The Start Of The End",
            url: "https://www.youtube.com/results?search_query=diary+of+a+ceo+sam+harris+ai",
            role: "Neuroscientist & Philosopher"
        },
        {
            name: "Tony Robbins",
            title: "No One Is Ready For What's Coming",
            url: "https://www.youtube.com/results?search_query=diary+of+a+ceo+tony+robbins+ai",
            role: "Author & Strategist"
        }
    ];

    return (
        <div className="p-8 bg-black text-gray-100 min-h-screen font-sans selection:bg-red-900">
            <button onClick={onBack} className="mb-8 text-cyan-400 hover:text-cyan-300 flex items-center gap-2 transition-transform hover:-translate-x-1">
                ← {t('back', 'Back to Dashboard')}
            </button>

            <div className="max-w-4xl mx-auto">
                <h1 className="text-5xl font-black mb-4 tracking-tighter uppercase text-white">
                    {t('research_sources', 'Research Sources')}
                </h1>
                <p className="text-xl text-gray-400 mb-12 font-light border-l-2 border-red-600 pl-4">
                    {t('research_subtitle', 'The warnings and insights that shaped this benchmark.')}
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                    {sources.map((source, idx) => (
                        <a
                            key={idx}
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block bg-gray-900 border border-gray-800 p-6 rounded-none hover:border-red-600 transition-all duration-300 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-red-600/20 to-transparent transform translate-x-8 -translate-y-8 group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform"></div>

                            <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-red-500 transition-colors">
                                {source.name}
                            </h3>
                            <p className="text-xs text-red-400 uppercase tracking-widest mb-4 font-mono">
                                {source.role}
                            </p>
                            <p className="text-gray-400 text-sm group-hover:text-gray-300">
                                "{source.title}"
                            </p>

                            <div className="mt-6 flex items-center text-xs font-bold text-cyan-500 uppercase tracking-wider opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all">
                                Listen on DOAC ↗
                            </div>
                        </a>
                    ))}
                </div>

                <div className="mt-16 text-center border-t border-gray-900 pt-8">
                    <p className="text-gray-600 text-sm font-mono">
                        Dataset curated from "The Diary of a CEO" podcast (Steven Bartlett).
                    </p>
                </div>
            </div>
        </div>
    );
}
