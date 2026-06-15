import { createInertiaApp } from '@inertiajs/vue3';
import { initializeTheme } from '@/composables/useAppearance';

const appName = import.meta.env.VITE_APP_NAME || 'Tree Nation';

createInertiaApp({
    title: (title: string | undefined) => (title ? `${title} - ${appName}` : appName),
    progress: {
        color: '#4B5563',
    },
});

initializeTheme();
