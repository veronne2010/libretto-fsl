import { WidgetSummary } from './summary';

/** Piattaforme senza widget (es. web): nessuna azione. Android e iOS usano sync.android.ts / sync.ios.ts */
export function syncWidgets(_s: WidgetSummary): void {}
