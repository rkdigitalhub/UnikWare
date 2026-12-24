/* Apply saved or system theme before first paint (load synchronously in <head>). */
try {
  var t = localStorage.getItem('uw-theme');
  if (t) {
    document.documentElement.setAttribute('data-theme', t);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
} catch (e) {}
