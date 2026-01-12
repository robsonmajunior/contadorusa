
import React from 'react';
import { Page, User, Folder } from '../types';
import { repositoryFolders } from '../constants';
import Icon from '../components/Icon';
import BottomNav from '../components/BottomNav';

interface RepositoryScreenProps {
    user: User;
    navigate: (page: Page) => void;
    viewFolder: (folderName: string) => void;
}

const RepositoryScreen: React.FC<RepositoryScreenProps> = ({ user, navigate, viewFolder }) => {
    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111318] dark:text-white pb-24 min-h-screen">
            <div className="sticky top-0 z-50 flex items-center bg-white dark:bg-surface-dark p-4 pb-2 justify-between border-b border-[#f0f2f5] dark:border-[#2D3748]">
                <div className="flex size-12 shrink-0 items-center">
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 ring-2 ring-primary-alt/20" style={{ backgroundImage: `url("${user.avatarUrl}")` }}></div>
                </div>
                <h2 className="text-[#111318] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center">Repository</h2>
                <div className="flex w-12 items-center justify-end">
                    <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 w-10 bg-transparent text-[#111318] dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                        <Icon name="notifications" />
                    </button>
                </div>
            </div>
            <div className="flex flex-col w-full max-w-md mx-auto">
                <div className="p-4 pb-2">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <Icon name="search" className="text-gray-400" />
                        </div>
                        <input className="block w-full p-3 pl-10 text-sm text-gray-900 border border-gray-200 rounded-xl bg-white dark:bg-surface-dark dark:border-gray-700 dark:placeholder-gray-400 dark:text-white focus:ring-primary-alt focus:border-primary-alt shadow-sm transition-all outline-none" placeholder="Search folders..." type="text" />
                    </div>
                </div>
                <div className="flex flex-col gap-3 p-4 pt-2">
                    {repositoryFolders.map((folder, index) => (
                        <div key={index} onClick={() => viewFolder(folder.name)} className="group flex items-center p-3.5 bg-white dark:bg-surface-dark rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm active:scale-[0.99] transition-all cursor-pointer">
                            <div className="size-12 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center shrink-0 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 transition-colors">
                                <Icon name="folder" className="text-primary text-2xl" filled />
                            </div>
                            <div className="ml-4 flex-1">
                                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{folder.name}</h3>
                                <p className="text-xs text-gray-500 mt-0.5">{folder.details}</p>
                            </div>
                            <Icon name="chevron_right" className="text-gray-400 group-hover:text-primary transition-colors" />
                        </div>
                    ))}
                    <div className="flex items-center justify-center gap-1.5 mt-4 mb-4 opacity-60">
                        <Icon name="lock" className="text-xs text-gray-500" />
                        <span className="text-xs text-gray-500 font-medium">End-to-end Encrypted</span>
                    </div>
                </div>
            </div>
            <BottomNav activePage="repository" navigate={navigate} userType={user.type} />
        </div>
    );
};

export default RepositoryScreen;
