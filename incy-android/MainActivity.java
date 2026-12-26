package io.github.jinxpil.incytool;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.util.Base64;
import android.view.WindowInsets;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;
import java.util.*;

public final class MainActivity extends Activity {
    private static final String ORIGIN = "https://appassets.androidplatform.net";
    private static final String PAGE = ORIGIN + "/index.html";
    private static final int PICK = 31, SAVE = 32;
    private static final int MAX = 32 * 1024 * 1024;
    private WebView web;
    private io.github.jinxpil.mobile.Mobile mobile;

    private boolean pageReady;
    private void deliverIntent(){
        if(!pageReady)return;
        Intent incoming=getIntent();
        setIntent(new Intent());
        mobile.receiveDocuments(incoming,web,PAGE,ORIGIN);
    }
    @Override protected void onNewIntent(Intent incoming){
        super.onNewIntent(incoming);
        setIntent(incoming);
        deliverIntent();
    }
    private void sendLanguages(){
        if(web!=null && PAGE.equals(web.getUrl())){
            String tags=getResources().getConfiguration().getLocales().toLanguageTags();
            web.postWebMessage(new WebMessage("ui:languages:"+tags),Uri.parse(ORIGIN));
        }
    }
    @Override public void onWindowFocusChanged(boolean focused){
        super.onWindowFocusChanged(focused);
        if(focused && mobile!=null){mobile.restore();sendLanguages();}
    }
    private WebMessagePort port;
    private ValueCallback<Uri[]> picker;
    private String filename;
    private ByteArrayOutputStream incoming;
    private byte[] pending;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        mobile=new io.github.jinxpil.mobile.Mobile(this,web);
        WebSettings settings = web.getSettings();
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setDomStorageEnabled(true);
        settings.setJavaScriptEnabled(true);
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                if ("appassets.androidplatform.net".equals(u.getHost())) {
                    String p = u.getPath();
                    if ("/index.html".equals(p) || "/native.js".equals(p)) {
                        try {
                            String mime = p.endsWith(".js") ? "application/javascript" : "text/html";
                            return new WebResourceResponse(mime, "UTF-8", getAssets().open(p.substring(1)));
                        } catch(IOException ignored) {}
                    }
                    return new WebResourceResponse("text/plain","UTF-8",null);
                }
                return null;
            }
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                Uri u = req.getUrl();
                if (PAGE.equals(u.toString())) return false;
                if (req.isForMainFrame() && req.hasGesture() &&
                    ("https".equals(u.getScheme()) || "incy".equals(u.getScheme()) || "happ".equals(u.getScheme()))) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW,u).addCategory(Intent.CATEGORY_BROWSABLE)); }
                    catch (RuntimeException ignored) { view.evaluateJavascript("copyToC(els.resOut.value,t('m.openFail'))",null); }
                }
                return true;
            }
            @Override public void onPageFinished(WebView view,String url) {
                if (!PAGE.equals(url) || !PAGE.equals(view.getUrl())) return;
                if (port != null) port.close();
                WebMessagePort[] pair = view.createWebMessageChannel();
                port = pair[0];
                port.setWebMessageCallback(new WebMessagePort.WebMessageCallback(){
                    @Override public void onMessage(WebMessagePort channel, WebMessage msg) {
                        if (PAGE.equals(view.getUrl())) receive(msg.getData());
                    }
                });
                view.postWebMessage(new WebMessage("files",new WebMessagePort[]{pair[1]}),Uri.parse(ORIGIN));
                sendLanguages();
                pageReady=true;
                deliverIntent();
            }
        });
        web.setWebChromeClient(new WebChromeClient(){
            @Override public boolean onShowFileChooser(WebView view,ValueCallback<Uri[]> callback,FileChooserParams params) {
                if (picker != null) picker.onReceiveValue(null);
                picker = callback;
                try {
                    startActivityForResult(new Intent(Intent.ACTION_OPEN_DOCUMENT)
                        .addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"),PICK);
                } catch (RuntimeException e) { picker.onReceiveValue(null); picker=null; error(); }
                return true;
            }
        });
        web.loadUrl(PAGE);
    }
    private void finishSave(String result){
        if (port!=null && !isDestroyed()) port.postMessage(new WebMessage(result));
    }
    private void error(){
        if (!isDestroyed()) web.evaluateJavascript("showT(t('m.saveFail'),1)",null);
    }
    private void receive(String data){
        if(mobile.handle(data,port))return;
        if (pending != null || data == null || data.length()>65540) return;
        try {
            if (data.startsWith("file:")){
                filename=data.substring(5);
                if (!filename.matches("[\\p{L}\\p{M}\\p{N}_. -]{1,180}[.][a-zA-Z0-9_-]{1,24}")) throw new IOException();
                incoming=new ByteArrayOutputStream();
            } else if (incoming!=null && data.startsWith("b:")) {
                byte[] block=Base64.decode(data.substring(2),Base64.NO_WRAP);
                if (incoming.size()+block.length>MAX) throw new IOException();
                incoming.write(block);
            } else if (incoming!=null && data.equals("end")){
                pending=incoming.toByteArray(); incoming=null;
                startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE).setType("application/octet-stream")
                    .putExtra(Intent.EXTRA_TITLE,filename),SAVE);
            }
        } catch (Exception ex) { incoming=null; pending=null; finishSave("error"); }
    }
    @Override protected void onActivityResult(int request,int result,Intent data){
        super.onActivityResult(request,result,data);
        mobile.result(request);
        Uri uri=result==RESULT_OK && data!=null ? data.getData() : null;
        if (uri!=null && !"content".equals(uri.getScheme())) uri=null;
        if (request==PICK && picker!=null) {
            picker.onReceiveValue(uri==null ? null : new Uri[]{uri}); picker=null;
        }
        if (request==SAVE && pending!=null){
            final byte[] bytes=pending; pending=null;
            final Uri dest=uri;
            if(dest==null) finishSave("cancel"); else new Thread(()->{
                try(OutputStream stream=getContentResolver().openOutputStream(dest,"wt")){
                    stream.write(bytes);
                } catch(Exception e){runOnUiThread(()->finishSave("error")); return;}
                runOnUiThread(()->finishSave("ok"));
            }).start();
        }
    }
    @Override public void onBackPressed(){
        web.evaluateJavascript("(()=>{if(window.closeTools && window.closeTools())return true;if(!document.querySelector('.modal-overlay.active') && !window.incyFull())return window.leavePc();document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));return true})()",v->{if(!"true".equals(v))moveTaskToBack(true);});
    }
    @Override protected void onDestroy(){
        mobile.destroy();
        if(port!=null)port.close();
        if(picker!=null)picker.onReceiveValue(null);
        web.destroy();
        super.onDestroy();
    }
}
