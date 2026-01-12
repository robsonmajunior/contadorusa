
import React from 'react';
import { Page, UserType } from '../types';
import Icon from './Icon';

interface BottomNavProps {
    activePage: Page;
    navigate: (page: Page) => void;
    userType: UserType;
}

interface NavItemProps {
    icon: string;
    label: string;
    isActive: boolean;
    onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, isActive, onClick }) => (
    <button onClick={onClick} className={`flex flex-col items-center gap-1 w-16 transition-colors ${isActive ? 'text-primary' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'}`}>
        <Icon name={icon} filled={isActive} />
        <span className="text-[10px] font-medium">{label}</span>
    </button>
);

const NavItemAlt: React.FC<NavItemProps> = ({ icon, label, isActive, onClick }) => (
    <a href="#" onClick={(e) => { e.preventDefault(); onClick(); }} className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${isActive ? 'text-primary' : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'}`}>
        <Icon name={icon} filled={isActive} />
        <span className="text-[10px] font-medium">{label}</span>
    </a>
);


const BottomNav: React.FC<BottomNavProps> = ({ activePage, navigate, userType }) => {
    if (userType === 'corporate') {
        const navItems = [
            { id: 'dashboard', icon: 'home', label: 'Home' },
            { id: 'requests', icon: 'assignment', label: 'Requests' },
            { id: 'repository', icon: 'folder_open', label: 'Files' },
            { id: 'profile', icon: 'person', label: 'Profile' },
        ];
        return (
            <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto h-20 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 pb-safe pt-2 px-6 flex justify-between items-center z-30">
                {navItems.map(item => (
                    <NavItem
                        key={item.id}
                        icon={item.icon}
                        label={item.label}
                        isActive={activePage === item.id}
                        onClick={() => navigate(item.id as Page)}
                    />
                ))}
            </div>
        );
    }

    const individualNavItems = [
        { id: 'dashboard', icon: 'dashboard', label: 'Dashboard' },
        { id: 'messages', icon: 'chat_bubble', label: 'Messages' },
        { id: 'repository', icon: 'folder', label: 'Docs' },
        { id: 'profile', icon: 'person', label: 'Profile' },
    ];
    
    return (
        <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white dark:bg-surface-dark border-t border-gray-200 dark:border-gray-800 flex justify-around items-center h-[88px] pb-5 z-40 px-2">
            <NavItemAlt isActive={activePage === 'dashboard'} onClick={() => navigate('dashboard')} icon="dashboard" label="Dashboard" />
            <NavItemAlt isActive={activePage === 'messages'} onClick={() => navigate('instructions')} icon="chat_bubble" label="Messages" />
            <div className="relative -top-5">
                <button onClick={() => navigate('upload')} className="bg-primary text-white rounded-full h-14 w-14 flex items-center justify-center shadow-lg shadow-blue-500/40 hover:scale-105 transition-transform">
                    <Icon name="add" className="text-2xl" />
                </button>
            </div>
            <NavItemAlt isActive={activePage === 'repository'} onClick={() => navigate('repository')} icon="folder" label="Docs" />
            <NavItemAlt isActive={activePage === 'profile'} onClick={() => navigate('profile')} icon="person" label="Profile" />
        </div>
    );
};

export default BottomNav;
