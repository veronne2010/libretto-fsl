import LibrettoWidget from './LibrettoWidget.ios';
import { WidgetSummary } from './summary';

export function syncWidgets(s: WidgetSummary): void {
  try {
    LibrettoWidget.updateSnapshot(s);
  } catch {}
}
