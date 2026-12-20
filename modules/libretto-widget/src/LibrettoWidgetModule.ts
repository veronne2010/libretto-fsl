import { NativeModule, requireNativeModule } from 'expo';

declare class LibrettoWidgetModule extends NativeModule<{}> {
  /** Salva il riepilogo (JSON) e aggiorna tutti i widget Libretto FSL sulla home. */
  setSummary(json: string): void;
}

export default requireNativeModule<LibrettoWidgetModule>('LibrettoWidget');
