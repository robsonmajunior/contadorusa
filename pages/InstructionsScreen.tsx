
import React from 'react';
import { Page } from '../types';
import Icon from '../components/Icon';

interface InstructionsScreenProps {
    navigate: (page: Page) => void;
}

const InstructionsScreen: React.FC<InstructionsScreenProps> = ({ navigate }) => {
    const checklistItems = [
        'Social Security/ITIN e datas de nascimento de todos',
        'Hipoteca/Imposto predial (Formulário 1098)',
        'HUD/ALTA para compras de imóveis',
        'Formulários K1 para sócios de empresas',
        'Renda estrangeira / Declarações de imposto',
        'Saldos de contas bancárias estrangeiras acima de $10k',
        'Planilha de despesas para proprietários de empresas',
        'Declaração de Imposto do ano anterior e ID para novos clientes',
    ];

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111318] dark:text-white min-h-screen">
            <div className="sticky top-0 z-50 flex items-center bg-white dark:bg-[#1A202C] p-4 justify-between border-b border-[#f0f2f5] dark:border-[#2D3748]">
                <button onClick={() => navigate('dashboard')} className="flex items-center justify-center w-10 h-10 -ml-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                    <Icon name="arrow_back" />
                </button>
                <h2 className="text-[#111318] dark:text-white text-base font-bold leading-tight flex-1 text-center pr-8">Tax Return</h2>
            </div>
            <div className="flex flex-col w-full max-w-md mx-auto p-5 pb-36">
                <div className="flex flex-col gap-4 mb-6">
                    <h1 className="text-[#111318] dark:text-white text-[28px] font-bold leading-tight tracking-[-0.015em]">
                        2025 Income Tax Return
                    </h1>
                    <p className="text-[#616f89] dark:text-gray-400 text-base leading-relaxed">
                        Para que possamos analisar melhor a sua declaração e prestar o suporte adequado, solicitamos que nos envie as informações e os formulários pertinentes.
                    </p>
                </div>
                <div className="bg-white dark:bg-[#1A202C] rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-800">
                    <div className="flex items-center gap-2 mb-4">
                        <Icon name="format_list_bulleted" className="text-primary-alt" filled />
                        <h3 className="text-[#111318] dark:text-white font-semibold text-sm leading-tight">
                            Abaixo alguns tópicos a serem lembrados para a declaração de 2025:
                        </h3>
                    </div>
                    <ul className="flex flex-col gap-4">
                        {checklistItems.map((item, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <div className="min-w-[20px] pt-0.5">
                                    <Icon name="check" className="text-primary-alt text-[20px]" />
                                </div>
                                <span className="text-[#3a4252] dark:text-gray-300 text-sm leading-snug">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white dark:bg-[#1A202C] border-t border-gray-200 dark:border-gray-800 p-4 pb-8 z-50">
                <button onClick={() => navigate('upload')} className="w-full bg-primary-alt hover:bg-[#5AA8A8] text-white font-bold h-12 rounded-xl shadow-lg shadow-[#66B2B2]/30 transition-transform active:scale-[0.98] flex items-center justify-center gap-2">
                    <span>Ciente</span>
                </button>
            </div>
        </div>
    );
};

export default InstructionsScreen;
