/* iRecord landing page — English / Chinese copy. Default language: English. */
(function () {
  "use strict";

  var copy = {
    en: {
      "nav.features": "Features",
      "nav.screenshots": "Screenshots",
      "nav.cli": "CLI",
      "nav.download": "Download",
      "nav.changelog": "Changelog",

      "hero.badge": "Free · Native · Windows",
      "hero.title": "Screen recording,<br><em>without the clutter.</em>",
      "hero.desc": "A tiny tray app for recording, seven screenshot modes, a large-image editor and a headless CLI — MP4, MKV, MOV, WebM and GIF, with global hotkeys, audio, mouse effects and eight languages.",
      "hero.cta.download": "Download for Windows",

      "features.kicker": "Features",
      "features.title": "Everything you need. Nothing you don't.",
      "features.desc": "Built for quick captures: start from the tray or a hotkey, stop when you're done, and get a clean file in the folder you chose.",

      "f1.title": "Record every scenario",
      "f1.desc": "Full screen, all screens, a dragged region or one window. A 3-second countdown, pause/resume, and one MP4 per monitor for all-screen recordings.",
      "f2.title": "A frame that keeps up",
      "f2.desc": "The red capture frame stays visible through the countdown and follows a recorded window while it moves or resizes.",
      "f3.title": "Panel your way",
      "f3.desc": "Switch the tray panel between a horizontal row and a vertical column. Both snap magnetically to screen edges and the taskbar.",
      "f4.title": "Seven screenshot modes",
      "f4.desc": "Full screen, all screens, region, multi-region, window, scrolling window and scrolling region. Stop scrolling with Space or Esc and keep what was captured.",
      "f5.title": "An editor built for big images",
      "f5.desc": "Eraser in three sizes, six square colour swatches with custom colours, OCR, resize and smooth wide-range zoom for very large or very long screenshots.",
      "f6.title": "Timed captures, any image",
      "f6.desc": "Timed screenshots count down and repeat (10 shots by default). Open the editor empty and load any PNG, JPEG, WebP or TIFF image.",
      "f7.title": "Headless CLI",
      "f7.desc": "iRecord-cli.exe records or captures screenshots with no UI and returns JSON. Synchronous, script-friendly and designed for LLM tool calls.",
      "f8.title": "Five output formats",
      "f8.desc": "Native MP4 without FFmpeg, fast MKV / MOV stream copy, and WebM / GIF when optional FFmpeg is configured.",
      "f9.title": "Eight languages, open source",
      "f9.desc": "English, Simplified and Traditional Chinese, Japanese, Korean, German, French and Spanish. About lists every third-party licence.",

      "shots.kicker": "Screenshots",
      "shots.title": "Small panels, serious tools",
      "shots.desc": "Click any screenshot to view it at full size.",

      "shot.settings.tag": "Settings",
      "shot.settings.title": "Tune it once",
      "shot.settings.desc": "Language, panel layout and snapping, recording countdown, format, quality, audio, hotkeys, opacity, output folder and FFmpeg.",
      "shot.editor.tag": "Editor",
      "shot.editor.title": "Annotate in seconds",
      "shot.editor.desc": "Shapes, arrows, text, numbered steps, mosaics, eraser, six colour swatches, OCR and smooth zoom for very large images — with unlimited undo.",
      "shot.panel.tag": "Panel",
      "shot.panel.title": "One click away",
      "shot.panel.desc": "Horizontal or vertical, with magnetic snapping to screen edges and the taskbar. Pin, screenshot and record actions stay out of your way.",
      "shot.bar.tag": "Recording bar",
      "shot.bar.title": "Live feedback",
      "shot.bar.desc": "Elapsed time, five-cell system and mic levels, pause, stop and hide — excluded from the recording.",

      "fmt.kicker": "Output",
      "fmt.title": "One recording, five formats",
      "fmt.desc": "MP4 is produced natively with hardware encoding. Other containers are converted with FFmpeg only when you need them.",
      "fmt.mp4": "Native H.264 · no FFmpeg required",
      "fmt.remux": "H.264 stream copy · fast",
      "fmt.transcode": "VP9 + Opus / GIF via FFmpeg",

      "cli.kicker": "Automation",
      "cli.title": "Scriptable by design",
      "cli.desc": "iRecord-cli.exe blocks until the file is encoded, prints one JSON object with --json, and returns meaningful exit codes. It is built for CI jobs, batch capture and AI agents.",
      "cli.p1": "List monitors and capturable windows as JSON.",
      "cli.p2": "Choose full screen, region or window; set duration, FPS, format, audio and mouse mode per run.",
      "cli.p3": "Exit codes: 0 success, 1 recording failed, 2 bad arguments.",
      "cli.p4": "Use --result-file when stdout cannot be captured.",

      "dl.kicker": "Download",
      "dl.title": "Get iRecord 1.6.6",
      "dl.desc": "Framework-dependent single-file build for x86, x64 and ARM64. Unzip, keep ScreenRecorderLib.dll next to the executables, and run iRecord.exe.",
      "dl.cta": "Download the latest release",
      "dl.req.title": "Requirements",
      "dl.req1": "Windows 10 2004+ or Windows 11, x86 / x64 / ARM64",
      "dl.req2": ".NET 10 Desktop Runtime (matching architecture)",
      "dl.req3": "Visual C++ 2015–2022 Redistributable (matching architecture)",
      "dl.req4": "FFmpeg only for MKV / MOV / WebM / GIF",

      "log.kicker": "Changelog",
      "log.title": "Every 1.6.x release and commit",
      "log.desc": "The complete 1.6 line, from the all-screen recording release to the latest editor performance work.",
      "log.commits": "All commits in 1.6.x",
      "log.r166": "Large-image editor performance, wider zoom, vertical panel width fix, slower scrolling capture with stable stitching and Space/Esc stop.",
      "log.r165": "Continuous countdown frame, smooth window-move tracking, horizontal/vertical panel layouts with edge and taskbar snapping.",
      "log.r164": "Eraser, six customisable colour swatches, empty editor with any-image loading, 3 s countdown, open-source notices, x86/x64/ARM64 builds.",
      "log.r163": "CLI screenshot command, all-screens CLI recording, start with Windows, editor colour picker and timed screenshots.",
      "log.r161": "Per-mode recording hotkeys, seven configurable screenshot hotkeys, separate hotkey windows and a compact two-column settings layout.",
      "log.r160": "All-screen recording, full/all-screen screenshots, scrolling-region capture, a 3-button screenshot panel and unified icons.",

      "footer.note": "Built with ScreenRecorderLib and FFmpeg. Requires an unlocked, interactive Windows desktop."
    },

    zh: {
      "nav.features": "功能",
      "nav.screenshots": "截图",
      "nav.cli": "命令行",
      "nav.download": "下载",
      "nav.changelog": "更新记录",

      "hero.badge": "免费 · 原生 · Windows",
      "hero.title": "录屏，<br><em>也可以很轻。</em>",
      "hero.desc": "一个极简的 Windows 托盘工具：录制、7 种截图模式、大图编辑器和无头命令行，支持 MP4、MKV、MOV、WebM 与 GIF，内置全局快捷键、音频、鼠标效果和 8 种语言。",
      "hero.cta.download": "下载 Windows 版",

      "features.kicker": "功能",
      "features.title": "需要的都有，多余的不要。",
      "features.desc": "为快速捕捉而设计：从托盘或快捷键开始，录完即停，文件直接保存到你指定的文件夹。",

      "f1.title": "各种场景都能录",
      "f1.desc": "全屏、所有屏幕、框选区域或指定窗口；3 秒倒计时、暂停/继续，多屏录制每个显示器单独输出 MP4。",
      "f2.title": "红框始终跟得上",
      "f2.desc": "红色捕获框在倒计时期间持续显示，窗口录制时随窗口移动和缩放同步跟随。",
      "f3.title": "面板随你摆放",
      "f3.desc": "控制面板可在横向单行与纵向单列间切换，两种布局都支持吸附到显示器边缘和任务栏。",
      "f4.title": "7 种截图模式",
      "f4.desc": "全屏、多屏、区域、多区域、窗口、滚动窗口和区域滚动；滚动中按 Space 或 Esc 提前停止，已截取部分仍会拼接保存。",
      "f5.title": "为超大图片打造的编辑器",
      "f5.desc": "小/中/大三档橡皮擦、6 个可自定义的正方形色块、OCR、尺寸调整，以及超长/超大图片的流畅宽范围缩放。",
      "f6.title": "定时截图与任意图片",
      "f6.desc": "定时截图倒计时后循环截取（默认 10 次）；也可打开空白编辑器，载入任意 PNG、JPEG、WebP 或 TIFF 图片。",
      "f7.title": "无头命令行",
      "f7.desc": "iRecord-cli.exe 无界面录制或截图并返回 JSON，同步阻塞、易脚本化，专为大模型工具调用设计。",
      "f8.title": "五种输出格式",
      "f8.desc": "MP4 原生输出无需 FFmpeg；MKV / MOV 流复制快速封装；配置可选 FFmpeg 后支持 WebM / GIF。",
      "f9.title": "8 种语言与开源声明",
      "f9.desc": "English、简体中文、繁體中文、日本語、한국어、Deutsch、Français、Español；关于窗口列出全部第三方许可。",

      "shots.kicker": "截图",
      "shots.title": "小面板，真工具",
      "shots.desc": "点击任意截图可查看大图。",

      "shot.settings.tag": "设置",
      "shot.settings.title": "一次调好",
      "shot.settings.desc": "语言、面板布局与吸附、录制倒计时、格式、画质、音频、快捷键、透明度、输出目录与 FFmpeg。",
      "shot.editor.tag": "编辑器",
      "shot.editor.title": "秒级标注",
      "shot.editor.desc": "形状、箭头、文字、编号、马赛克、橡皮擦、6 个色块、OCR 与超大图片流畅缩放，撤销不设上限。",
      "shot.panel.tag": "控制面板",
      "shot.panel.title": "一键即达",
      "shot.panel.desc": "横向或纵向排列，靠近屏幕边缘和任务栏自动吸附；置顶、截图与录制操作不挡视线。",
      "shot.bar.tag": "录制控制条",
      "shot.bar.title": "实时反馈",
      "shot.bar.desc": "显示时长、五格系统/麦克风电平与暂停、停止、隐藏按钮，且不会出现在录制画面中。",

      "fmt.kicker": "输出",
      "fmt.title": "一次录制，五种格式",
      "fmt.desc": "MP4 由原生硬件编码直接生成，其他容器仅在需要时调用 FFmpeg 转换。",
      "fmt.mp4": "原生 H.264 · 无需 FFmpeg",
      "fmt.remux": "H.264 流复制 · 快速",
      "fmt.transcode": "VP9 + Opus / GIF，经 FFmpeg 转换",

      "cli.kicker": "自动化",
      "cli.title": "天生适合脚本",
      "cli.desc": "iRecord-cli.exe 会阻塞到编码完成，--json 只输出一个 JSON 对象，并返回明确的退出码。适合 CI、批量录制与 AI 代理调用。",
      "cli.p1": "以 JSON 列出显示器与可录制窗口。",
      "cli.p2": "每次运行可指定全屏、区域或窗口，以及时长、帧率、格式、音频与鼠标模式。",
      "cli.p3": "退出码：0 成功，1 录制失败，2 参数错误。",
      "cli.p4": "无法捕获 stdout 时使用 --result-file。",

      "dl.kicker": "下载",
      "dl.title": "获取 iRecord 1.6.6",
      "dl.desc": "提供 x86、x64 与 ARM64 的框架依赖单文件构建。解压后保持 ScreenRecorderLib.dll 与可执行文件同目录，运行 iRecord.exe 即可。",
      "dl.cta": "下载最新版本",
      "dl.req.title": "环境要求",
      "dl.req1": "Windows 10 2004+ 或 Windows 11，x86 / x64 / ARM64",
      "dl.req2": ".NET 10 桌面运行时（与系统架构一致）",
      "dl.req3": "Visual C++ 2015–2022 运行库（与系统架构一致）",
      "dl.req4": "MKV / MOV / WebM / GIF 需要 FFmpeg",

      "log.kicker": "更新记录",
      "log.title": "1.6.x 全部版本与提交",
      "log.desc": "从多屏录制到最新的大图编辑性能优化，完整记录 1.6 系列。",
      "log.commits": "1.6.x 全部提交",
      "log.r166": "大图编辑器性能与更宽缩放、纵向面板首次启动宽度修复、滚动截图降速与稳定拼接、Space/Esc 停止。",
      "log.r165": "倒计时红框连续显示、窗口移动/缩放平滑跟随、横向/纵向面板与边缘任务栏吸附。",
      "log.r164": "橡皮擦、6 个可自定义色块、空白编辑器载入任意图片、3 秒倒计时、开源声明、x86/x64/ARM64 三架构。",
      "log.r163": "命令行截图、多屏命令行录制、随系统启动、编辑器取色器与定时截图。",
      "log.r161": "录制快捷键按模式拆分、7 项截图快捷键、独立快捷键窗口与紧凑双列设置。",
      "log.r160": "多屏录制、全屏/多屏截图、区域滚动截图、3 按钮截图面板与统一图标。",

      "footer.note": "基于 ScreenRecorderLib 与 FFmpeg 构建。需要已登录且未锁屏的交互式 Windows 桌面。"
    }
  };

  var titles = {
    en: "iRecord — Minimal Windows screen recorder",
    zh: "iRecord — 极简的 Windows 录屏工具"
  };

  var storageKey = "irecord-lang";

  function apply(lang) {
    var table = copy[lang] || copy.en;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = table[el.getAttribute("data-i18n")];
      if (value != null) el.innerHTML = value;
    });

    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = titles[lang] || titles.en;

    document.querySelectorAll(".lang button").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    try { localStorage.setItem(storageKey, lang); } catch (e) { /* ignore */ }
  }

  document.querySelectorAll(".lang button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      apply(btn.getAttribute("data-lang"));
    });
  });

  var stored = null;
  try { stored = localStorage.getItem(storageKey); } catch (e) { /* ignore */ }

  apply(stored === "zh" ? "zh" : "en");
})();
