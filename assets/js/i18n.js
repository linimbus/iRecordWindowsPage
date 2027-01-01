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
      "hero.desc": "A tiny tray app with a native capture engine for full-screen, region and window recording — MP4, MKV, MOV, WebM and GIF, with global hotkeys, audio, click highlight effects, configurable border colour, selectable OCR text, a local MCP server for AI agents, automatic updates and a headless CLI.",
      "hero.cta.download": "Download for Windows",

      "features.kicker": "Features",
      "features.title": "Everything you need. Nothing you don't.",
      "features.desc": "Built for quick captures: start from the tray or a hotkey, stop when you're done, and get a clean file in the folder you chose.",

      "f1.title": "Record every scenario",
      "f1.desc": "Full screen, all screens, a dragged region or one window. A configurable countdown, pause/resume, and one MP4 per monitor for all-screen recordings.",
      "f2.title": "A frame that keeps up",
      "f2.desc": "The capture frame stays visible through the countdown and follows a recorded window while it moves or resizes. Pick from eight preset colours or any custom colour (default #FF2222); the same colour applies to the countdown frame and CLI recording.",
      "f3.title": "Panel your way",
      "f3.desc": "Switch the tray panel between a horizontal row and a vertical column. Both snap magnetically to screen edges and the taskbar.",
      "f4.title": "Seven screenshot modes",
      "f4.desc": "Full screen, all screens, region, multi-region, window, scrolling window and scrolling region. Stop scrolling with Space or Esc and keep what was captured.",
      "f5.title": "An editor built for big images",
      "f5.desc": "Plain and dashed lines, single and double arrows, cross and check marks, four-edge crop with undo, and movable image regions that leave white behind — plus a redesigned toolbar with 3 × 2 swatches, stacked text controls and smooth wide-range zoom. Pin the window on top and hide the toolbar with one click; it is hidden by default.",
      "f6.title": "Timed captures, any image",
      "f6.desc": "Timed screenshots count down and repeat (10 shots by default). Open the editor empty and load any PNG, JPEG, WebP or TIFF image.",
      "f7.title": "Headless CLI",
      "f7.desc": "iRecord-cli.exe records or captures screenshots with no UI and returns JSON. Synchronous, script-friendly and designed for LLM tool calls.",
      "f8.title": "Five output formats",
      "f8.desc": "Native MP4 without FFmpeg through the built-in Media Foundation encoder, fast MKV / MOV stream copy, and WebM / GIF when optional FFmpeg is configured.",
      "f9.title": "Automatic updates, eight languages",
      "f9.desc": "Checks GitHub Releases through the official REST API, shows an upward arrow on the tray icon and an update button in the menu, then downloads, replaces and restarts. English, Simplified and Traditional Chinese, Japanese, Korean, German, French and Spanish are included.",
      "f10.title": "MCP server for AI agents",
      "f10.desc": "Start a local Streamable HTTP MCP server from Settings, off by default. Seven tools — list_screens, screenshot and record_start / pause / resume / status / stop — cover every display, with asynchronous recording, optional Bearer authentication, loopback or LAN binding, per-page IP choices and an in-app service guide.",
      "f11.title": "OCR text you can select and copy",
      "f11.desc": "Recognise text with any OpenAI-compatible vision OCR engine. Result boxes appear as transparent outlines over the image; click, drag or press Ctrl+A to select and the text lands in the clipboard automatically. Results are cached while the editor is open and re-appear instantly the next time.",
      "f12.title": "Settings that stay out of the way",
      "f12.desc": "A left-hand tab bar splits Settings into General, Recording, Screenshot, MCP server and Output & tools pages, with recording and screenshot hotkeys edited inline. The tray menu tucks recordings and screenshots into submenus, and Check for updates is always one click away.",

      "shots.kicker": "Screenshots",
      "shots.title": "Small panels, serious tools",
      "shots.desc": "Click any screenshot to view it at full size.",

      "shot.settings.tag": "Settings",
      "shot.settings.title": "Tune it once",
      "shot.settings.desc": "Left-hand tabs for General, Recording, Screenshot, MCP server and Output & tools, each with aligned controls. Language, panel layout and snapping, format, quality, audio, separate audio file export, microphone quality and noise reduction, border colour, inline hotkeys, opacity, output folder, OCR engines and FFmpeg.",
      "shot.editor.tag": "Editor",
      "shot.editor.title": "Annotate in seconds",
      "shot.editor.desc": "Pin the window on top, hide the toolbar with one click, then annotate with shapes, arrows, plain and dashed lines, double arrows, cross and check marks, text, numbered steps, mosaics, eraser, four-edge crop, region move, custom colour swatches, OCR text boxes, a vertical scrollbar for tall images and smooth zoom — with unlimited undo.",
      "shot.mcp.tag": "MCP server",
      "shot.mcp.title": "Automation-ready",
      "shot.mcp.desc": "Start or stop the local MCP server, choose auto-start and authentication, bind to loopback, all interfaces or any of this machine's IPv4 / IPv6 addresses, pick a port and generate a Bearer key in one click.",
      "shot.mcphelp.tag": "Service guide",
      "shot.mcphelp.title": "Know every tool",
      "shot.mcphelp.desc": "The built-in service guide shows the live endpoint, transport, authentication state and all seven tools with their parameters and descriptions.",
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
      "cli.p2": "Choose full screen, region or window; set duration, FPS, format, audio, mouse mode and border colour per run.",
      "cli.p3": "Exit codes: 0 success, 1 recording failed, 2 bad arguments.",
      "cli.p4": "Use --result-file when stdout cannot be captured.",

      "dl.kicker": "Download",
      "dl.title": "Download iRecord",
      "dl.desc": "Framework-dependent single-file build for x86 and x64, with the native capture engine embedded. Unzip, run iRecord.exe, and let automatic updates keep it current.",
      "dl.cta": "Download the latest release",
      "dl.req.title": "Requirements",
      "dl.req1": "Windows 10 2004+ or Windows 11, x86 / x64",
      "dl.req2": ".NET 10 Desktop Runtime (matching architecture)",
      "dl.req3": "Visual C++ 2015–2022 Redistributable (matching architecture)",
      "dl.req4": "FFmpeg only for MKV / MOV / WebM / GIF",

      "footer.note": "Built with iRecord's native Windows Graphics Capture engine, Media Foundation and optional FFmpeg. Requires an unlocked, interactive Windows desktop."
    },

    zh: {
      "nav.features": "功能",
      "nav.screenshots": "截图",
      "nav.cli": "命令行",
      "nav.download": "下载",

      "hero.badge": "免费 · 原生 · Windows",
      "hero.title": "录屏，<br><em>也可以很轻。</em>",
      "hero.desc": "一个极简的 Windows 托盘工具：自研原生引擎录制、7 种截图模式、大图编辑器、可选中复制的 OCR 文字框、本机 MCP 服务与无头命令行，支持 MP4、MKV、MOV、WebM 与 GIF，内置全局快捷键、音频、鼠标点击高亮、可配置录制边框颜色、自动更新和 8 种语言。",
      "hero.cta.download": "下载 Windows 版",

      "features.kicker": "功能",
      "features.title": "需要的都有，多余的不要。",
      "features.desc": "为快速捕捉而设计：从托盘或快捷键开始，录完即停，文件直接保存到你指定的文件夹。",

      "f1.title": "各种场景都能录",
      "f1.desc": "全屏、所有屏幕、框选区域或指定窗口；可配置倒计时、暂停/继续，多屏录制每个显示器单独输出 MP4。",
      "f2.title": "录制外框始终跟得上",
      "f2.desc": "捕获外框在倒计时期间持续显示，窗口录制时随窗口移动和缩放同步跟随。可从 8 个预设色块或任意自定义颜色中选择（默认 #FF2222），同时用于倒计时外框与无头 CLI 录制。",
      "f3.title": "面板随你摆放",
      "f3.desc": "控制面板可在横向单行与纵向单列间切换，两种布局都支持吸附到显示器边缘和任务栏。",
      "f4.title": "7 种截图模式",
      "f4.desc": "全屏、多屏、区域、多区域、窗口、滚动窗口和区域滚动；滚动中按 Space 或 Esc 提前停止，已截取部分仍会拼接保存。",
      "f5.title": "为超大图片打造的编辑器",
      "f5.desc": "新增直线/虚线、单双向箭头、叉号与对勾，支持四边手柄裁剪与移动图片区域（源位置留白），均可撤销；色块三排两列，字体/样式/字号三行等宽，超长/超大图片支持流畅宽范围缩放与纵向滚动条。窗口标题栏最左侧为图钉按钮可置顶，最小化旁为工具栏显隐按钮（默认隐藏）。",
      "f6.title": "定时截图与任意图片",
      "f6.desc": "定时截图倒计时后循环截取（默认 10 次）；也可打开空白编辑器，载入任意 PNG、JPEG、WebP 或 TIFF 图片。",
      "f7.title": "无头命令行",
      "f7.desc": "iRecord-cli.exe 无界面录制或截图并返回 JSON，同步阻塞、易脚本化，专为大模型工具调用设计。",
      "f8.title": "五种输出格式",
      "f8.desc": "MP4 由内置 Media Foundation 编码器原生输出，无需 FFmpeg；MKV / MOV 流复制快速封装；配置可选 FFmpeg 后支持 WebM / GIF。",
      "f9.title": "自动更新与 8 种语言",
      "f9.desc": "通过 GitHub 官方 REST API 检查 Releases 最新版本，发现更新时在托盘图标右侧显示向上箭头并在菜单顶部提供更新按钮，点击后自动下载、替换文件并重启；内置 English、简体中文、繁體中文、日本語、한국어、Deutsch、Français、Español 8 种语言。",
      "f10.title": "面向 AI 代理的 MCP 服务",
      "f10.desc": "在设置中启动本机 Streamable HTTP MCP 服务（默认关闭）：list_screens、screenshot、record_start / pause / resume / status / stop 七个工具覆盖多显示器，录制异步执行，可选 Bearer 认证，支持回环、全部网卡或本机实际 IPv4 / IPv6 地址绑定，并内置服务说明。",
      "f11.title": "可选中复制的 OCR 文字",
      "f11.desc": "使用任意兼容 OpenAI 的视觉 OCR 引擎识别文字，识别结果在图片上以透明外框显示；单击、拖动或 Ctrl+A 选择后自动复制到剪贴板。同一图片的识别结果在编辑器打开期间缓存，再次点击 OCR 即时恢复。",
      "f12.title": "不挡路的设置与托盘",
      "f12.desc": "设置界面左侧为常规设置、录制设置、截图设置、MCP 服务、输出与工具纵向选项卡，录制与截图快捷键直接在对应页内修改；托盘菜单把录制与截图归入二级菜单，并随时可点击「检查更新」。",

      "shots.kicker": "截图",
      "shots.title": "小面板，真工具",
      "shots.desc": "点击任意截图可查看大图。",

      "shot.settings.tag": "设置",
      "shot.settings.title": "一次调好",
      "shot.settings.desc": "左侧为常规设置、录制设置、截图设置、MCP 服务、输出与工具选项卡，各输入框宽度对齐；涵盖语言、面板布局与吸附、格式、画质、音频、独立音频文件导出、麦克风质量与降噪、录制边框颜色、页内快捷键、透明度、输出目录、OCR 引擎与 FFmpeg。",
      "shot.editor.tag": "编辑器",
      "shot.editor.title": "秒级标注",
      "shot.editor.desc": "窗口可置顶、工具栏可一键隐藏，支持形状、箭头、直线/虚线、双向箭头、叉号/对勾、文字、编号、马赛克、橡皮擦、四边裁剪、移动图片区域、自定义色块、OCR 文字框、超长图片纵向滚动条与流畅缩放，撤销不设上限。",
      "shot.mcp.tag": "MCP 服务",
      "shot.mcp.title": "为自动化而生",
      "shot.mcp.desc": "启动或停止本机 MCP 服务，设置自动启动与认证，绑定回环、全部网卡或本机实际 IPv4 / IPv6 地址并指定端口，一键生成 Bearer 密钥。",
      "shot.mcphelp.tag": "服务说明",
      "shot.mcphelp.title": "接口一目了然",
      "shot.mcphelp.desc": "内置服务说明窗口展示当前接口地址、传输协议、认证状态以及全部七个工具的功能与参数说明。",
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
      "cli.p2": "每次运行可指定全屏、区域或窗口，以及时长、帧率、格式、音频、鼠标模式与边框颜色。",
      "cli.p3": "退出码：0 成功，1 录制失败，2 参数错误。",
      "cli.p4": "无法捕获 stdout 时使用 --result-file。",

      "dl.kicker": "下载",
      "dl.title": "下载 iRecord",
      "dl.desc": "提供 x86 与 x64 的框架依赖单文件构建，原生采集引擎已内嵌。解压后直接运行 iRecord.exe 即可；内置自动更新保持版本最新。",
      "dl.cta": "下载最新版本",
      "dl.req.title": "环境要求",
      "dl.req1": "Windows 10 2004+ 或 Windows 11，x86 / x64",
      "dl.req2": ".NET 10 桌面运行时（与系统架构一致）",
      "dl.req3": "Visual C++ 2015–2022 运行库（与系统架构一致）",
      "dl.req4": "MKV / MOV / WebM / GIF 需要 FFmpeg",

      "footer.note": "使用自研原生 Windows Graphics Capture 引擎、Media Foundation 与可选 FFmpeg 构建。需要已登录且未锁屏的交互式 Windows 桌面。"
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
