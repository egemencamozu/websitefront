import {
    trigger,
    transition,
    style,
    query,
    animate,
    group,
} from '@angular/animations';

export const routeAnimations = trigger('routeAnimations', [
    // Blog => Projects (Flip Right-to-Left)
    transition('Blog => Projects', [
        // 1. Initial Styles
        style({ position: 'relative', perspective: '1000px' }),
        query(':enter, :leave', [
            style({
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                minHeight: '100%',
                backfaceVisibility: 'hidden',
            })
        ]),

        // 2. Set Start State
        // Leaving (Blog) at 0, Entering (Projects) at 180deg (starts flipped over)
        query(':enter', [
            style({ transform: 'rotateY(180deg)' })
        ]),
        query(':leave', [
            style({ transform: 'rotateY(0)' })
        ]),

        // 3. Animate
        group([
            query(':leave', [
                animate('600ms ease-in-out', style({ transform: 'rotateY(-180deg)' }))
            ]),
            query(':enter', [
                animate('600ms ease-in-out', style({ transform: 'rotateY(0)' }))
            ])
        ])
    ]),

    // Projects => Blog (Flip Left-to-Right)
    transition('Projects => Blog', [
        style({ position: 'relative', perspective: '1000px' }),
        query(':enter, :leave', [
            style({
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                minHeight: '100%',
                backfaceVisibility: 'hidden',
            })
        ]),

        // Entering (Blog) starts at -180deg (from left), Leaving (Projects) at 0
        query(':enter', [
            style({ transform: 'rotateY(-180deg)' })
        ]),
        query(':leave', [
            style({ transform: 'rotateY(0)' })
        ]),

        group([
            query(':leave', [
                animate('600ms ease-in-out', style({ transform: 'rotateY(180deg)' }))
            ]),
            query(':enter', [
                animate('600ms ease-in-out', style({ transform: 'rotateY(0)' }))
            ])
        ])
    ]),
]);
