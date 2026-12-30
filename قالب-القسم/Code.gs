/**
 * قالب القسم — برنامج الأرشفة الإلكترونية
 * هذا المشروع صغير: كل الشغل بالكود الأساسي (مكتبة Arch = مشروع github_archive بحساب الأدمن).
 * أي تعديل بالكود الأساسي يوصل لهذا القسم وحده — لا تعدلين هنا شي.
 * الكتب وقاعدة البيانات ومجلد الأرشيف تنحفظ بدرايف الجيميل اللي نشر هذا المشروع.
 */
function ctx_() {
  return {
    props: PropertiesService.getScriptProperties(),
    cache: CacheService.getScriptCache(),
    lock: LockService.getScriptLock(),
    url: ScriptApp.getService().getUrl()
  };
}
function doGet(e) { return Arch.libDoGet(ctx_(), e); }
function doPost(e) { return Arch.libDoPost(ctx_(), e); }
function api(fn, token, args) { return Arch.libApi(ctx_(), fn, token, args); }
function autoBackup() { Arch.libAutoBackup(ctx_()); }
