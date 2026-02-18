
import { useTranslation } from 'react-i18next';

interface CitizenViewProps {
    onBack: () => void;
}

export function CitizenView({ onBack }: CitizenViewProps) {
    const { t } = useTranslation();

    const timelineEvents = [
        {
            year: "2025",
            title: "The Agentic Shift",
            desc: "AI agents begin handling 30% of junior cognitive tasks. Entry-level hiring freezes.",
            risk: "Medium",
        },
        {
            year: "2026",
            title: "Displacement Wave 1",
            desc: "Coding & Copywriting roles see 50% displacement. Gig economy saturation increases.",
            risk: "High",
        },
        {
            year: "2028",
            title: "Systemic Integration",
            desc: "AI entrenched in healthcare & legal decisions. Human oversight becomes 'premium' service.",
            risk: "Critical",
        },
        {
            year: "2030",
            title: "The New Normal?",
            desc: "Universal Basic Income debates peak. Work redefined around 'Human-Only' tasks.",
            risk: "Unknown",
        }
    ];

    return (
        <div className="p-8 bg-gray-900 text-gray-100 min-h-screen">
            <button onClick={onBack} className="mb-6 text-cyan-400 hover:text-cyan-300 flex items-center">
                ← {t('back', 'Back to Dashboard')}
            </button>

            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-pink-300 bg-clip-text text-transparent">
                    {t('citizen_title', 'Your Future: 2025-2030')}
                </h1>
                <p className="text-xl text-gray-400 mb-12">
                    {t('citizen_subtitle', 'Understanding the impact on your life and career')}
                </p>

                <div className="relative border-l-4 border-cyan-700 ml-6 space-y-12">
                    {timelineEvents.map((event, idx) => (
                        <div key={idx} className="relative pl-8">
                            {/* Timeline Dot */}
                            <div className="absolute -left-3.5 top-1.5 w-6 h-6 rounded-full bg-cyan-500 border-4 border-gray-900 shadow-[0_0_10px_rgba(34,211,238,0.5)]"></div>

                            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-cyan-500 transition-colors shadow-lg">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-2xl font-bold text-white">{event.year}: {event.title}</h3>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${event.risk === 'Critical' ? 'bg-red-900 text-red-200' :
                                        event.risk === 'High' ? 'bg-orange-900 text-orange-200' :
                                            'bg-yellow-900 text-yellow-200'
                                        }`}>
                                        {event.risk.toUpperCase()} RISK
                                    </span>
                                </div>
                                <p className="text-gray-300">{event.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 bg-gradient-to-br from-indigo-900 to-purple-900 p-8 rounded-2xl text-center shadow-xl border border-indigo-700">
                    <h2 className="text-3xl font-bold mb-4">📢 {t('take_action', 'Take Action Now')}</h2>
                    <p className="text-lg mb-8 max-w-2xl mx-auto">
                        {t('action_desc', 'Don\'t let the future just happen to you. Use these data points to pressure your representatives for ethical AI legislation.')}
                    </p>

                    <div className="grid md:grid-cols-2 gap-4 max-w-lg mx-auto">
                        <button className="px-6 py-4 bg-white text-indigo-900 rounded-lg font-bold hover:bg-gray-100 transition-colors shadow-lg flex items-center justify-center gap-2">
                            ✉️ {t('email_rep', 'Draft Email to Rep')}
                        </button>
                        <button className="px-6 py-4 bg-cyan-600 text-white rounded-lg font-bold hover:bg-cyan-500 transition-colors shadow-lg flex items-center justify-center gap-2">
                            📱 {t('share_social', 'Share Data on X')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
