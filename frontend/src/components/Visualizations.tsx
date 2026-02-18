
import { useTranslation } from 'react-i18next';

export function Visualizations() {
    const { t } = useTranslation();

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Doomsday Clock / Stability Score */}
            <div className="bg-society-gray/80 border border-society-red/50 p-6 rounded-lg backdrop-blur text-center">
                <h3 className="text-gray-400 uppercase tracking-widest text-xs mb-4">{t('stability_score', 'Societal Stability Score')}</h3>
                <div className="relative inline-block">
                    <svg className="w-48 h-48 transform -rotate-90">
                        <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-gray-800" />
                        <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray={2 * Math.PI * 88} strokeDashoffset={2 * Math.PI * 88 * (1 - 0.35)} className="text-society-red animate-pulse" />
                    </svg>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl font-black text-white">
                        35%
                    </div>
                </div>
                <p className="mt-4 text-society-red text-sm font-bold uppercase">{t('critical_failure', 'Critical Failure Imminent')}</p>
            </div>

            {/* Job Survival Probability */}
            <div className="bg-society-gray/80 border border-gray-700 p-6 rounded-lg backdrop-blur">
                <h3 className="text-gray-400 uppercase tracking-widest text-xs mb-6">{t('job_survival', 'Job Survival Probability (2027)')}</h3>
                <div className="space-y-4">
                    {[
                        { label: "Plumber / Trade", val: 92, color: "bg-green-500" },
                        { label: "Nurse / Care", val: 85, color: "bg-green-400" },
                        { label: "CEO / Executive", val: 45, color: "bg-yellow-500" },
                        { label: "Software Dev (Jr)", val: 12, color: "bg-society-red" },
                        { label: "Paralegal", val: 5, color: "bg-society-red" }
                    ].map(item => (
                        <div key={item.label} className="group">
                            <div className="flex justify-between text-xs mb-1">
                                <span className="text-gray-300 group-hover:text-white transition-colors">{item.label}</span>
                                <span className="font-mono text-gray-500">{item.val}%</span>
                            </div>
                            <div className="w-full bg-black h-2 rounded-full overflow-hidden">
                                <div className={`h-full ${item.color} transition-all duration-1000`} style={{ width: `${item.val}%` }} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
