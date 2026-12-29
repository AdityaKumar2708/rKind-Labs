import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'calculator',
        loadComponent: () =>
            import('./layouts/calculator/calculator')
                .then(m => m.Calculator)
    }
];