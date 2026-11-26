import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { provideIcons } from '@ng-icons/core';
import { lucideArrowLeftRight, lucideBell, lucideChartNoAxesCombined, lucideClipboardList, lucideGem, lucideHeart, lucideIndianRupee, lucideLogOut, lucidePackage, lucidePencilRuler, lucideReceipt, lucideSettings, lucideShoppingBag, lucideSparkles, lucideStore, lucideTag, lucideTruck, lucideUserRound, lucideUsers, lucideWallet, lucideClock, lucideBadgeCheck, lucideBoxes } from '@ng-icons/lucide';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' })),
    provideIcons({ lucideHeart, lucideBell, lucideChartNoAxesCombined, lucideClipboardList, lucideGem, lucideLogOut, lucidePackage, lucideReceipt, lucideSettings, lucideShoppingBag, lucideStore, lucideTag, lucideTruck, lucideUserRound, lucideUsers, lucideWallet, lucideClock, lucideBadgeCheck, lucideSparkles, lucideBoxes, lucideIndianRupee, lucideArrowLeftRight, lucidePencilRuler })
  ]
};
