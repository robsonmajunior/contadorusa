import React from 'react';
// FIX: Split imports for types and constants into their respective files.
import { Page, User, CorporateUser, IndividualUser } from '../types';
import { quickActions, companyFolders, recentActivities } from '../constants';
import Icon from '../components/Icon';
import BottomNav from '../components/BottomNav';

interface DashboardScreenProps {
    user: User;
    navigate: (page: Page) => void;
}

const CorporateDashboard: React.FC<{ user: CorporateUser, navigate: (page: Page) => void }> = ({ user, navigate }) => {
    return (
        <div className="bg-background-light dark:bg-background-dark text-[#0d121b] dark:text-white font-display min-h-screen pb-28 relative">
            {/* TopAppBar */}
            <div className="sticky top-0 z-30 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
                <div className="flex items-center p-4 justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-center bg-no-repeat bg-cover rounded-full size-10 border border-gray-200 dark:border-gray-700 shadow-sm" style={{ backgroundImage: `url("${user.avatarUrl}")` }}></div>
                        <div>
                            <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 leading-none mb-1">Welcome back,</h2>
                            <h2 className="text-[#0d121b] dark:text-white text-lg font-bold leading-none tracking-tight">{user.name}</h2>
                        </div>
                    </div>
                    <div className="flex items-center justify-end">
                        <button className="flex items-center justify-center rounded-full size-10 bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 text-[#0d121b] dark:text-white relative hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                            <Icon name="notifications" />
                            <span className="absolute top-2 right-2.5 size-2 bg-red-500 rounded-full border-2 border-white dark:border-gray-800"></span>
                        </button>
                    </div>
                </div>
            </div>
            
            {/* Main Content */}
            <div className="px-4 w-full flex flex-col gap-6 pt-4">
                {/* Profile/Status Header Card */}
                <div className="w-full bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-soft border border-gray-100 dark:border-gray-700 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-8 -mt-8 z-0"></div>
                    <div className="flex flex-row gap-4 items-center relative z-10">
                        <div className="bg-center bg-no-repeat bg-cover rounded-xl size-16 shrink-0 shadow-inner" style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuBoRJwepDz3knNsMKwmnyRO3vJXPRGEpG5qJZTDQzKzd5kE_q_LGYT_drO0cNXJWj-pYt3z6jTGosei2La-QybUV2tK2vu7_ShRTr-3HYecbBWWX9_MfeAqiv_IAf6XlfliE0-D_x1fs8pTVR2u4akwD7BzvMYRkELskJOYA1TSyAwYEAm8JldNAKbMBc8o8vn5OMiB1km7igQaTWdZEGwJb4bPNtWKv86SlStk8uaZRVzg2vDWVcD0wBYU_8c56F8zOpTuClYrvfU")`}}></div>
                        <div className="flex flex-col flex-1">
                            <div className="flex items-center gap-2 mb-1">
                                <p className="text-[#0d121b] dark:text-white text-lg font-bold leading-tight">{user.companyName}</p>
                                <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border border-green-200 dark:border-green-800">{user.status}</span>
                            </div>
                            <p className="text-gray-500 dark:text-gray-400 text-xs font-medium mb-0.5">CNPJ: {user.cnpj}</p>
                            <p className="text-primary text-xs font-semibold flex items-center gap-1 mt-1"><Icon name="verified" className="text-[14px]" /> Verified Client</p>
                        </div>
                    </div>
                    <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100 dark:border-gray-700 relative z-10">
                        <div className="flex flex-col">
                            <span className="text-gray-400 text-xs">Pending Docs</span>
                            <span className="text-[#0d121b] dark:text-white font-bold text-lg">{user.pendingDocs}</span>
                        </div>
                        <div className="flex flex-col text-right">
                            <span className="text-gray-400 text-xs">Next Tax Due</span>
                            <span className="text-[#0d121b] dark:text-white font-bold text-lg">{user.nextTaxDue}</span>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-col gap-3">
                    <h2 className="text-[#0d121b] dark:text-white text-xl font-bold leading-tight px-1">Quick Actions</h2>
                    <div className="grid grid-cols-3 gap-3">
                        {quickActions.map(action => (
                             <button key={action.title} onClick={() => navigate('upload')} className="flex flex-col gap-3 rounded-xl p-3 aspect-[4/5] bg-white dark:bg-gray-800 shadow-soft border border-gray-100 dark:border-gray-700 items-start justify-between hover:border-primary/50 transition-colors group text-left">
                                <div className={`size-10 rounded-full flex items-center justify-center bg-blue-50 dark:bg-blue-900/20 text-${action.color} group-hover:bg-${action.hoverColor} group-hover:text-white transition-colors`}>
                                    <Icon name={action.icon}/>
                                </div>
                                <div>
                                    <p className="text-[#0d121b] dark:text-white text-sm font-bold leading-tight mb-1">{action.title}</p>
                                    <p className="text-gray-400 text-[10px] leading-tight">{action.subtitle}</p>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Company Repository */}
                <div className="flex flex-col gap-3">
                    <div className="flex justify-between items-center px-1">
                        <h2 className="text-[#0d121b] dark:text-white text-xl font-bold leading-tight">Company Repository</h2>
                        <button onClick={() => navigate('repository')} className="text-primary text-sm font-semibold">View All</button>
                    </div>
                    <div className="flex flex-col gap-2">
                       {companyFolders.map(folder => (
                             <div key={folder.name} onClick={() => navigate('repository')} className="flex items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm active:scale-[0.99] transition-transform cursor-pointer">
                                <div className={`bg-${folder.iconColor}-100 dark:bg-${folder.iconColor}-900/20 p-2.5 rounded-lg text-${folder.iconColor}-600 dark:text-${folder.iconColor}-400 flex items-center justify-center`}>
                                    <Icon name="folder" filled/>
                                </div>
                                <div className="flex flex-col flex-1">
                                    <p className="text-[#0d121b] dark:text-white text-base font-semibold">{folder.name}</p>
                                    <p className="text-gray-500 text-xs">{folder.details}</p>
                                </div>
                                <Icon name="chevron_right" className="text-gray-300"/>
                            </div>
                       ))}
                    </div>
                </div>

                {/* Recent Activity */}
                 <div className="flex flex-col gap-3 pb-20">
                    <h2 className="text-[#0d121b] dark:text-white text-xl font-bold leading-tight px-1">Recent Activity</h2>
                    <div className="flex gap-4 overflow-x-auto pb-2 snap-x -mx-4 px-4">
                        {recentActivities.map(activity => (
                             <div key={activity.name} className="min-w-[200px] bg-white dark:bg-gray-800 p-3 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm snap-start flex flex-col gap-2">
                                <div className="flex justify-between items-start">
                                    <div className={`bg-${activity.iconColor}-50 dark:bg-${activity.iconColor}-900/20 p-1.5 rounded text-${activity.iconColor}-500 dark:text-${activity.iconColor}-400`}>
                                        <Icon name={activity.icon} className="text-[20px]"/>
                                    </div>
                                    <span className="text-[10px] text-gray-400">{activity.time}</span>
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-[#0d121b] dark:text-white truncate">{activity.name}</p>
                                    <p className={`text-xs font-medium mt-1 ${activity.status === 'Upload Successful' ? 'text-green-600' : 'text-gray-500'}`}>{activity.status}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Sticky Upload Button */}
            <div className="fixed bottom-20 left-0 right-0 max-w-md mx-auto w-full px-4 z-20 pointer-events-none">
                <button onClick={() => navigate('upload')} className="pointer-events-auto w-full bg-primary hover:bg-blue-700 text-white h-14 rounded-xl shadow-xl shadow-blue-500/30 flex items-center justify-center gap-2 font-bold text-lg transition-transform active:scale-[0.98]">
                    <Icon name="cloud_upload"/> Upload Document
                </button>
            </div>
            <BottomNav activePage="dashboard" navigate={navigate} userType="corporate"/>
        </div>
    );
};

const IndividualDashboard: React.FC<{ user: IndividualUser, navigate: (page: Page) => void }> = ({ user, navigate }) => {
    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111318] dark:text-white pb-24 min-h-screen">
            {/* TopAppBar */}
            <div className="sticky top-0 z-50 flex items-center bg-white dark:bg-surface-dark p-4 pb-2 justify-between border-b border-[#f0f2f5] dark:border-[#2D3748]">
                <div className="flex size-12 shrink-0 items-center">
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 ring-2 ring-primary/20" style={{ backgroundImage: `url("${user.avatarUrl}")` }}></div>
                </div>
                <h2 className="text-[#111318] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Dashboard</h2>
                <div className="flex w-12 items-center justify-end">
                    <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 w-10 bg-transparent text-[#111318] dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                        <Icon name="notifications" />
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex flex-col w-full">
                <div className="flex p-4 pb-0 flex-col gap-1">
                    <p className="text-[#616f89] dark:text-gray-400 text-sm font-medium leading-normal">Welcome back,</p>
                    <h1 className="text-[#111318] dark:text-white text-[28px] font-bold leading-tight tracking-[-0.015em]">{user.name}</h1>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded-full dark:bg-primary/20 dark:text-blue-300">ID: {user.id}</span>
                        <span className="text-[#616f89] dark:text-gray-500 text-xs">Individual Client</span>
                    </div>
                </div>
                <div className="p-4 w-full">
                    <div className="flex flex-col items-stretch justify-start rounded-xl shadow-sm bg-white dark:bg-surface-dark overflow-hidden border border-gray-100 dark:border-gray-800">
                        <div className="w-full bg-center bg-no-repeat h-32 bg-cover relative" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAVo52qrPqHS3_ZeGOQGTQZI3oW1AfinbOZiQ-7n1aYzUGYADND2OxGVOSuJ7z8cHq1v3BJ6C8y9WNyOa_lPqaXSqmwIsvg-C7HhQApbYHFqlmtTZu0xc7H8F_HU8PVSWAhLsb4eHrABqC-zYI1Za5DCmbOMK5nA6KS6Sv6L7qEtYZ3VZPipnXx4oC2dfaUK_PUFnXKYzu2SnFUNEK1D9bR1mBy-zR1W-wLutUt8R36D3zf-0VifVt5I08KS77LeRz9_mLglK-Nch4")' }}>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                            <div className="absolute bottom-3 left-4 text-white font-bold text-lg flex items-center gap-2">
                                <Icon name="warning" className="text-yellow-400" /> Action Required
                            </div>
                        </div>
                        <div className="flex w-full grow flex-col items-stretch justify-center gap-3 p-4">
                            <div>
                                <p className="text-[#616f89] dark:text-gray-400 text-sm font-medium uppercase tracking-wide">Pending Task</p>
                                <p className="text-[#111318] dark:text-white text-lg font-bold leading-tight mt-1">2024 Income Tax Return</p>
                            </div>
                            <div className="flex items-center gap-2 text-red-600 dark:text-red-400 text-sm font-medium">
                                <Icon name="schedule" className="text-[18px]" />
                                <span>Due in 5 days</span>
                            </div>
                            <button onClick={() => navigate('upload')} className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary hover:bg-blue-700 transition-colors text-white text-sm font-bold leading-normal mt-2 shadow-lg shadow-blue-500/20">
                                <span className="truncate">Submit Now</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <BottomNav activePage="dashboard" navigate={navigate} userType="individual"/>
        </div>
    );
};

const DashboardScreen: React.FC<DashboardScreenProps> = ({ user, navigate }) => {
    if (user.type === 'corporate') {
        return <CorporateDashboard user={user as CorporateUser} navigate={navigate} />;
    }
    return <IndividualDashboard user={user as IndividualUser} navigate={navigate} />;
};

export default DashboardScreen;