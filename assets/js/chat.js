/* Chatbot (n8n) als schwebendes Fenster unten rechts.
   Der n8n-Chat-Code liegt lokal unter assets/vendor/n8n-chat/ (kein CDN). Nachrichten gehen an den n8n-Webhook. */
import { createChat } from '../vendor/n8n-chat/chat.bundle.es.js';

var css = document.createElement('link');
css.rel = 'stylesheet';
css.href = new URL('../vendor/n8n-chat/style.css', import.meta.url).href;
document.head.appendChild(css);

createChat({
  webhookUrl: 'https://ki-bta.app.n8n.cloud/webhook/054f2f0e-0e01-4713-adc9-37a3942cf0ae/chat',
  mode: 'window',
  showWelcomeScreen: false,
  loadPreviousSession: false,
  defaultLanguage: 'en',
  initialMessages: ['Hallo! Wie kann ich helfen?'],
  i18n: {
    en: {
      title: 'Chat',
      subtitle: '',
      footer: '',
      getStarted: 'Neue Unterhaltung',
      inputPlaceholder: 'Nachricht eingeben …',
      closeButtonTooltip: 'Schließen'
    }
  }
});
