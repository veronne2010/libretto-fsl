package it.librettofsl.widget

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

/** Ponte JS -> widget: l'app passa il riepilogo (JSON) e il widget della home si aggiorna. */
class LibrettoWidgetModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("LibrettoWidget")

    Function("setSummary") { json: String ->
      appContext.reactContext?.let { ctx ->
        LibrettoWidgetProvider.save(ctx, json)
        LibrettoWidgetProvider.refreshAll(ctx)
      }
    }
  }
}
