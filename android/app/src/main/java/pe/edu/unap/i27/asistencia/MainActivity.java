package pe.edu.unap.i27.asistencia;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.Context;
import android.content.DialogInterface;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.text.InputType;
import android.util.Log;
import android.view.ViewGroup;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.JsPromptResult;
import android.webkit.JsResult;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.Toast;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Set;

/**
 * Asistencia Agropecuaria (I27): contiene la web local en assets/web y la integra
 * con el dispositivo: voz (TextToSpeech), impresión del sistema, selección del
 * archivo de catálogo, enlaces externos en el navegador y botón Atrás.
 * No usa red: el manifiesto no pide permiso de INTERNET.
 */
public class MainActivity extends Activity implements TextToSpeech.OnInitListener {

    private static final String TAG = "I27";
    private static final String INICIO = "file:///android_asset/web/index.html";
    private static final int PETICION_ARCHIVO = 4101;
    private static final int COLOR_FONDO = Color.parseColor("#F1F7F2");

    private WebView webView;
    private ValueCallback<Uri[]> esperaArchivo;

    private TextToSpeech voz;
    private volatile boolean vozLista = false;
    private volatile String vozJson = "[]";
    private final List<Voice> vocesEspanol = new ArrayList<>();

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        Log.i(TAG, "Inicio de Asistencia Agropecuaria");
        configurarWebView();
        iniciarVoz();
    }

    /* ---------- WebView y arranque ---------- */

    private void configurarWebView() {
        FrameLayout raiz = new FrameLayout(this);
        raiz.setBackgroundColor(COLOR_FONDO);

        webView = new WebView(this);
        webView.setBackgroundColor(COLOR_FONDO);
        raiz.addView(webView, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        setContentView(raiz);

        WebSettings ajustes = webView.getSettings();
        ajustes.setJavaScriptEnabled(true);
        ajustes.setDomStorageEnabled(true);
        ajustes.setDatabaseEnabled(true);
        ajustes.setAllowFileAccess(true);
        ajustes.setAllowContentAccess(true);
        ajustes.setAllowFileAccessFromFileURLs(false);
        ajustes.setAllowUniversalAccessFromFileURLs(false);
        ajustes.setJavaScriptCanOpenWindowsAutomatically(false);
        ajustes.setSupportMultipleWindows(false);
        ajustes.setMediaPlaybackRequiresUserGesture(true);
        ajustes.setUseWideViewPort(true);
        ajustes.setLoadWithOverviewMode(false);
        ajustes.setSupportZoom(true);
        ajustes.setBuiltInZoomControls(true);
        ajustes.setDisplayZoomControls(false);
        if (android.os.Build.VERSION.SDK_INT >= 21) {
            ajustes.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        }
        if (android.os.Build.VERSION.SDK_INT >= 26) {
            ajustes.setSafeBrowsingEnabled(false);
        }

        webView.addJavascriptInterface(new PuenteVoz(), "AndroidVoz");
        webView.addJavascriptInterface(new PuenteSistema(), "AndroidPuente");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (request == null || request.getUrl() == null) return false;
                return manejarNavegacion(request.getUrl().toString());
            }

            @Override
            @SuppressWarnings("deprecation")
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return manejarNavegacion(url);
            }

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                // Ningún recurso remoto debe cargarse dentro de la app; todo va en assets.
                if (request != null && request.getUrl() != null) {
                    String esquema = request.getUrl().getScheme();
                    if ("http".equalsIgnoreCase(esquema) || "https".equalsIgnoreCase(esquema)) {
                        return new WebResourceResponse("text/plain", "utf-8", 403, "Bloqueado",
                                null, new ByteArrayInputStream(new byte[0]));
                    }
                }
                return super.shouldInterceptRequest(view, request);
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback,
                                             FileChooserParams params) {
                return elegirArchivo(callback);
            }

            @Override
            public boolean onConsoleMessage(ConsoleMessage mensaje) {
                if (mensaje != null) {
                    Log.d(TAG + "Web", mensaje.message() + " (" + mensaje.lineNumber() + ")");
                }
                return true;
            }

            @Override
            public boolean onJsAlert(WebView view, String url, String message, final JsResult result) {
                new AlertDialog.Builder(MainActivity.this)
                        .setTitle(getString(R.string.app_name))
                        .setMessage(message)
                        .setPositiveButton("Aceptar", new DialogInterface.OnClickListener() {
                            @Override public void onClick(DialogInterface d, int w) { result.confirm(); }
                        })
                        .setOnCancelListener(new DialogInterface.OnCancelListener() {
                            @Override public void onCancel(DialogInterface d) { result.cancel(); }
                        })
                        .show();
                return true;
            }

            @Override
            public boolean onJsConfirm(WebView view, String url, String message, final JsResult result) {
                new AlertDialog.Builder(MainActivity.this)
                        .setTitle(getString(R.string.app_name))
                        .setMessage(message)
                        .setPositiveButton("Aceptar", new DialogInterface.OnClickListener() {
                            @Override public void onClick(DialogInterface d, int w) { result.confirm(); }
                        })
                        .setNegativeButton("Cancelar", new DialogInterface.OnClickListener() {
                            @Override public void onClick(DialogInterface d, int w) { result.cancel(); }
                        })
                        .setOnCancelListener(new DialogInterface.OnCancelListener() {
                            @Override public void onCancel(DialogInterface d) { result.cancel(); }
                        })
                        .show();
                return true;
            }

            @Override
            public boolean onJsPrompt(WebView view, String url, String message, String defaultValue,
                                      final JsPromptResult result) {
                final EditText campo = new EditText(MainActivity.this);
                campo.setInputType(InputType.TYPE_CLASS_TEXT);
                if (defaultValue != null) campo.setText(defaultValue);
                new AlertDialog.Builder(MainActivity.this)
                        .setTitle(getString(R.string.app_name))
                        .setMessage(message)
                        .setView(campo)
                        .setPositiveButton("Aceptar", new DialogInterface.OnClickListener() {
                            @Override public void onClick(DialogInterface d, int w) {
                                result.confirm(campo.getText() == null ? "" : campo.getText().toString());
                            }
                        })
                        .setNegativeButton("Cancelar", new DialogInterface.OnClickListener() {
                            @Override public void onClick(DialogInterface d, int w) { result.cancel(); }
                        })
                        .setOnCancelListener(new DialogInterface.OnCancelListener() {
                            @Override public void onCancel(DialogInterface d) { result.cancel(); }
                        })
                        .show();
                return true;
            }

            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                if (request != null) request.deny();
            }
        });

        webView.loadUrl(INICIO);
    }

    /* ---------- navegación: enlaces externos y botón Atrás ---------- */

    private boolean manejarNavegacion(String url) {
        if (url == null || url.isEmpty()) return false;
        if (url.startsWith("file:///android_asset/web/")) return false;
        if (url.startsWith("about:") || url.startsWith("javascript:")) return false;
        try {
            Intent intencion = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
            intencion.addCategory(Intent.CATEGORY_BROWSABLE);
            startActivity(intencion);
        } catch (Exception e) {
            Log.w(TAG, "No se pudo abrir el enlace externo: " + url);
            Toast.makeText(this, "No hay una aplicación instalada para abrir este enlace.",
                    Toast.LENGTH_LONG).show();
        }
        return true;
    }

    @Override
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }

    /* ---------- selección del archivo de catálogo (.json) ---------- */

    private boolean elegirArchivo(ValueCallback<Uri[]> callback) {
        if (esperaArchivo != null) {
            esperaArchivo.onReceiveValue(null);
            esperaArchivo = null;
        }
        esperaArchivo = callback;
        Intent intencion = new Intent(Intent.ACTION_GET_CONTENT);
        intencion.addCategory(Intent.CATEGORY_OPENABLE);
        intencion.setType("*/*");
        intencion.putExtra(Intent.EXTRA_MIME_TYPES, new String[]{
                "application/json", "application/x-json", "text/json", "text/plain",
                "application/octet-stream"
        });
        try {
            startActivityForResult(Intent.createChooser(intencion, "Elegir catálogo (.json)"),
                    PETICION_ARCHIVO);
            return true;
        } catch (Exception e) {
            Log.w(TAG, "No hay selector de archivos", e);
            esperaArchivo = null;
            if (callback != null) callback.onReceiveValue(null);
            Toast.makeText(this, "No hay una aplicación para elegir archivos.", Toast.LENGTH_LONG).show();
            return false;
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode != PETICION_ARCHIVO) return;
        ValueCallback<Uri[]> callback = esperaArchivo;
        esperaArchivo = null;
        if (callback == null) return;
        Uri uri = null;
        if (resultCode == RESULT_OK && data != null) uri = data.getData();
        if (uri != null) callback.onReceiveValue(new Uri[]{uri});
        else callback.onReceiveValue(null);
    }

    /* ---------- voz nativa (TextToSpeech) ---------- */

    private void iniciarVoz() {
        try {
            voz = new TextToSpeech(getApplicationContext(), this);
        } catch (Exception e) {
            Log.w(TAG, "No se pudo iniciar TextToSpeech", e);
            voz = null;
            vozLista = false;
            vozJson = "[]";
        }
    }

    @Override
    public void onInit(int estado) {
        if (estado != TextToSpeech.SUCCESS || voz == null) {
            Log.w(TAG, "Voz del dispositivo no disponible (" + estado + ")");
            vozLista = false;
            vozJson = "[]";
            avisarVocesListas();
            return;
        }
        try {
            List<Voice> todasEspanol = new ArrayList<>();
            List<Voice> concretas = new ArrayList<>();
            Set<Voice> todas = voz.getVoices();
            if (todas != null) {
                for (Voice v : todas) {
                    Locale l = v.getLocale();
                    if (l == null) continue;
                    if (!"es".equalsIgnoreCase(l.getLanguage())) continue;
                    if (v.isNetworkConnectionRequired()) continue;
                    todasEspanol.add(v);
                    // Las voces "*-language" son genéricas y el motor puede enviarlas a
                    // la nube; las "*-local"/"*-embedded" están instaladas en el equipo.
                    String nom = v.getName() == null ? "" : v.getName().toLowerCase(Locale.ROOT);
                    boolean generica = nom.endsWith("-language") || nom.contains("-server")
                            || nom.contains("-network");
                    if (!generica) concretas.add(v);
                }
            }
            List<Voice> encontradas = concretas.isEmpty() ? todasEspanol : concretas;
            Collections.sort(encontradas, new Comparator<Voice>() {
                @Override
                public int compare(Voice a, Voice b) {
                    int pa = prioridadVoz(a);
                    int pb = prioridadVoz(b);
                    if (pa != pb) return pa - pb;
                    String na = a.getName() == null ? "" : a.getName();
                    String nb = b.getName() == null ? "" : b.getName();
                    return na.compareToIgnoreCase(nb);
                }
            });
            vocesEspanol.clear();
            vocesEspanol.addAll(encontradas);
            vozJson = construirVocesJson(vocesEspanol);
            vozLista = !vocesEspanol.isEmpty();
            if (vozLista) {
                voz.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    @Override public void onStart(String utteranceId) { eventoVoz(utteranceId, "start"); }
                    @Override public void onDone(String utteranceId) { eventoVoz(utteranceId, "end"); }
                    @Override public void onError(String utteranceId) { eventoVoz(utteranceId, "error"); }
                    @Override public void onError(String utteranceId, int codigo) { eventoVoz(utteranceId, "error"); }
                });
            }
            Log.i(TAG, "Voces locales en castellano: " + vocesEspanol.size());
        } catch (Exception e) {
            Log.w(TAG, "No se pudieron consultar las voces", e);
            vozLista = false;
            vozJson = "[]";
        }
        avisarVocesListas();
    }

    private static int prioridadVoz(Voice v) {
        if (v == null || v.getLocale() == null) return 90;
        String tag = v.getLocale().toLanguageTag().toLowerCase(Locale.ROOT);
        int base;
        if (tag.startsWith("es-pe")) base = 0;
        else if (tag.equals("es-419")) base = 10;
        else if (tag.startsWith("es-mx") || tag.startsWith("es-us") || tag.startsWith("es-ar")
                || tag.startsWith("es-co") || tag.startsWith("es-cl")) base = 20;
        else if (tag.startsWith("es-es")) base = 30;
        else base = 40;
        String nombre = v.getName() == null ? "" : v.getName().toLowerCase(Locale.ROOT);
        // Las voces genéricas del motor quedan después de las instaladas del mismo idioma.
        if (nombre.endsWith("-language") || nombre.contains("-server") || nombre.contains("-network")) {
            base += 5;
        }
        return base;
    }

    private String construirVocesJson(List<Voice> lista) {
        JSONArray arreglo = new JSONArray();
        for (Voice v : lista) {
            try {
                JSONObject o = new JSONObject();
                o.put("name", v.getName() == null ? "Voz del dispositivo" : v.getName());
                o.put("lang", v.getLocale() == null ? "es" : v.getLocale().toLanguageTag());
                arreglo.put(o);
            } catch (Exception e) { /* se omite una voz mal formada */ }
        }
        return arreglo.toString();
    }

    private void avisarVocesListas() {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (webView != null) {
                    webView.evaluateJavascript(
                            "window.__vozLista && window.__vozLista()", null);
                }
            }
        });
    }

    private void eventoVoz(String id, final String tipo) {
        if (id == null) return;
        final String guion = "window.__vozEvento && window.__vozEvento("
                + JSONObject.quote(id) + "," + JSONObject.quote(tipo) + ")";
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (webView != null) webView.evaluateJavascript(guion, null);
            }
        });
    }

    private Voice elegirVoz(String nombre, String idioma) {
        if (vocesEspanol.isEmpty()) return null;
        if (nombre != null && !nombre.isEmpty()) {
            for (Voice v : vocesEspanol) {
                if (nombre.equals(v.getName())) return v;
            }
        }
        if (idioma != null && !idioma.isEmpty()) {
            for (Voice v : vocesEspanol) {
                if (v.getLocale() != null
                        && idioma.equalsIgnoreCase(v.getLocale().toLanguageTag())) return v;
            }
            String lengua = idioma.length() >= 2 ? idioma.substring(0, 2) : idioma;
            for (Voice v : vocesEspanol) {
                if (v.getLocale() != null
                        && lengua.equalsIgnoreCase(v.getLocale().getLanguage())) return v;
            }
        }
        return vocesEspanol.get(0);
    }

    private void hablarNativo(String id, String texto, String idioma, String nombreVoz,
                              float ritmo, float tono) {
        if (id == null || texto == null || texto.isEmpty() || !vozLista || voz == null) {
            eventoVoz(id, "error");
            return;
        }
        Voice elegida = elegirVoz(nombreVoz, idioma);
        if (elegida == null) {
            eventoVoz(id, "error");
            return;
        }
        try {
            int resVoz = voz.setVoice(elegida);
            if (resVoz != TextToSpeech.SUCCESS) {
                eventoVoz(id, "error");
                return;
            }
            // La web estima ~162 palabras por minuto; se compensa un poco para que
            // la lectura real quepa dentro de su margen de seguridad.
            float r = ritmo > 0f ? Math.max(0.5f, Math.min(2.0f, ritmo * 1.08f)) : 1.08f;
            float p = tono > 0f ? Math.max(0.5f, Math.min(2.0f, tono)) : 1.0f;
            voz.setSpeechRate(r);
            voz.setPitch(p);
            int res = voz.speak(texto, TextToSpeech.QUEUE_FLUSH, null, id);
            if (res != TextToSpeech.SUCCESS) eventoVoz(id, "error");
        } catch (Exception e) {
            Log.w(TAG, "Fallo al hablar", e);
            eventoVoz(id, "error");
        }
    }

    private void detenerVozNativa() {
        if (voz != null) {
            try { voz.stop(); } catch (Exception e) { /* nada */ }
        }
    }

    /* ---------- impresión de la cartilla ---------- */

    private void imprimirCartilla() {
        if (webView == null) return;
        try {
            PrintManager gestor = (PrintManager) getSystemService(Context.PRINT_SERVICE);
            if (gestor == null) {
                Toast.makeText(this, "Este dispositivo no ofrece impresión.", Toast.LENGTH_LONG).show();
                return;
            }
            String trabajo = "Cartilla I27";
            PrintDocumentAdapter adaptador = webView.createPrintDocumentAdapter(trabajo);
            PrintAttributes atributos = new PrintAttributes.Builder()
                    .setMediaSize(PrintAttributes.MediaSize.ISO_A4)
                    .setColorMode(PrintAttributes.COLOR_MODE_COLOR)
                    .build();
            gestor.print(trabajo, adaptador, atributos);
        } catch (Exception e) {
            Log.e(TAG, "No se pudo abrir la impresión", e);
            Toast.makeText(this, "No se pudo abrir la impresión.", Toast.LENGTH_LONG).show();
        }
    }

    /* ---------- puentes JavaScript ---------- */

    private final class PuenteVoz {
        @JavascriptInterface
        public String voces() {
            return vozJson;
        }

        @JavascriptInterface
        public void hablar(final String id, final String texto, final String idioma,
                           final String nombreVoz, final float ritmo, final float tono) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    hablarNativo(id, texto, idioma, nombreVoz, ritmo, tono);
                }
            });
        }

        @JavascriptInterface
        public void detener() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    detenerVozNativa();
                }
            });
        }
    }

    private final class PuenteSistema {
        @JavascriptInterface
        public void imprimir() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    imprimirCartilla();
                }
            });
        }
    }

    /* ---------- ciclo de vida ---------- */

    @Override
    protected void onStop() {
        super.onStop();
        if (webView != null) {
            webView.evaluateJavascript(
                    "(function(){try{if(window.I27&&I27.Reproductor&&I27.Reproductor.pausar)"
                            + "I27.Reproductor.pausar();}catch(e){}})()", null);
        }
        detenerVozNativa();
    }

    @Override
    protected void onDestroy() {
        if (voz != null) {
            try {
                voz.stop();
                voz.shutdown();
            } catch (Exception e) { /* nada */ }
            voz = null;
        }
        if (esperaArchivo != null) {
            esperaArchivo.onReceiveValue(null);
            esperaArchivo = null;
        }
        if (webView != null) {
            try {
                webView.removeAllViews();
                webView.destroy();
            } catch (Exception e) { /* nada */ }
            webView = null;
        }
        super.onDestroy();
    }
}
