'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import LoadingScreen from './LoadingScreen';

const SESSION_KEY = 'savi-loading-shown';

export default function AppLoadingWrapper({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [isLoading, setIsLoading] = useState(true);
    const [showContent, setShowContent] = useState(false);
    const skipIntro = pathname === '/marketplace' || pathname.startsWith('/explore-vijayapura');

    useEffect(() => {
        if (skipIntro) return;

        // Check if loading screen was already shown this session
        const timeoutId = window.setTimeout(() => {
            if (sessionStorage.getItem(SESSION_KEY)) {
                setIsLoading(false);
                setShowContent(true);
            }
        }, 0);

        return () => window.clearTimeout(timeoutId);
    }, [skipIntro]);

    const handleLoadingComplete = () => {
        sessionStorage.setItem(SESSION_KEY, 'true');
        setIsLoading(false);
        setTimeout(() => setShowContent(true), 100);
    };

    if (isLoading && !skipIntro) {
        return <LoadingScreen onComplete={handleLoadingComplete} />;
    }

    return (
        <div className={skipIntro ? undefined : `transition-opacity duration-700 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
            {children}
        </div>
    );
}
