
import React, { useState } from 'react';
import { UserType } from '../types';
import Icon from '../components/Icon';

interface LoginScreenProps {
    onLogin: (userType: UserType) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
    const [clientType, setClientType] = useState<UserType>('individual');

    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-white dark:bg-background-dark">
            <div className="relative w-full h-64 bg-[#66B2B2]">
                <div className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-40" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB-NCb65KIBSjBCQnv6bDRON1gqP668btjeJVnyp746seSj0BV2gmZb9AAovyn_AXJgNScb5UyFMRmWRfazCTCntnkVFsgkzZTN9eUbO2oriUV01iFH_Y-8sI_GAOTzszOKTEq8YzraOSfvIk2tfo_9y8aRk-UwnpvUMhT9awf1Gb93CzZoIxS-f9XABItG2h0GuuZbDJRzUi0UyceokkHG-vxNGPr600WmkW4E-UksRsgqvPSDjJxATthVuN5GnyV5pzW5C1WB_qQ")' }}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-background-dark to-transparent"></div>
                <div className="absolute inset-0 px-6 flex flex-col items-center justify-center pt-8">
                    <div className="w-24 h-24 mb-4 flex items-center justify-center bg-white rounded-2xl shadow-md p-3">
                        <img alt="Contador USA Logo" className="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpFSiqsWkWmhQ-BF3SbSTiRFm1r8ITKkeNGU8_y3q_eb_D87CK2Bc6z05fj3N0W2Q1t6CmQueJpcMxYlyIrJ-Lk3nlkEKh13HxIJZvpGgjIEDchBVbeOhIIchtkMJ1KF6h5TUooMQdbE1dLuaPEvzPXOh4KBeBWfPxIznzsU6mwPx3kvw-4EiXpUEZAQpoCIAPdfR37uV4jUQ-YQfQODC6qaTtzBk7W0BhiGCc9YfiFzWiQvPlowD-ZdQWK3A4kM9pIRPgKwm9gGk" />
                    </div>
                    <h1 className="text-[#111318] dark:text-white text-3xl font-bold leading-tight tracking-tight text-center mb-1">Contador USA</h1>
                    <p className="text-[#616f89] dark:text-gray-400 text-sm font-medium">Secure Client Portal</p>
                </div>
            </div>

            <div className="flex-1 flex flex-col px-6 py-4">
                <div className="mb-8">
                    <div className="flex h-12 w-full items-center justify-center rounded-xl bg-[#f0f2f4] dark:bg-[#1e293b] p-1">
                        <label className={`group flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 transition-all ${clientType === 'individual' ? 'bg-white dark:bg-primary-alt shadow-sm text-primary-alt dark:text-white' : 'text-[#616f89] dark:text-gray-400'}`}>
                            <Icon name="person" className="mr-2 !text-[20px]" />
                            <span className="text-sm font-semibold truncate">Individual</span>
                            <input checked={clientType === 'individual'} onChange={() => setClientType('individual')} className="invisible w-0 h-0 absolute" name="client-type" type="radio" value="Individual" />
                        </label>
                        <label className={`group flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-2 transition-all ${clientType === 'corporate' ? 'bg-white dark:bg-primary-alt shadow-sm text-primary-alt dark:text-white' : 'text-[#616f89] dark:text-gray-400'}`}>
                            <Icon name="domain" className="mr-2 !text-[20px]" />
                            <span className="text-sm font-semibold truncate">Corporate</span>
                            <input checked={clientType === 'corporate'} onChange={() => setClientType('corporate')} className="invisible w-0 h-0 absolute" name="client-type" type="radio" value="Corporate" />
                        </label>
                    </div>
                </div>
                
                <form className="flex flex-col gap-6" onSubmit={(e) => { e.preventDefault(); onLogin(clientType); }}>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-[#111318] dark:text-gray-200 text-sm font-semibold leading-normal">Access ID</label>
                        <div className="relative flex items-center">
                            <Icon name="mail" className="absolute left-4 text-[#616f89] dark:text-gray-500" />
                            <input className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#111318] dark:text-white dark:bg-[#1e293b] border border-[#dbdfe6] dark:border-gray-700 bg-white focus:outline-0 focus:ring-2 focus:ring-primary-alt/20 focus:border-primary-alt h-12 placeholder:text-[#9aa2b1] pl-12 pr-4 text-base font-normal leading-normal transition-all" placeholder={clientType === 'individual' ? "SSN or Email" : "Email, ITIN or EIN"} type="text" />
                        </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between items-center">
                            <label className="text-[#111318] dark:text-gray-200 text-sm font-semibold leading-normal">Password</label>
                            <a className="text-primary-alt text-xs font-semibold hover:underline" href="#">Forgot Password?</a>
                        </div>
                        <div className="relative flex w-full items-center rounded-xl">
                            <Icon name="lock" className="absolute left-4 text-[#616f89] dark:text-gray-500" />
                            <input className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#111318] dark:text-white dark:bg-[#1e293b] border border-[#dbdfe6] dark:border-gray-700 bg-white focus:outline-0 focus:ring-2 focus:ring-primary-alt/20 focus:border-primary-alt h-12 placeholder:text-[#9aa2b1] pl-12 pr-12 text-base font-normal leading-normal transition-all" placeholder="Enter your password" type="password" />
                            <div className="absolute right-0 top-0 h-full flex items-center pr-3">
                                <button className="text-[#616f89] dark:text-gray-500 hover:text-primary-alt flex items-center justify-center p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" type="button">
                                    <Icon name="visibility_off" />
                                </button>
                            </div>
                        </div>
                    </div>
                    <button type="submit" className="mt-2 w-full h-12 bg-primary-alt hover:bg-[#5AA8A8] text-white font-bold rounded-xl shadow-lg shadow-teal-500/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
                        <Icon name="login" className="!text-[20px]" />
                        Sign In
                    </button>
                    <div className="flex justify-center mt-2">
                        <button className="group flex flex-col items-center gap-2 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-[#1e293b] transition-colors" type="button">
                             <Icon name="face" className="text-primary-alt !text-4xl group-hover:scale-110 transition-transform" />
                            <span className="text-xs font-medium text-[#616f89] dark:text-gray-400">Login with FaceID</span>
                        </button>
                    </div>
                </form>
            </div>
            <div className="py-6 px-4 bg-gray-50 dark:bg-[#0b0f17] border-t border-gray-100 dark:border-gray-800">
                <div className="flex flex-col items-center gap-3">
                    <div className="flex items-center gap-2 text-[#9aa2b1] text-xs">
                        <Icon name="lock" className="!text-[14px]" />
                        <span>256-bit SSL Secure Connection</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginScreen;
