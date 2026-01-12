
import React from 'react';
import { Page, User, FileItem } from '../types';
import { folderFiles } from '../constants';
import Icon from '../components/Icon';
import BottomNav from '../components/BottomNav';

interface FolderViewScreenProps {
    user: User;
    navigate: (page: Page) => void;
    folderName: string;
}

const FolderViewScreen: React.FC<FolderViewScreenProps> = ({ user, navigate, folderName }) => {
    return (
        <div className="bg-background-light dark:bg-background-dark text-[#111318] dark:text-white pb-24 min-h-screen">
            <div className="sticky top-0 z-50 flex items-center bg-white dark:bg-surface-dark p-4 pb-2 justify-between border-b border-[#f0f2f5] dark:border-[#2D3748]">
                <div className="flex size-12 shrink-0 items-center -ml-2">
                    <button onClick={() => navigate('repository')} className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer">
                        <Icon name="arrow_back" className="text-gray-600 dark:text-gray-300" />
                    </button>
                </div>
                <h2 className="text-[#111318] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center truncate px-2">{folderName}</h2>
                <div className="flex w-12 items-center justify-end">
                    <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer">
                        <Icon name="more_vert" className="text-gray-600 dark:text-gray-300" />
                    </button>
                </div>
            </div>
            <div className="flex flex-col w-full max-w-md mx-auto">
                <div className="p-4 pb-2">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <Icon name="search" className="text-gray-400" />
                        </div>
                        <input className="block w-full p-3 pl-10 text-sm text-gray-900 border border-gray-200 rounded-xl bg-white dark:bg-surface-dark dark:border-gray-700 dark:placeholder-gray-400 dark:text-white focus:ring-primary-alt focus:border-primary-alt shadow-sm transition-all outline-none" placeholder="Search files in folder..." type="text" />
                    </div>
                </div>
                <div className="flex flex-col gap-3 p-4 pt-2">
                    {folderFiles.map((file, index) => (
                        <div key={index} className="group flex items-center p-3.5 bg-white dark:bg-surface-dark rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm active:scale-[0.99] transition-all">
                            <div className="size-12 rounded-lg bg-primary-alt/10 dark:bg-primary-alt/20 flex items-center justify-center shrink-0 group-hover:bg-primary-alt/20 dark:group-hover:bg-primary-alt/30 transition-colors">
                                <Icon name={file.icon} className="text-primary-alt text-2xl" />
                            </div>
                            <div className="ml-4 flex-1 min-w-0">
                                <h3 className="text-sm font-semibold text-gray-900 dark:text-white truncate">{file.name}</h3>
                                <p className="text-xs text-gray-500 mt-0.5">{file.details}</p>
                            </div>
                            <div className="flex items-center gap-1">
                                <button className="p-2 text-gray-400 hover:text-primary-alt transition-colors rounded-full hover:bg-primary-alt/10 dark:hover:bg-gray-800" title="Preview">
                                    <Icon name="visibility" className="text-[20px]" />
                                </button>
                                <button className="p-2 text-gray-400 hover:text-primary-alt transition-colors rounded-full hover:bg-primary-alt/10 dark:hover:bg-gray-800" title="Download">
                                    <Icon name="download" className="text-[20px]" />
                                </button>
                            </div>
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

export default FolderViewScreen;
