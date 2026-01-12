
import React, { useState } from 'react';
import { Page } from '../types';
import Icon from '../components/Icon';

interface UploadFlowScreenProps {
    navigate: (page: Page) => void;
}

const steps = [
    'initial', 
    'banking', 
    'uploadDocs1', 
    'uploadDocs2', 
    'uploadDocs3', 
    'uploadDocs4', 
    'foreignAccounts',
    'final'
];

const UploadFlowScreen: React.FC<UploadFlowScreenProps> = ({ navigate }) => {
    const [step, setStep] = useState(0);

    const nextStep = () => {
        if (step < steps.length - 1) {
            setStep(s => s + 1);
        } else {
            navigate('success');
        }
    };
    const prevStep = () => {
        if (step > 0) {
            setStep(s => s - 1);
        } else {
            navigate('dashboard');
        }
    };
    
    const pageTitles: { [key: string]: string } = {
        initial: 'Novos Clientes',
        banking: 'Cadastro',
        uploadDocs1: 'Documentos',
        uploadDocs2: 'Documentos',
        uploadDocs3: 'Documentos',
        uploadDocs4: 'Documentos',
        foreignAccounts: 'Foreign Accounts (FBAR)',
        final: 'Novos Clientes',
    };

    const currentStepKey = steps[step];

    const renderStepContent = () => {
        switch (currentStepKey) {
            case 'initial': return <InitialDocsStep />;
            case 'banking': return <BankingFormStep />;
            case 'uploadDocs1': return <UploadDocsStep1 />;
            case 'uploadDocs2': return <UploadDocsStep2 />;
            case 'uploadDocs3': return <UploadDocsStep3 />;
            case 'uploadDocs4': return <UploadDocsStep4 />;
            case 'foreignAccounts': return <ForeignAccountsStep />;
            case 'final': return <FinalConsiderationsStep />;
            default: return null;
        }
    };
    
    const getFooterButtonText = () => {
        switch (currentStepKey) {
            case 'banking': return "Considerações Finais";
            case 'final': return "Finalizar Envio";
            default: return "Seguinte";
        }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display text-slate-900 dark:text-white">
            <header className="sticky top-0 z-50 w-full bg-white dark:bg-background-dark border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between p-4 h-16">
                    <button onClick={prevStep} className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white transition-colors">
                        <Icon name="arrow_back" />
                    </button>
                    <h2 className="text-slate-900 dark:text-white text-lg font-bold flex-1 text-center pr-10">{pageTitles[currentStepKey]}</h2>
                </div>
            </header>
            <main className="flex-1 w-full max-w-md mx-auto px-4 pb-28 pt-6 flex flex-col gap-6">
                {renderStepContent()}
            </main>
            <footer className="fixed bottom-0 left-0 right-0 max-w-md mx-auto w-full bg-white/80 dark:bg-background-dark/90 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 p-4 pb-8 z-40">
                <button onClick={nextStep} className="w-full flex cursor-pointer items-center justify-center rounded-xl h-12 px-5 bg-primary hover:bg-blue-700 text-white text-base font-bold transition-all active:scale-[0.98] shadow-lg shadow-blue-500/30">
                    {getFooterButtonText()}
                     {currentStepKey !== 'banking' && currentStepKey !== 'final' && <Icon name="arrow_forward" className="ml-2"/>}
                </button>
            </footer>
        </div>
    );
};

const InitialDocsStep = () => (
    <>
        <div>
            <h1 className="text-2xl font-bold mb-2">Documentação Inicial</h1>
            <p className="text-sm text-slate-500">Para prosseguirmos com a abertura da sua conta, precisamos validar algumas informações fiscais e pessoais.</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-soft border border-slate-100 dark:border-gray-700 flex flex-col gap-4">
            <span className="inline-flex items-center w-fit px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300"><span className="size-1.5 rounded-full bg-amber-500 mr-1.5 animate-pulse"></span>Pendente</span>
            <h3 className="text-lg font-bold">Tax Return do Ano Anterior <button className="text-slate-400 hover:text-primary"><Icon name="help" className="text-[20px] font-bold"/></button></h3>
            <p className="text-sm text-slate-600">Por favor, envie uma cópia completa da sua declaração de imposto de renda do último ano fiscal.</p>
            <button className="group w-full flex items-center justify-center gap-2 rounded-lg border-2 border-dashed border-primary/30 hover:border-primary bg-primary/5 py-4"><Icon name="upload_file" className="text-primary"/> <span className="text-primary font-semibold text-sm">Anexar Arquivo</span></button>
        </div>
    </>
);

const BankingFormStep = () => (
    <>
        <div>
            <h1 className="text-2xl font-bold mb-2">Dados Pessoais e Bancários</h1>
            <p className="text-sm text-slate-500">Gestão de documentos necessários para a validação da conta.</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-soft border border-slate-100 dark:border-gray-700 flex flex-col gap-6">
            <h3 className="text-lg font-bold">Formulário Padrão <button className="text-slate-400 hover:text-primary"><Icon name="help" className="text-[22px]"/></button></h3>
            <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center gap-3"><div className="size-10 rounded-full bg-blue-100 dark:bg-blue-800/50 flex items-center justify-center text-primary"><Icon name="description"/></div><div><span className="text-sm font-semibold">Modelo_Cadastro.pdf</span><span className="text-xs text-slate-500 block">PDF • 1.2 MB</span></div></div>
            <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary text-white py-3.5 text-sm font-semibold"><Icon name="download" className="text-[20px]"/> Baixar Formulário</button>
            <p className="text-sm text-slate-600 text-center border-t border-b py-4">Faça o download, preencha as informações solicitadas e anexe o documento abaixo.</p>
            <button className="group w-full flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-300 hover:border-primary py-8"><div className="size-12 rounded-full bg-white flex items-center justify-center shadow-sm text-slate-400 group-hover:text-primary"><Icon name="cloud_upload" className="text-[24px]"/></div><span className="text-primary font-bold text-sm">Anexar Formulário Preenchido</span><span className="text-xs text-slate-400">Toque para buscar o arquivo</span></button>
        </div>
    </>
);

const UploadDocCard = ({ title, help, description, isImportant }: { title: string; help?: boolean; description?: string; isImportant?: boolean }) => (
    <div className="bg-white dark:bg-surface-dark rounded-xl p-5 shadow-sm border border-gray-200 dark:border-gray-800">
        <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-base">{title} {help && <button className="text-primary"><Icon name="help" className="icon-bold text-[20px]"/></button>}</h3>
            <div className="flex items-center gap-1.5 px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-full"><div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div><span className="text-xs font-medium text-gray-500 dark:text-gray-400">Pendente</span></div>
        </div>
        {description && <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{description}</p>}
        <button className={`w-full h-10 border rounded-lg font-medium text-sm flex items-center justify-center gap-2 ${isImportant ? 'border-primary text-primary hover:bg-blue-50' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
            <Icon name="attach_file" className="text-[18px]"/>Anexar Arquivo
        </button>
    </div>
);


const UploadDocsStep1 = () => (
    <>
        <div><h1 className="text-[28px] font-bold">Upload de Documentos</h1><p className="text-sm text-slate-500">Por favor, anexe os formulários necessários abaixo para prosseguirmos com sua declaração.</p></div>
        <div className="flex flex-col gap-4">
           <UploadDocCard title="W-2 para salários" help description="*certifique-se de nos enviar todos os anexos ao seu W-2 deste ano para que não percamos a dedução de gorjetas ou horas extras*" isImportant/>
           <UploadDocCard title="W-2G para jogos de azar" help />
           <UploadDocCard title="1099-Int para juros" help />
        </div>
    </>
);
const UploadDocsStep2 = () => (
    <>
        <div><h1 className="text-[28px] font-bold">Upload de Documentos</h1><p className="text-sm text-slate-500">Por favor, anexe os formulários adicionais necessários abaixo para prosseguirmos com sua declaração.</p></div>
        <div className="flex flex-col gap-4">
            <UploadDocCard title="1099-NEC para renda" help isImportant/>
            <UploadDocCard title="1099-K para renda" help />
            <UploadDocCard title="1095-A para health insurance" help />
            <UploadDocCard title="1099-R para aposentadoria" help />
        </div>
    </>
);
const UploadDocsStep3 = () => (
    <>
        <div><h1 className="text-[28px] font-bold">Upload de Documentos</h1><p className="text-sm text-slate-500">Por favor, anexe os formulários necessários abaixo para prosseguirmos com sua declaração.</p></div>
        <div className="flex flex-col gap-4">
            <UploadDocCard title="1098 para mortgage" help isImportant/>
            <UploadDocCard title="1099-G para reembolsos e desemprego" help />
            <UploadDocCard title="Formulários K-1 (Empresas S ou LLC)" help />
            <UploadDocCard title="Vendas de moedas digitais (Cripto)" help />
        </div>
    </>
);
const UploadDocsStep4 = () => (
    <>
        <div><h1 className="text-[28px] font-bold">Upload de Documentos</h1><p className="text-sm text-slate-500">Por favor, anexe os formulários necessários abaixo para prosseguirmos com sua declaração.</p></div>
        <div className="flex flex-col gap-4">
            <UploadDocCard title="Custos de daycare" help description="Incluir nome, endereço, valor e EIN do estabelecimento" isImportant/>
            <UploadDocCard title="Doações de caridade" help description="Valores totais e destinatários"/>
            <UploadDocCard title="Property Tax" help />
        </div>
    </>
);

const ForeignAccountsStep = () => (
    <>
        <div>
            <h2 className="text-2xl font-bold">Contas Bancárias no Exterior (FBAR)</h2>
            <p className="mt-2 text-sm text-slate-500">Informe os detalhes das suas contas bancárias mantidas fora dos EUA.</p>
        </div>
        <div className="flex flex-col gap-4 rounded-xl border bg-white p-5 shadow-sm"><h3 className="text-base font-bold">Imposto de Renda Estrangeiro <button className="text-primary"><Icon name="help" /></button></h3><p className="text-sm text-slate-500">Upload returns filed in other countries for foreign income credits.</p><button className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary/10 py-2.5 text-sm font-medium text-primary hover:bg-primary/20"><Icon name="upload_file"/> Upload Document</button></div>
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#101622] to-[#2d3748] shadow-lg p-5">
            <div className="flex items-center gap-2 text-amber-400"><Icon name="warning" filled/> <span className="text-xs font-bold uppercase">Atenção Necessária</span></div>
            <h3 className="mt-3 text-lg font-bold text-white">Saldos Superiores a $10.000</h3>
            <p className="mt-1 text-sm font-medium text-gray-200">Se as suas contas fora dos EUA somaram mais de $10.000 em qualquer momento de 2024, informe a data e o valor máximo.</p>
        </div>
    </>
);

const FinalConsiderationsStep = () => (
    <>
        <div>
            <h1 className="text-2xl font-bold mb-2">Considerações Finais</h1>
            <p className="text-sm text-slate-500">Leia atentamente as informações a seguir para concluir a sua solicitação.</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-soft border border-slate-100 dark:border-gray-700">
            <div className="flex items-center gap-3 border-b pb-4"><div className="size-10 rounded-full bg-blue-50 flex items-center justify-center text-primary shrink-0"><Icon name="info" className="text-[24px]"/></div><h2 className="text-xl font-bold">Importante:</h2></div>
            <p className="mt-4 text-sm leading-7 text-slate-600">Assim que recebermos as informações necessárias, iremos analisar o seu caso e informá-la sobre os custos envolvidos, além de verificar a viabilidade de atendimento;</p>
            <p className="mt-4 text-sm leading-7 text-slate-600">De acordo com nossa política de pagamento, <strong className="text-primary font-semibold">não podemos iniciar nenhum projeto sem que o pagamento seja realizado previamente</strong>.</p>
            <p className="mt-6 font-medium text-slate-800">Qualquer dúvida, estamos à disposição.</p>
        </div>
        <div className="flex items-center justify-center gap-2 text-xs text-slate-400 mt-4"><Icon name="lock" className="text-[16px]"/><span>Seus dados estão seguros e criptografados.</span></div>
    </>
);

export default UploadFlowScreen;
