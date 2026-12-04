// Zen Browser prefs, copied into every Zen profile by
// run_onchange_after_install-zen-prefs.sh. user.js wins over prefs.js at each
// start: a pref set here can still be changed in the UI, but comes back on the
// next launch. Change it here, then `chezmoi apply`.
// Defaults of this Zen version: unzip -p /opt/zen/browser/omni.ja defaults/preferences/firefox.js

// --- Choices already made in the UI --------------------------------------
user_pref("zen.welcome-screen.seen", true);
user_pref("zen.view.compact.enable-at-startup", true);
user_pref("zen.view.compact.hide-toolbar", true);
user_pref("browser.theme.toolbar-theme", 0);                     // 0 dark, 1 light, 2 system
user_pref("layout.css.prefers-color-scheme.content-override", 0); // sites in dark mode too
user_pref("intl.accept_languages", "fr,en");
user_pref("privacy.clearOnShutdown_v2.formdata", true);

// Mod "Audio Indicator Enhanced" (installed from the Zen mod store)
user_pref("zen.mods.AudioIndicatorEnhanced.audioWave.enabled", false);
user_pref("zen.mods.AudioIndicatorEnhanced.audioWave.opacity", "0.2");
user_pref("zen.mods.AudioIndicatorEnhanced.audioWave.colorPlaying", "-moz-dialogtext");
user_pref("zen.mods.AudioIndicatorEnhanced.audioWave.colorMuted", "color-mix(in srgb, -moz-dialogtext 50%, rgb(129, 0, 0) 50%)");
user_pref("zen.mods.AudioIndicatorEnhanced.bigEssentialIcons.enabled", false);
user_pref("zen.mods.AudioIndicatorEnhanced.hoverScaleAnimationEnabled", true);
user_pref("zen.mods.AudioIndicatorEnhanced.returnOldIcons", true);
user_pref("zen.mods.AudioIndicatorEnhanced.reverseAudioIcons", false);

// Extensions dropped into <profile>/extensions by the chezmoi script (from
// .zen/extensions.txt) start enabled, without the "added by another program"
// prompt. 15 (default) = disabled until confirmed, for every scope.
user_pref("extensions.autoDisableScopes", 0);

// --- Tweaks ---------------------------------------------------------------
// Load chrome/userChrome.css and chrome/userContent.css (shipped alongside).
user_pref("toolkit.legacyUserProfileCustomizations.stylesheets", true);
user_pref("browser.aboutConfig.showWarning", false);
// File dialogs through xdg-desktop-portal (gnome/gtk on niri) instead of GTK's own.
user_pref("widget.use-xdg-desktop-portal.file-picker", 1);
// Middle click scrolls, as on Windows (off by default on Linux).
user_pref("general.autoScroll", true);
// No "Zen" splash watermark while a window starts.
user_pref("zen.watermark.enabled", false);

// Look: BatleHub (colours in chrome/userChrome.css and userContent.css).
// Translucent window (niri shows the wallpaper through) with a glass sidebar.
user_pref("zen.widget.linux.transparency", true);
user_pref("zen.theme.acrylic-sidebar", true);
// Accent pinned to Signal Crimson rather than taken from GTK, and the window
// always dark: the BatleHub palette is dark-only.
user_pref("zen.theme.use-system-colors", false);
user_pref("zen.theme.accent-color", "#ff343d");
user_pref("zen.view.window.scheme", 0); // 0 dark, 1 light, 2 follow system
user_pref("zen.theme.content-element-separation", 4); // default 8 px
// Unload background tabs when memory runs low.
user_pref("browser.tabs.unloadOnLowMemory", true);

// --- Extension grid --------------------------------------------------------
// Pinned extensions leave the URL bar for the grid of pills under it
// (#zen-overflow-extensions-list) as soon as their icons take more than this
// share of the URL bar width: 0 = always the grid. Styled in userChrome.css.
user_pref("zen.view.overflow-webext-toolbar-threshold", 0);
// Toolbar layout, frozen so that every machine pins the same extensions:
// Bitwarden, Refined GitHub, Antidote in the grid (ids: extensions.txt, with
// non-alphanumerics as "_" and "-browser-action" appended). Moving buttons
// in the UI lasts until the next start; to keep a change, copy the new
// browser.uiCustomization.state from about:config here.
user_pref("browser.uiCustomization.state", "{\"placements\":{\"widget-overflow-fixed-list\":[],\"unified-extensions-area\":[],\"nav-bar\":[\"back-button\",\"forward-button\",\"stop-reload-button\",\"customizableui-special-spring1\",\"vertical-spacer\",\"urlbar-container\",\"customizableui-special-spring2\",\"unified-extensions-button\",\"_446900e4-71c2-419f-a6a7-df9c091e268b_-browser-action\",\"_a4c4eda4-fb84-4a84-b4a1-f7c1cbf2a1ad_-browser-action\",\"antidote_uni11_firefox_druide_com-browser-action\",\"reset-pbm-toolbar-button\"],\"toolbar-menubar\":[\"menubar-items\"],\"TabsToolbar\":[\"tabbrowser-tabs\",\"smartwindow-group-tabs-button\",\"ai-window-toggle\",\"zen-media-controls-toolbar\",\"customizableui-special-spring3\"],\"vertical-tabs\":[],\"PersonalToolbar\":[\"import-button\",\"personal-bookmarks\"],\"zen-sidebar-top-buttons\":[\"zen-toggle-compact-mode\"],\"zen-sidebar-foot-buttons\":[\"zen-library-button\",\"zen-workspaces-button\",\"zen-create-new-button\"]},\"seen\":[\"developer-button\",\"screenshot-button\",\"antidote_uni11_firefox_druide_com-browser-action\",\"_446900e4-71c2-419f-a6a7-df9c091e268b_-browser-action\",\"_a4c4eda4-fb84-4a84-b4a1-f7c1cbf2a1ad_-browser-action\",\"ai-window-toggle\",\"smartwindow-group-tabs-button\"],\"dirtyAreaCache\":[\"nav-bar\",\"vertical-tabs\",\"zen-sidebar-foot-buttons\",\"PersonalToolbar\",\"toolbar-menubar\",\"TabsToolbar\",\"zen-sidebar-top-buttons\",\"unified-extensions-area\"],\"currentVersion\":28,\"newElementCount\":3}");

// --- Tried and not kept: uncomment, `chezmoi apply`, restart Zen ----------
// Tabs on the right side.
// user_pref("zen.tabs.vertical.right-side", true);
// Reopen each workspace where it was left.
// user_pref("zen.workspaces.continue-where-left-off", true);
// No AI chatbot sidebar / link previews.
// user_pref("browser.ml.chat.enabled", false);
// user_pref("browser.ml.linkPreview.enabled", false);
