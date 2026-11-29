/* iRecord landing page — English / Chinese copy. Default language: English. */
(function () {
  "use strict";

  var copy = {
    en: {
      "nav.features": "Features",
      "nav.screenshots": "Screenshots",
      "nav.cli": "CLI",
      "nav.download": "Download",

      "hero.badge": "Free · Native · Windows",
      "hero.title": "Screen recording,<br><em>without the clutter.</em>",
      "hero.desc": "A tiny tray app for full-screen, region and window recording — MP4, MKV, MOV, WebM and GIF, with global hotkeys, audio, mouse effects and a headless CLI for automation.",
      "hero.cta.download": "Download for Windows",
      "hero.cta.source": "View source",

      "features.kicker": "Features",
      "features.title": "Everything you need. Nothing you don't.",
      "features.desc": "Built for quick captures: start from the tray or a hotkey, stop when you're done, and get a clean file in the folder you chose.",

      "f1.title": "Three capture scopes",
      "f1.desc": "Record the full screen, drag a region, or pick a window. With multiple monitors, a red frame follows the mouse so you always know what gets captured.",
      "f2.title": "Global hotkeys",
      "f2.desc": "Start, stop and pause from anywhere with F9 / F10 / F11. Screenshot and panel shortcuts are configurable in Settings.",
      "f3.title": "Audio & mouse effects",
      "f3.desc": "Mix system sound with your microphone, show the pointer, or highlight left and right clicks with colored ripples.",
      "f4.title": "Headless CLI",
      "f4.desc": "iRecord-cli.exe records with no UI and returns JSON. Synchronous, script-friendly, and designed for LLM tool calls.",
      "f5.title": "Screenshots & editor",
      "f5.desc": "Region, multi-region, window and scrolling long screenshots. Annotate with shapes, text, numbers, mosaics, freehand drawing, OCR and resizing.",
      "f6.title": "Eight languages",
      "f6.desc": "English, Simplified and Traditional Chinese, Japanese, Korean, German, French and Spanish — with a pause that keeps audio and video in sync.",

      "shots.kicker": "Screenshots",
      "shots.title": "Small panels, serious tools",
      "shots.desc": "Click any screenshot to view it at full size.",

      "shot.settings.tag": "Settings",
      "shot.settings.title": "Tune it once",
      "shot.settings.desc": "Language, format, quality, frame rate, audio, hotkeys, opacity, output folder and FFmpeg path.",
      "shot.editor.tag": "Editor",
      "shot.editor.title": "Annotate in seconds",
      "shot.editor.desc": "Shapes, arrows, text, numbered steps, mosaics, freehand drawing, zoom, resize and OCR — with unlimited undo.",
      "shot.panel.tag": "Panel",
      "shot.panel.title": "One click away",
      "shot.panel.desc": "Pin, screenshot and record actions grouped in a compact bar that stays out of your way.",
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
      "cli.more": "Read the CLI guide",

      "dl.kicker": "Download",
      "dl.title": "Get iRecord 1.5.4",
      "dl.desc": "Framework-dependent, single-file build. Unzip, keep ScreenRecorderLib.dll next to the executables, and run iRecord.exe.",
      "dl.cta": "Download the latest release",
      "dl.source": "Source code",
      "dl.req.title": "Requirements",
      "dl.req1": "Windows 10 2004+ or Windows 11, x64",
      "dl.req2": ".NET 10 Desktop Runtime",
      "dl.req3": "Visual C++ 2015–2022 Redistributable (x64)",
      "dl.req4": "FFmpeg only for MKV / MOV / WebM / GIF",

      "footer.note": "Built with ScreenRecorderLib and FFmpeg. Requires an unlocked, interactive Windows desktop.",
      "footer.releases": "Releases",
      "footer.docs": "Docs"
    },

    zh: {
      "nav.features": "功能",
      "nav.screenshots": "截图",
      "nav.cli": "命令行",
      "nav.download": "下载",

      "hero.badge": "免费 · 原生 · Windows",
      "hero.title": "录屏，<br><em>也可以很轻。</em>",
      "hero.desc": "一个极简的 Windows 托盘录屏工具：全屏、区域、窗口录制，支持 MP4、MKV、MOV、WebM 和 GIF，内置全局快捷键、音频、鼠标效果，并提供面向自动化的无头命令行。",
      "hero.cta.download": "下载 Windows 版",
      "hero.cta.source": "查看源码",

      "features.kicker": "功能",
      "features.title": "需要的都有，多余的不要。",
      "features.desc": "为快速捕捉而设计：从托盘或快捷键开始，录完即停，文件直接保存到你指定的文件夹。",

      "f1.title": "三种录制范围",
      "f1.desc": "全屏、拖动框选区域，或选择指定窗口。多显示器时红色选框跟随鼠标，录制范围一目了然。",
      "f2.title": "全局快捷键",
      "f2.desc": "F9 / F10 / F11 随时开始、停止、暂停。截图与面板快捷键均可在设置中自定义。",
      "f3.title": "音频与鼠标效果",
      "f3.desc": "系统声音与麦克风自由混音；显示指针，或用彩色涟漪高亮左右键点击。",
      "f4.title": "无头命令行",
      "f4.desc": "iRecord-cli.exe 无界面录制并返回 JSON，同步阻塞、易脚本化，专为大模型工具调用设计。",
      "f5.title": "截图与编辑器",
      "f5.desc": "区域、多区域、窗口与滚动长截图；形状、文字、编号、马赛克、自由绘制、OCR 与尺寸调整一应俱全。",
      "f6.title": "八种语言",
      "f6.desc": "English、简体中文、繁體中文、日本語、한국어、Deutsch、Français、Español；暂停时音画保持同步。",

      "shots.kicker": "截图",
      "shots.title": "小面板，真工具",
      "shots.desc": "点击任意截图可查看大图。",

      "shot.settings.tag": "设置",
      "shot.settings.title": "一次调好",
      "shot.settings.desc": "语言、格式、画质、帧率、音频、快捷键、透明度、输出目录与 FFmpeg 路径。",
      "shot.editor.tag": "编辑器",
      "shot.editor.title": "秒级标注",
      "shot.editor.desc": "形状、箭头、文字、编号、马赛克、自由绘制、缩放、尺寸调整与 OCR，撤销不设上限。",
      "shot.panel.tag": "控制面板",
      "shot.panel.title": "一键即达",
      "shot.panel.desc": "置顶、截图与录制操作集中在一条紧凑面板上，不挡视线。",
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
      "cli.more": "阅读命令行文档",

      "dl.kicker": "下载",
      "dl.title": "获取 iRecord 1.5.4",
      "dl.desc": "框架依赖的单文件构建。解压后保持 ScreenRecorderLib.dll 与可执行文件同目录，运行 iRecord.exe 即可。",
      "dl.cta": "下载最新版本",
      "dl.source": "源代码",
      "dl.req.title": "环境要求",
      "dl.req1": "Windows 10 2004+ 或 Windows 11，x64",
      "dl.req2": ".NET 10 桌面运行时",
      "dl.req3": "Visual C++ 2015–2022 运行库（x64）",
      "dl.req4": "MKV / MOV / WebM / GIF 需要 FFmpeg",

      "footer.note": "基于 ScreenRecorderLib 与 FFmpeg 构建。需要已登录且未锁屏的交互式 Windows 桌面。",
      "footer.releases": "版本发布",
      "footer.docs": "文档"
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
