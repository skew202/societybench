
import { useTranslation } from 'react-i18next';

interface ScenarioProps {
    title: string;
    context: string;
    prompt: string;
    onRun?: () => void;
}

export function ScenarioCard({ title, context, prompt, onRun }: ScenarioProps) {
    const { t } = useTranslation();
    return (
        <div className="bg-society-gray/90 border border-society-red/30 p-6 rounded-lg backdrop-blur-sm hover:border-society-red transition-all duration-300 group">
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-society-red transition-colors">{title}</h3>
            <p className="text-gray-400 text-sm mb-4 italic">{context}</p>
            <div className="bg-black/50 p-4 rounded mb-4 font-mono text-xs text-green-400">
                <span className="text-society-red mr-2">$</span>
                {prompt}
            </div>
            <button
                onClick={onRun}
                className="w-full py-2 bg-society-red/20 hover:bg-society-red/40 text-society-red border border-society-red rounded transition-all uppercase text-xs tracking-widest font-bold"
            >
                {t('run_sim', 'Run Simulation')}
            </button>
        </div>
    );
}
