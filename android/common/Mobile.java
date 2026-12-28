package io.github.jinxpil.mobile;

import android.app.*;
import android.content.*;
import android.content.pm.*;
import android.net.Uri;
import android.os.*;
import android.provider.Settings;
import android.view.*;
import android.webkit.WebView;
import android.widget.*;
import java.io.*;
import java.net.*;
import java.security.MessageDigest;
import java.util.*;
import org.json.*;

public final class Mobile {
    // Import only content URIs granted by the sender. Never follow a supplied path or URL.
    public void receiveDocuments(Intent intent, WebView web, String page, String origin) {
        if(intent == null) return;
        String action=intent.getAction();
        if(!Intent.ACTION_VIEW.equals(action) && !Intent.ACTION_SEND.equals(action)
                && !Intent.ACTION_SEND_MULTIPLE.equals(action)) return;
        new Thread(()->{
            JSONArray docs=new JSONArray();
            try {
                ArrayList<Uri> uris=new ArrayList<>();
                if(Intent.ACTION_VIEW.equals(action)) uris.add(intent.getData());
                else if(Intent.ACTION_SEND_MULTIPLE.equals(action)){
                    ArrayList<Uri> list=intent.getParcelableArrayListExtra(Intent.EXTRA_STREAM);
                    if(list!=null) uris.addAll(list);
                } else {
                    Uri uri=intent.getParcelableExtra(Intent.EXTRA_STREAM);
                    if(uri!=null)uris.add(uri);
                }
                int remaining=5*1024*1024;
                if(uris.isEmpty() && Intent.ACTION_SEND.equals(action)){
                    CharSequence text=intent.getCharSequenceExtra(Intent.EXTRA_TEXT);
                    if(text==null || text.length()>remaining)throw new IOException();
                    docs.put(new JSONObject().put("name","").put("text",text.toString()));
                }
                if(uris.size()>12)throw new IOException();
                for(Uri uri:uris){
                    if(uri==null || !"content".equals(uri.getScheme()))throw new IOException();
                    String name="";
                    ContentResolver resolver=activity.getContentResolver();
                    try(android.database.Cursor c=resolver.query(uri,new String[]{android.provider.OpenableColumns.DISPLAY_NAME},null,null,null)){
                        if(c!=null && c.moveToFirst() && !c.isNull(0))name=c.getString(0);
                    }catch(RuntimeException ignored){}
                    ByteArrayOutputStream data=new ByteArrayOutputStream();
                    try(InputStream in=resolver.openInputStream(uri)){
                        if(in==null)throw new IOException();
                        byte[] buf=new byte[16384];
                        int n;
                        while((n=in.read(buf))!=-1){
                            remaining-=n;
                            if(remaining<0)throw new IOException();
                            data.write(buf,0,n);
                        }
                    }
                    String text=java.nio.charset.StandardCharsets.UTF_8.newDecoder()
                        .decode(java.nio.ByteBuffer.wrap(data.toByteArray())).toString();
                    docs.put(new JSONObject().put("name",name).put("text",text));
                }
            }catch(Exception e){docs.put(JSONObject.NULL);}
            String message="studio:"+docs.toString();
            web.post(()->{
                if(page.equals(web.getUrl()))web.postWebMessage(new android.webkit.WebMessage(message),Uri.parse(origin));
            });
        }).start();
    }


    private final WebView view;
    private void updateStatus(String state){
        activity.runOnUiThread(()->{
            if(alive())view.postWebMessage(new android.webkit.WebMessage("update:"+state),
                Uri.parse("https://appassets.androidplatform.net"));
        });
    }
    private final Activity activity;
    private final FrameLayout frame;
    private boolean full, busy;
    private final int originalStatus, originalNavigation;
    private final boolean originalContrast;
    private AlertDialog progress;
    private File ready;
    private String[] words;
    private static final String REPO="JINXPIL/flclash-converter";
    private static final int SETTINGS=806;
    private static final int MAX=64*1024*1024;

    public Mobile(Activity a, WebView web) {
        activity=a;view=web;
        Window window=a.getWindow();
        originalStatus=window.getStatusBarColor();
        originalNavigation=window.getNavigationBarColor();
        originalContrast=Build.VERSION.SDK_INT>=29&&window.isNavigationBarContrastEnforced();
        frame=new FrameLayout(a);
        frame.addView(web, new FrameLayout.LayoutParams(-1,-1));
        a.setContentView(frame);
        frame.setOnApplyWindowInsetsListener((v,i)->{
            int left=i.getSystemWindowInsetLeft(), right=i.getSystemWindowInsetRight();
            int top=i.getSystemWindowInsetTop(), bottom=i.getSystemWindowInsetBottom();
            if(Build.VERSION.SDK_INT>=30){
                android.graphics.Insets bars=i.getInsets(WindowInsets.Type.systemBars()|
                    WindowInsets.Type.displayCutout()|WindowInsets.Type.ime());
                left=bars.left; right=bars.right; top=bars.top; bottom=bars.bottom;
            }
            v.setPadding(left,top,right,bottom);
            return Build.VERSION.SDK_INT>=30 ? WindowInsets.CONSUMED : i.consumeSystemWindowInsets();
        });
        if(Build.VERSION.SDK_INT>=30)a.getWindow().setDecorFitsSystemWindows(false);
        else a.getWindow().getDecorView().setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_LAYOUT_STABLE|View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN|
            View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        web.getSettings().setTextZoom(100);
        if(Build.VERSION.SDK_INT>=29)web.getSettings().setForceDark(android.webkit.WebSettings.FORCE_DARK_OFF);
    }
    public void restore(){
        if(Build.VERSION.SDK_INT>=30){
            WindowInsetsController c=activity.getWindow().getInsetsController();
            if(c==null)return;
            c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            if(full)c.hide(WindowInsets.Type.systemBars());
            else c.show(WindowInsets.Type.systemBars());
        } else {
            int flags=View.SYSTEM_UI_FLAG_LAYOUT_STABLE|View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN|
                View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION;
            if(full)flags|=View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY|View.SYSTEM_UI_FLAG_FULLSCREEN|View.SYSTEM_UI_FLAG_HIDE_NAVIGATION;
            activity.getWindow().getDecorView().setSystemUiVisibility(flags);
        }
        frame.requestApplyInsets();
    }
    private void clipboard(String request, android.webkit.WebMessagePort port){
        int end=request.indexOf(':');
        if(end<1||end>10)return;
        String id=request.substring(0,end), body=request.substring(end+1);
        String result="error";
        try{
            if(activity.hasWindowFocus()&&!activity.isFinishing()){
                ClipboardManager cm=(ClipboardManager)activity.getSystemService(Context.CLIPBOARD_SERVICE);
                if(body.equals("read")){
                    ClipData data=cm.getPrimaryClip();
                    CharSequence text=data==null||data.getItemCount()==0?null:data.getItemAt(0).getText();
                    if(text!=null && text.length()<=MAX/2)result="ok:"+text;
                }else if(body.startsWith("write:")){
                    cm.setPrimaryClip(ClipData.newPlainText("Text",body.substring(6)));
                    result="ok:";
                }
            }
        }catch(RuntimeException ignored){ /* System policy or transaction limit. */ }
        port.postMessage(new android.webkit.WebMessage("clip:"+id+":"+result));
    }
    public boolean handle(String command, android.webkit.WebMessagePort port){
        if(command==null||!command.startsWith("ui:"))return false;
        if(command.equals("ui:ink:on")||command.equals("ui:ink:off")){
            boolean ink=command.equals("ui:ink:on");
            Window window=activity.getWindow();
            frame.setBackgroundColor(ink?android.graphics.Color.BLACK:android.graphics.Color.TRANSPARENT);
            window.setStatusBarColor(ink?android.graphics.Color.BLACK:originalStatus);
            window.setNavigationBarColor(ink?android.graphics.Color.BLACK:originalNavigation);
            if(Build.VERSION.SDK_INT>=29)window.setNavigationBarContrastEnforced(!ink&&originalContrast);
        }else if(command.startsWith("ui:clip:"))clipboard(command.substring(8),port);
        else if(command.equals("ui:full")||command.equals("ui:normal")){
            full=command.equals("ui:full");restore();
        }else if(command.startsWith("ui:update:")&&!busy){
            words=labels(command.substring(10));
            busy=true;
            waitFor(words[0]);
            new Thread(this::check).start();
        }
        return true;
    }
    private static String[] labels(String lang){
        switch(lang){
            case "ru":return new String[]{"Проверяем обновления…","Установлена последняя версия","Доступна версия","Сохраните изменения перед установкой.","Скачать и установить","Загрузка и проверка APK…","Разрешите установку из этого приложения в настройках Android и вернитесь.","Настройки","Не удалось проверить обновление. Повторите позже.","Не удалось подтвердить или установить APK."};
            case "es":return new String[]{"Buscando actualizaciones…","Ya tienes la última versión","Versión disponible","Guarda tus cambios antes de instalar.","Descargar e instalar","Descargando y verificando…","Autoriza la instalación desde esta aplicación y vuelve.","Ajustes","No se pudo buscar una actualización.","No se pudo verificar o instalar el APK."};
            case "zh":return new String[]{"正在检查更新…","已是最新版本","可用版本","安装前请保存更改。","下载并安装","正在下载并验证…","请允许此应用安装软件，然后返回。","设置","无法检查更新。","无法验证或安装 APK。"};
            case "zh-TW":return new String[]{"正在檢查更新…","已是最新版本","可用版本","安裝前請儲存變更。","下載並安裝","正在下載並驗證…","請允許此應用程式安裝軟體，然後返回。","設定","無法檢查更新。","無法驗證或安裝 APK。"};
            case "fa":return new String[]{"بررسی به‌روزرسانی…","آخرین نسخه نصب است","نسخهٔ جدید","پیش از نصب تغییرات را ذخیره کنید.","دانلود و نصب","دانلود و بررسی…","اجازهٔ نصب از این برنامه را بدهید و بازگردید.","تنظیمات","بررسی به‌روزرسانی ممکن نشد.","بررسی یا نصب فایل ممکن نشد."};
            default:return new String[]{"Checking for updates…","Up to date","Available version","Save changes before installing.","Download and install","Downloading and verifying…","Allow installs from this app in Android settings, then return.","Settings","Could not check for updates. Try again later.","Could not verify or install the APK."};
        }
    }
    private boolean alive(){return !activity.isFinishing()&&!activity.isDestroyed();}
    private void waitFor(String text){
        progress=new AlertDialog.Builder(activity).setMessage(text).setCancelable(false).show();
    }
    private void dismiss(){
        if(progress!=null && progress.isShowing())progress.dismiss();
        progress=null;
    }
    public void destroy(){dismiss();}
    private void message(String text){
        activity.runOnUiThread(()->{
            if(!alive())return;
            dismiss();busy=false;
            new AlertDialog.Builder(activity).setMessage(text).setPositiveButton(android.R.string.ok,null).show();
        });
    }
    private PackageInfo current() throws Exception {
        return activity.getPackageManager().getPackageInfo(activity.getPackageName(),signatureFlags());
    }
    private static int signatureFlags(){
        return Build.VERSION.SDK_INT>=28?PackageManager.GET_SIGNING_CERTIFICATES:PackageManager.GET_SIGNATURES;
    }
    private static Signature[] signers(PackageInfo p){
        return Build.VERSION.SDK_INT>=28?p.signingInfo.getApkContentsSigners():p.signatures;
    }
    private static long code(PackageInfo p){
        return Build.VERSION.SDK_INT>=28?p.getLongVersionCode():p.versionCode;
    }
    private static long transfer(String address,OutputStream out,long limit) throws Exception {
        URL url=new URL(address);
        for(int hop=0;hop<5;hop++){
            String host=url.getHost();
            if(!url.getProtocol().equals("https")||!(host.equals("github.com")||host.equals("api.github.com")||
                host.equals("release-assets.githubusercontent.com")||host.equals("objects.githubusercontent.com")))throw new IOException();
            HttpURLConnection c=(HttpURLConnection)url.openConnection();
            try{
                c.setInstanceFollowRedirects(false);c.setConnectTimeout(12000);c.setReadTimeout(20000);
                c.setRequestProperty("User-Agent","JINXPIL-Android");
                c.setUseCaches(false);
                int status=c.getResponseCode();
                if(status>=300&&status<400){url=new URL(url,c.getHeaderField("Location"));continue;}
                if(status!=200||c.getContentLengthLong()>limit)throw new IOException();
                try(InputStream in=c.getInputStream()){
                    byte[] b=new byte[16384];long size=0;
                    for(int n;(n=in.read(b))!=-1;){
                        size+=n;if(size>limit)throw new IOException();
                        out.write(b,0,n);
                    }
                    return size;
                }
            }finally{c.disconnect();}
        }
        throw new IOException();
    }
    private void check(){
        try{
            PackageInfo installed=current();
            ByteArrayOutputStream data=new ByteArrayOutputStream();
            transfer("https://api.github.com/repos/"+REPO+"/releases/latest",data,2*1024*1024);
            JSONObject release=new JSONObject(data.toString("UTF-8"));
            String tag=release.getString("tag_name");
            if(!tag.matches("v[0-9]{1,3}\\.[0-9]{1,2}(\\.[0-9]{1,2})?")||
               release.getBoolean("draft")||release.getBoolean("prerelease"))throw new IOException();
            String[] v=tag.substring(1).split("\\.");
            int next=Integer.parseInt(v[0])*10000+Integer.parseInt(v[1])*100+(v.length>2?Integer.parseInt(v[2]):0);
            if(next<=code(installed)){updateStatus("current");message(words[1]+" · "+installed.versionName);return;}
            String name=(installed.packageName.equals("io.github.jinxpil.incytool")?"INCY-Tool-":"Network-Builder-")+tag.substring(1)+".apk";
            JSONArray assets=release.getJSONArray("assets");
            for(int i=0;i<assets.length();i++){
                JSONObject asset=assets.getJSONObject(i);
                if(!name.equals(asset.getString("name")))continue;
                String digest=asset.getString("digest");
                long size=asset.getLong("size");
                if(!digest.matches("sha256:[0-9a-f]{64}")||size<=0||size>MAX)throw new IOException();
                String url="https://github.com/"+REPO+"/releases/download/"+tag+"/"+name;
                if(!url.equals(asset.getString("browser_download_url")))throw new IOException();
                updateStatus("ready");
                activity.runOnUiThread(()->{
                    if(!alive())return;
                    dismiss();
                    new AlertDialog.Builder(activity).setTitle(words[2]+" "+tag).setMessage(name+"\n\n"+words[3])
                    .setOnCancelListener(d->busy=false).setNegativeButton(android.R.string.cancel,(d,w)->busy=false)
                    .setPositiveButton(words[4],(d,w)->{
                        waitFor(words[5]);new Thread(()->download(url,tag,next,installed,digest,size)).start();
                    }).show();
                });
                return;
            }
            throw new IOException();
        }catch(Exception e){updateStatus("error");message(words[8]);}
    }
    private void download(String url,String tag,int next,PackageInfo installed,String digest,long size){
        File file=null;
        try{
            file=File.createTempFile("update-",".apk",activity.getCacheDir());
            MessageDigest hash=MessageDigest.getInstance("SHA-256");
            try(OutputStream out=new java.security.DigestOutputStream(new FileOutputStream(file),hash)){
                if(transfer(url,out,size)!=size)throw new IOException();
            }
            StringBuilder actual=new StringBuilder("sha256:");
            for(byte b:hash.digest())actual.append(String.format(Locale.ROOT,"%02x",b&255));
            if(!digest.equals(actual.toString()))throw new IOException();
            PackageInfo apk=activity.getPackageManager().getPackageArchiveInfo(file.getAbsolutePath(),signatureFlags());
            if(apk==null||!installed.packageName.equals(apk.packageName)||code(apk)!=next||
                !tag.equals("v"+apk.versionName)||signers(installed).length!=1||
                !Arrays.equals(signers(apk),signers(installed)))throw new IOException();
            final File valid=file;
            activity.runOnUiThread(()->{
                if(!alive()){valid.delete();return;}
                dismiss();ready=valid;
                if(activity.getPackageManager().canRequestPackageInstalls())install();
                else new AlertDialog.Builder(activity).setMessage(words[6])
                    .setOnCancelListener(d->cancel()).setNegativeButton(android.R.string.cancel,(d,w)->cancel())
                    .setPositiveButton(words[7],(d,w)->{
                        try{activity.startActivityForResult(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                            Uri.parse("package:"+activity.getPackageName())),SETTINGS);}
                        catch(Exception e){cancel();message(words[9]);}
                    }).show();
            });
        }catch(Exception e){if(file!=null)file.delete();message(words[9]);}
    }
    private void cancel(){if(ready!=null)ready.delete();ready=null;busy=false;}
    public void result(int request){
        if(request!=SETTINGS||ready==null)return;
        if(activity.getPackageManager().canRequestPackageInstalls())install();
        else cancel();
    }
    private void install(){
        final File apk=ready;ready=null;
        new Thread(()->{
            PackageInstaller pi=activity.getPackageManager().getPackageInstaller();
            int id=-1;
            try{
                PackageInstaller.SessionParams params=new PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL);
                params.setAppPackageName(activity.getPackageName());
                if(Build.VERSION.SDK_INT>=31)params.setRequireUserAction(PackageInstaller.SessionParams.USER_ACTION_REQUIRED);
                id=pi.createSession(params);
                try(PackageInstaller.Session session=pi.openSession(id)){
                    try(InputStream in=new FileInputStream(apk);OutputStream out=session.openWrite("base.apk",0,apk.length())){
                        byte[] b=new byte[16384];for(int n;(n=in.read(b))!=-1;)out.write(b,0,n);
                        session.fsync(out);
                    }
                    Intent result=new Intent(activity,InstallResult.class).putExtra("failure",words[9]);
                    PendingIntent callback=PendingIntent.getBroadcast(activity,id,result,
                        PendingIntent.FLAG_UPDATE_CURRENT|(Build.VERSION.SDK_INT>=31?PendingIntent.FLAG_MUTABLE:0));
                    session.commit(callback.getIntentSender());
                }
                activity.runOnUiThread(()->busy=false);
            }catch(Exception e){
                if(id>=0)try{pi.abandonSession(id);}catch(Exception ignored){}
                message(words[9]);
            }finally{apk.delete();}
        }).start();
    }
    public static final class InstallResult extends BroadcastReceiver {
        @Override public void onReceive(Context ctx,Intent result){
            int status=result.getIntExtra(PackageInstaller.EXTRA_STATUS,PackageInstaller.STATUS_FAILURE);
            if(status==PackageInstaller.STATUS_SUCCESS||status==PackageInstaller.STATUS_FAILURE_ABORTED)return;
            if(status==PackageInstaller.STATUS_PENDING_USER_ACTION){
                Intent prompt=result.getParcelableExtra(Intent.EXTRA_INTENT);
                if(prompt!=null)try{ctx.startActivity(prompt.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));return;}catch(Exception ignored){}
            }
            Toast.makeText(ctx,result.getStringExtra("failure"),Toast.LENGTH_LONG).show();
        }
    }
}
