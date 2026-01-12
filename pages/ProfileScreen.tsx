
import React from 'react';
import { Page, User, CorporateUser, IndividualUser } from '../types';
import Icon from '../components/Icon';
import BottomNav from '../components/BottomNav';

interface ProfileScreenProps {
    user: User;
    navigate: (page: Page) => void;
    onLogout: () => void;
}

const CorporateProfile: React.FC<{ user: CorporateUser, onLogout: () => void, navigate: (page: Page) => void }> = ({ user, onLogout, navigate }) => {
    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen text-text-primary-light dark:text-text-primary-dark font-display antialiased pb-24">
            <header className="sticky top-0 z-50 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 transition-colors duration-300">
                <div className="flex items-center px-4 py-3 justify-between">
                    <button onClick={() => navigate('dashboard')} className="flex items-center justify-center p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <Icon name="arrow_back" className="text-text-primary-light dark:text-text-primary-dark" style={{ fontSize: '24px' }} />
                    </button>
                    <h1 className="text-lg font-bold tracking-tight text-center flex-1 pr-10">Meu Perfil</h1>
                </div>
            </header>

            <main className="w-full max-w-md mx-auto flex flex-col items-center pt-6 px-4 gap-6">
                <div className="w-full flex flex-col items-center gap-4">
                    <div className="relative">
                        <div className="w-28 h-28 rounded-full shadow-lg bg-surface-light dark:bg-gray-700 p-1">
                            <div className="w-full h-full rounded-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuA7TZ67P8q6mjMk1OaYqQlScpf-yz3xzFu_AL8YdMOW8LAjxx-q10W5uvq5bba8loDmouFTZDLnANI3Z2XQujJz_jwiaKkUj1oWDvNe8NW_sKhy5V21YV50Cl143Flq2Rig7IvtM2v2BPz_F1JY3Dn_MiCVkc4slBWedJurIuo0mXJ9zrKIqN4aQbhjbruSeF7C-D4iRgmjBXIpmYyU7GwqElNNRr_UnWp1qfUebkJBeqAD-jssdf-KDnqb57PTuvNJNzL2Sj_qrUA')" }}></div>
                        </div>
                        <div className="absolute bottom-1 right-1 bg-green-500 w-5 h-5 rounded-full border-2 border-surface-light dark:border-background-dark"></div>
                    </div>
                    <div className="text-center space-y-1">
                        <h2 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark">Silva & Associados LLC</h2>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary dark:bg-primary/20 dark:text-blue-300">Cliente desde {user.clientSince}</span>
                    </div>
                </div>

                <div className="w-full flex flex-col gap-3">
                    <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider ml-1">Dados da Empresa</h3>
                    <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden divide-y divide-gray-100 dark:divide-gray-800">
                        <div className="flex items-center justify-between p-4">
                            <div className="flex items-center gap-3"><div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-primary"><Icon name="badge" style={{ fontSize: '20px' }} /></div><span className="text-sm font-medium text-gray-500 dark:text-gray-400">EIN / CNPJ</span></div>
                            <div className="flex items-center gap-2"><span className="text-sm font-semibold">XX-XXXXXXX</span><button className="text-gray-400 hover:text-primary transition-colors"><Icon name="content_copy" style={{ fontSize: '16px' }} /></button></div>
                        </div>
                         <div className="flex items-center justify-between p-4">
                            <div className="flex items-center gap-3"><div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-primary"><Icon name="mail" style={{ fontSize: '20px' }} /></div><span className="text-sm font-medium text-gray-500 dark:text-gray-400">E-mail Corporativo</span></div>
                            <span className="text-sm font-semibold truncate max-w-[150px]">financeiro@silva.com</span>
                        </div>
                    </div>
                </div>

                <div className="w-full flex flex-col gap-4 pt-4">
                    <button className="w-full bg-primary hover:bg-blue-700 text-white font-semibold py-3.5 px-4 rounded-xl shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                        <Icon name="edit" style={{ fontSize: '20px' }} /> Editar Perfil
                    </button>
                    <button onClick={onLogout} className="w-full bg-transparent hover:bg-red-50 dark:hover:bg-red-900/10 text-red-600 dark:text-red-400 font-medium py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 group">
                        <Icon name="logout" className="group-hover:scale-110 transition-transform" style={{ fontSize: '20px' }} /> Sair da Conta
                    </button>
                </div>
            </main>
        </div>
    );
};

const IndividualProfile: React.FC<{ user: IndividualUser, onLogout: () => void, navigate: (page: Page) => void }> = ({ user, onLogout, navigate }) => {
    const profileItems = [
        { section: 'Dados de Acesso', items: [
            { icon: 'lock', label: 'CPF', value: user.cpf},
            { icon: 'mail', label: 'E-mail', value: user.email },
        ]},
        { section: 'Informações Pessoais', items: [
            { icon: 'calendar_month', label: 'Nascimento', value: user.dob },
            { icon: 'phone_iphone', label: 'Telefone', value: user.phone },
            { icon: 'location_on', label: 'Endereço', value: user.address },
        ]},
    ];

    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden pb-20 bg-white dark:bg-background-dark">
            <div className="sticky top-0 z-10 flex items-center bg-white/90 dark:bg-background-dark/90 backdrop-blur-md px-4 py-3 justify-between border-b border-[#e5e7eb] dark:border-gray-800">
                <button onClick={() => navigate('dashboard')} className="flex items-center justify-center p-2 text-primary"><Icon name="arrow_back_ios_new" /></button>
                <h2 className="text-[#111318] dark:text-white text-lg font-bold">Meu Perfil</h2>
                <button className="text-primary text-sm font-semibold w-10">Ajuda</button>
            </div>

            <div className="flex p-6 flex-col items-center bg-white dark:bg-background-dark">
                <div className="relative group cursor-pointer">
                     <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-28 w-28 shadow-lg ring-4 ring-primary/10" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuBY1wXvwGxZ6DKTeC7SLTnekKIWjl7wF42248zjdm438ORulsGis-GwdXqRfeKB_x7iMZUgz2RMaSBghDBRplhaqdq0U37umKUA2qXTF7LaPHQ7SuafYjGTKHu3Ev2X85PKiK02261oz-JmXrvmfGDtet0xiQWpuI5dwj7fX5b3xNaAnhy1Cp8vWeZrwTu07ypgUbaJ7DpVM-5zw1A2_judQ0FA8aUdJG3eQcRRrNirdpepGGbpJ5yp12Rfb-6pkpA7OhZkaGJqzAc")` }}></div>
                    <div className="absolute bottom-0 right-0 bg-primary rounded-full p-1.5 border-2 border-white dark:border-background-dark flex items-center justify-center shadow-sm"><Icon name="edit" className="text-white !text-[16px]" /></div>
                </div>
                <h1 className="text-[#111318] dark:text-white text-2xl font-bold mt-4">João Silva</h1>
                <div className="mt-1 px-3 py-1 rounded-full bg-primary/10 dark:bg-primary/20"><p className="text-primary text-sm font-medium">Cliente Pessoa Física</p></div>
            </div>
            
            <div className="h-2 bg-background-light dark:bg-gray-900 w-full"></div>

            {profileItems.map(section => (
                <div key={section.section} className="flex flex-col bg-white dark:bg-background-dark">
                    <h3 className="text-[#111318] dark:text-white text-lg font-bold px-6 pt-6 pb-2">{section.section}</h3>
                    {section.items.map(item => (
                         <div key={item.label} className="flex items-center gap-4 px-6 min-h-[72px] py-3 justify-between border-b border-[#f0f2f4] dark:border-gray-800 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors cursor-pointer group">
                            <div className="flex items-center gap-4">
                                <div className="text-primary flex items-center justify-center rounded-xl bg-primary/10 dark:bg-primary/20 shrink-0 w-12 h-12"><Icon name={item.icon} /></div>
                                <div className="flex flex-col justify-center">
                                    <p className="text-[#616f89] dark:text-gray-400 text-xs font-medium uppercase tracking-wider mb-0.5">{item.label}</p>
                                    <p className="text-[#111318] dark:text-white text-base font-medium">{item.value}</p>
                                </div>
                            </div>
                            <div className="shrink-0 text-gray-400 group-hover:text-primary transition-colors"><Icon name="chevron_right" /></div>
                        </div>
                    ))}
                    {section.section === "Informações Pessoais" ? null : <div className="h-2 bg-background-light dark:bg-gray-900 w-full"></div>}
                </div>
            ))}

            <div className="mt-8 px-6 pb-8 flex flex-col gap-4">
                <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3.5 text-white font-semibold text-base shadow-md hover:bg-blue-700 transition-colors active:scale-[0.98]"><Icon name="edit" className="!text-[20px]" /> Editar Perfil</button>
                <button onClick={onLogout} className="flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-[#EF4444] font-medium text-base hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors">Sair da Conta</button>
            </div>
            
            <BottomNav activePage="profile" navigate={navigate} userType="individual"/>
        </div>
    );
};

const ProfileScreen: React.FC<ProfileScreenProps> = ({ user, navigate, onLogout }) => {
    if (user.type === 'corporate') {
        return <CorporateProfile user={user as CorporateUser} onLogout={onLogout} navigate={navigate} />;
    }
    return <IndividualProfile user={user as IndividualUser} onLogout={onLogout} navigate={navigate} />;
};

export default ProfileScreen;
