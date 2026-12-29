document.addEventListener('DOMContentLoaded', () => {
  // El portal transmite el idioma elegido en la bienvenida mediante ?lang=ca|es.
  const params = new URLSearchParams(window.location.search);
  const requestedLanguage = params.get('lang');
  const language = requestedLanguage === 'ca' ? 'ca' : 'es';

  function applyLanguage(selectedLanguage) {
    const dictionary = window.APP_TRANSLATIONS[selectedLanguage] || window.APP_TRANSLATIONS.es;
    document.documentElement.lang = selectedLanguage;
    document.title = dictionary.appTitle;

    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      if (dictionary[key]) element.textContent = dictionary[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
      const key = element.dataset.i18nPlaceholder;
      if (dictionary[key]) element.placeholder = dictionary[key];
    });
  }

  applyLanguage(language);
  initializeDates();

  function initializeDates() {
    const now = new Date();
    const dateText = document.getElementById('currentDate');
    const visitDate = document.getElementById('visitDate');
    dateText.textContent = now.toLocaleDateString(language === 'ca' ? 'ca-ES' : 'es-ES');
    // Fecha local: evita el posible desfase de día asociado a toISOString() en UTC.
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    visitDate.value = localDate;
  }
});
