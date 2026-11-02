package it.librettofsl.widget

import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.widget.RemoteViews
import org.json.JSONObject

/** Widget della schermata home: ore totali, Orientamento / FSL, anno e classe. */
class LibrettoWidgetProvider : AppWidgetProvider() {

  override fun onUpdate(context: Context, manager: AppWidgetManager, appWidgetIds: IntArray) {
    for (id in appWidgetIds) manager.updateAppWidget(id, buildViews(context))
  }

  companion object {
    private const val PREFS = "libretto_widget"
    private const val KEY = "summary"

    fun save(context: Context, json: String) {
      context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putString(KEY, json).apply()
    }

    fun refreshAll(context: Context) {
      val manager = AppWidgetManager.getInstance(context)
      val ids = manager.getAppWidgetIds(ComponentName(context, LibrettoWidgetProvider::class.java))
      for (id in ids) manager.updateAppWidget(id, buildViews(context))
    }

    private fun buildViews(context: Context): RemoteViews {
      val raw = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(KEY, null)
      val s = try { JSONObject(raw ?: "{}") } catch (e: Exception) { JSONObject() }

      val views = RemoteViews(context.packageName, R.layout.libretto_widget)
      views.setTextViewText(R.id.w_total, s.optString("total", "0") + " h")
      views.setTextViewText(R.id.w_orient, "Orient. " + s.optString("orient", "0") + " h")
      views.setTextViewText(R.id.w_fsl, "FSL " + s.optString("fsl", "0") + " h")
      views.setTextViewText(R.id.w_year, s.optString("year", ""))

      val flags = PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE

      // tocco sul widget: apre l'app
      val launch = context.packageManager.getLaunchIntentForPackage(context.packageName)
      if (launch != null) {
        views.setOnClickPendingIntent(R.id.w_root, PendingIntent.getActivity(context, 0, launch, flags))
      }

      // tocco su "+": apre l'app direttamente sul modulo "Nuova registrazione"
      val add = Intent(Intent.ACTION_VIEW, Uri.parse("librettofsl://nuova")).apply {
        setPackage(context.packageName)
        addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP)
      }
      views.setOnClickPendingIntent(R.id.w_add, PendingIntent.getActivity(context, 1, add, flags))
      return views
    }
  }
}
