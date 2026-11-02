import LibrettoWidget from '../../modules/libretto-widget/src/LibrettoWidgetModule';
import { WidgetSummary } from './summary';

export function syncWidgets(s: WidgetSummary): void {
  try {
    LibrettoWidget.setSummary(JSON.stringify(s));
  } catch {}
}
