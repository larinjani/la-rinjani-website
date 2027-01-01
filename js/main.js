// Mobile navigation
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');

    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation' : 'Open navigation'
    );
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

// Language switching
const languageButtons = document.querySelectorAll('.language-button');
const translatableElements = document.querySelectorAll('[data-en][data-id]');

function setLanguage(language) {
  const selectedLanguage = language === 'id' ? 'id' : 'en';

  document.documentElement.lang = selectedLanguage;

  translatableElements.forEach((element) => {
    const translation = element.dataset[selectedLanguage];

    if (translation !== undefined) {
      element.innerHTML = translation;
    }
  });

  languageButtons.forEach((button) => {
    const isActive = button.dataset.language === selectedLanguage;

    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
}

languageButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setLanguage(button.dataset.language);
  });
});

setLanguage('en');

// Automatic copyright year
const year = document.querySelector('#year');

if (year) {
  year.textContent = new Date().getFullYear();
}
