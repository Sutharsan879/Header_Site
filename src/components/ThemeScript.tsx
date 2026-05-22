export default function ThemeScript() {
  const script = `
(function () {
  try {
    document.documentElement.setAttribute('data-theme', 'light');
    var uiKey = 'headers-ui';
    var uiStored = localStorage.getItem(uiKey);
    var ui = uiStored === 'studio' || uiStored === 'industrial' || uiStored === 'aurora'
      ? uiStored
      : 'studio';
    document.documentElement.setAttribute('data-ui', ui);
    localStorage.removeItem('headers-theme');
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
    document.documentElement.setAttribute('data-ui', 'studio');
  }
})();
`;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
