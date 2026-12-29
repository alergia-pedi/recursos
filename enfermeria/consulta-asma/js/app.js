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

  window.APP_LANGUAGE = language;
  applyLanguage(language);
  installDynamicQuestionnaireTranslation(language);
  initializeDates();


  // Tradueix només els textos visibles que ACT i TAI creen dinàmicament.
  // No modifica valors de resposta, puntuacions ni condicions de càlcul.
  function installDynamicQuestionnaireTranslation(selectedLanguage) {
    if (selectedLanguage !== 'ca') return;
    const dictionary = window.DYNAMIC_TRANSLATIONS?.ca || {};
    const normalize = (value) => value.replace(/\s+/g, ' ').trim();

   
function translateTextNode(node) {
    const original = normalize(node.nodeValue || '');
    if (!original) return;

    if (dictionary[original]) {
        const translated = dictionary[original];

        // Evita modificar el nodo si la traducción es idéntica.
        if (translated !== original) {
            const rawText = node.nodeValue.trim();
            node.nodeValue = node.nodeValue.replace(rawText, translated);
        }
        return;
    }

    let match = original.match(/^(\d+) de (\d+)$/);
    if (match) {
        node.nodeValue = node.nodeValue.replace(original, `${match[1]} de ${match[2]}`);
        return;
    }

    match = original.match(/^(\d+)\/(\d+) contestados$/);
    if (match) {
        node.nodeValue = node.nodeValue.replace(original, `${match[1]}/${match[2]} respostes`);
        return;
    }

    match = original.match(/^(\d+)\/(\d+) preguntas contestadas$/);
    if (match) {
        node.nodeValue = node.nodeValue.replace(original, `${match[1]}/${match[2]} preguntes respostes`);
    }
}

    function translateTree(root) {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node; while ((node = walker.nextNode())) translateTextNode(node);
    }

    const containers = ['actContainer', 'taiContainer'];
    containers.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;
      translateTree(element);
      const observer = new MutationObserver((records) => {
        records.forEach((record) => {
          if (record.type === 'characterData') translateTextNode(record.target);
          record.addedNodes?.forEach((node) => {
            if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
            else if (node.nodeType === Node.ELEMENT_NODE) translateTree(node);
          });
        });
      });
      observer.observe(element, { childList: true, subtree: true, characterData: true });
    });
  }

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
