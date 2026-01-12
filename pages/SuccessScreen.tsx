
import React from 'react';
import { Page } from '../types';
import Icon from '../components/Icon';

interface SuccessScreenProps {
    navigate: (page: Page) => void;
}

const SuccessScreen: React.FC<SuccessScreenProps> = ({ navigate }) => {
    return (
        <div className="relative flex h-screen w-full flex-col items-center justify-between px-6 py-10 sm:px-8 overflow-hidden">
            <div className="flex-1"></div>
            <div className="flex w-full max-w-md flex-col items-center text-center">
                <div className="relative mb-8 flex h-32 w-32 items-center justify-center">
                    <div className="absolute inset-0 rounded-full bg-green-100 dark:bg-green-900/20 animate-ping opacity-50"></div>
                    <div className="absolute inset-4 rounded-full bg-green-200 dark:bg-green-800/30"></div>
                    <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-green-500 shadow-xl shadow-green-500/30">
                        <Icon name="check" className="text-5xl text-white" style={{fontVariationSettings: "'wght' 700"}} />
                    </div>
                    <div className="absolute -right-2 top-2 h-3 w-3 rounded-full bg-blue-400 opacity-80"></div>
                    <div className="absolute -left-1 bottom-4 h-2 w-2 rounded-full bg-primary opacity-60"></div>
                </div>
                <div className="space-y-4">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                        Envio Concluído com Sucesso!
                    </h1>
                    <p className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
                        Seus documentos e formulários foram enviados para análise. Em breve entraremos em contato com os próximos passos.
                    </p>
                </div>
                <div className="mt-8 flex items-center justify-center gap-2 opacity-50 grayscale">
                    <div className="flex h-12 w-10 flex-col items-center justify-center rounded border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800">
                        <div className="h-1 w-6 rounded-full bg-slate-300 dark:bg-slate-600 mb-1"></div>
                        <div className="h-1 w-4 rounded-full bg-slate-200 dark:bg-slate-700"></div>
                    </div>
                    <div className="flex h-12 w-10 flex-col items-center justify-center rounded border border-slate-200 bg-white shadow-sm -ml-4 rotate-12 z-10 dark:border-slate-700 dark:bg-slate-800">
                        <Icon name="check_circle" className="text-green-500 text-lg" />
                    </div>
                </div>
            </div>
            <div className="flex-1"></div>
            <div className="w-full max-w-md pb-6">
                <button onClick={() => navigate('dashboard')} className="group relative flex w-full items-center justify-center overflow-hidden rounded-xl bg-primary py-4 text-base font-bold text-white shadow-lg shadow-blue-500/30 transition-all hover:bg-blue-700 hover:shadow-blue-500/50 active:scale-[0.98]">
                    <span className="z-10">Voltar ao Dashboard</span>
                </button>
            </div>
        </div>
    );
};

export default SuccessScreen;
