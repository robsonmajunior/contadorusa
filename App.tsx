
import React, { useState, useCallback } from 'react';
import { Page, User, UserType } from './types';
import LoginScreen from './pages/LoginScreen';
import DashboardScreen from './pages/DashboardScreen';
import ProfileScreen from './pages/ProfileScreen';
import RepositoryScreen from './pages/RepositoryScreen';
import UploadFlowScreen from './pages/UploadFlowScreen';
import SuccessScreen from './pages/SuccessScreen';
import FolderViewScreen from './pages/FolderViewScreen';
import InstructionsScreen from './pages/InstructionsScreen';
import { corporateUser, individualUser } from './constants';


const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<Page>('login');
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [selectedFolder, setSelectedFolder] = useState<string | null>(null);

    const navigate = useCallback((page: Page) => {
        setCurrentPage(page);
    }, []);

    const handleLogin = (userType: UserType) => {
        setCurrentUser(userType === 'corporate' ? corporateUser : individualUser);
        navigate('dashboard');
    };

    const handleLogout = () => {
        setCurrentUser(null);
        navigate('login');
    };

    const viewFolder = (folderName: string) => {
        setSelectedFolder(folderName);
        navigate('folderView');
    }

    const renderPage = () => {
        switch (currentPage) {
            case 'login':
                return <LoginScreen onLogin={handleLogin} />;
            case 'dashboard':
                return currentUser ? <DashboardScreen user={currentUser} navigate={navigate} /> : <LoginScreen onLogin={handleLogin} />;
            case 'profile':
                return currentUser ? <ProfileScreen user={currentUser} navigate={navigate} onLogout={handleLogout} /> : <LoginScreen onLogin={handleLogin} />;
            case 'repository':
                 return currentUser ? <RepositoryScreen user={currentUser} navigate={navigate} viewFolder={viewFolder} /> : <LoginScreen onLogin={handleLogin} />;
            case 'folderView':
                return currentUser && selectedFolder ? <FolderViewScreen user={currentUser} navigate={navigate} folderName={selectedFolder} /> : <LoginScreen onLogin={handleLogin} />;
            case 'upload':
                return currentUser ? <UploadFlowScreen navigate={navigate} /> : <LoginScreen onLogin={handleLogin} />;
            case 'success':
                return <SuccessScreen navigate={navigate} />;
            case 'instructions':
                return <InstructionsScreen navigate={navigate} />;
            default:
                return <LoginScreen onLogin={handleLogin} />;
        }
    };

    return <div className="max-w-md mx-auto bg-background-light dark:bg-background-dark min-h-screen shadow-2xl">{renderPage()}</div>;
};

export default App;
