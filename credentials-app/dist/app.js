const overview = document.createElement('section');
overview.className = 'overview';
overview.hidden = true;
overview.setAttribute('aria-label', 'Credential overview');
overview.innerHTML = `
  <header>
    <div class="status"><span>1:07 <span class="silent">&#128263;</span></span><span class="signals"><span class="bars"><i></i><i></i><i></i><i></i></span><span class="wifi" aria-label="Wi-Fi">&#9684;</span><span class="battery">14</span></span></div>
    <nav>
      <button class="round close-overview" aria-label="Back to credentials"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 9 7 7 7-7"/></svg></button>
      <div class="heading"><h1 data-text="overviewTitle"></h1><p data-text="overviewSubtitle"></p></div>
      <button class="round overview-menu" aria-label="More options"><span aria-hidden="true">&#8226;&#8226;&#8226;</span></button>
    </nav>
  </header>
  <div class="overview-tabs" role="tablist" aria-label="Credential information">
    <button class="selected" role="tab" aria-selected="true" id="overview-tab" aria-controls="overview-content" data-text="overviewTab">Overview</button>
    <button role="tab" aria-selected="false" id="details-tab" aria-controls="details-content" data-text="detailsTab">Details</button>
  </div>
  <div id="overview-content" role="tabpanel" aria-labelledby="overview-tab">
    <dl class="identity-fields"><div><dt data-text="idNumberLabel">ID Number</dt><dd data-text="idNumber"></dd></div><div><dt data-text="dateOfBirthLabel">Date of Birth</dt><dd data-text="dateOfBirth"></dd></div><div><dt data-text="classLabel">Class</dt><dd data-text="credentialClass"></dd></div></dl>
    <section class="holder"><h2 data-text="holderName"></h2><p data-text="holderAddress"></p><span class="holder-badge" data-text="holderBadge"></span></section>
  </div>
  <div id="details-content" role="tabpanel" aria-labelledby="details-tab" hidden>
    <section class="detail-intro detail-section"><p class="detail-muted" data-text="detailsIntroLabel"></p><h2 data-text="detailsIntroTitle"></h2><p class="detail-body" data-text="detailsIntroBody"></p></section>
    <section class="detail-status detail-section"><p class="detail-green" data-text="detailsStatus"></p><h2 data-text="detailsStatusTitle"></h2><p class="detail-body" data-text="detailsStatusBody"></p><button class="detail-link" data-text="detailsStatusLink"></button></section>
    <section class="detail-health detail-section"><svg viewBox="0 0 32 30" aria-hidden="true"><path fill="#ef1329" d="M16 28 3 16C-5 6 8-4 16 5c8-9 21 1 13 11Z"/><path fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M1 15h7l3-6 5 13 4-7h11"/></svg><h2 data-text="detailsHealthTitle"></h2></section>
    <section class="detail-bottom detail-section"><p class="detail-muted" data-text="detailsBottomLabel"></p><div class="detail-values"><strong data-text="detailsBottomValue"></strong><strong data-text="detailsBottomSecondary"></strong></div><button class="detail-link" data-text="detailsBottomLink"></button></section>
    <footer class="detail-footer"><p class="detail-muted" data-text="detailsFooter"></p></footer>
    <section id="details-extra" class="detail-extra detail-section"><p class="detail-muted" data-text="detailsExtraLabel"></p><h2 data-text="detailsExtraValue"></h2></section>
    <section class="detail-extra detail-section"><p class="detail-muted" data-text="detailsParagraphLabel"></p><h2 data-text="detailsParagraph"></h2></section>
    <section class="detail-extra detail-section"><p class="detail-muted" data-text="detailsQuestion"></p><h2 data-text="detailsAnswer"></h2></section>
    <section class="detail-contact detail-section"><svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="14" cy="14" r="11" fill="none" stroke="currentColor" stroke-width="2.5"/><path fill="currentColor" d="m8 4 5-1 2 4-3 2 1 3-3 2-4-2-2 2-1-5zm8 8 5-1 3 5-4 5-1 4-5-2v-6l-3-2z"/></svg><h2 data-text="detailsWebsiteText"></h2></section>
    <section class="detail-contact detail-section"><svg viewBox="0 0 28 28" aria-hidden="true"><path fill="currentColor" d="M5 2h5l2 7-4 3c2 4 4 6 8 8l3-4 7 2v5c0 2-2 3-4 3C11 25 3 17 2 6c0-2 1-4 3-4z"/></svg><div><p class="detail-muted" data-text="detailsPhoneLabel"></p><h2 data-text="detailsPhoneNumber"></h2></div></section>
    <section class="detail-pictures"><img class="details-footer-image" src="images/details-footer.png" alt="Attached image"></section>
    <div class="detail-end-space" aria-hidden="true"></div>
  </div>`;
document.querySelector('.app').append(overview);
// Remove simulated phone chrome; the device supplies its own status bar.
document.querySelectorAll('.status').forEach(bar => bar.remove());
// Keep arrow scrolling available even when a button inside Details has focus.
overview.addEventListener('keydown', event => {
  if (document.getElementById('details-content').hidden) return;
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    overview.scrollBy({ top: event.key === 'ArrowDown' ? 64 : -64 });
  }
});
document.querySelectorAll('[data-text]').forEach(el => { el.textContent = window.APP_TEXT[el.dataset.text]; });
let hasCredential = false;
function addCredential() {
  hasCredential = true;
  document.querySelector('.empty').hidden = true;
  document.querySelector('.credential').hidden = false;
}
document.querySelectorAll('[data-add]').forEach(button => button.addEventListener('click', () => openCredentialEditor()));
let timer;
function notify(message) {
  const notice = document.querySelector('.notice');
  notice.textContent = message;
  notice.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => { notice.hidden = true; }, 2500);
}
const settingsPage = document.createElement('section');
settingsPage.className = 'settings-page';
settingsPage.hidden = true;
settingsPage.setAttribute('aria-label', 'Settings');
settingsPage.innerHTML = `
  <header class="settings-header"><button class="round settings-back" aria-label="Back to credentials"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg></button><h1>Settings</h1></header>
  <div class="settings-body">
    <div class="settings-group">
      <button class="settings-row" data-setting="Change Passcode"><span>Change Passcode</span><span class="settings-chevron" aria-hidden="true"></span></button>
      <label class="settings-row"><span>Unlock with Face ID</span><input type="checkbox" class="settings-toggle" aria-label="Unlock with Face ID"></label>
      <label class="settings-row"><span>Validation Sounds</span><input type="checkbox" class="settings-toggle" aria-label="Validation Sounds"></label>
      <button class="settings-row" data-setting="Renewal Reminders"><span>Renewal Reminders</span><span class="settings-chevron" aria-hidden="true"></span></button>
    </div>
    <div class="settings-group settings-secondary">
      <button class="settings-row" data-setting="Validation History"><span>Validation History</span><span class="settings-chevron" aria-hidden="true"></span></button>
      <button class="settings-row" data-setting="About"><span>About</span><span class="settings-chevron" aria-hidden="true"></span></button>
      <button class="settings-row" data-setting="Troubleshooting"><span>Troubleshooting</span><span class="settings-chevron" aria-hidden="true"></span></button>
      <button class="settings-row" data-setting="Send Feedback"><span>Send Feedback</span><span class="settings-chevron" aria-hidden="true"></span></button>
    </div>
    <p class="settings-version">Version 1.9.1 (184701)</p>
    <div class="settings-group settings-logout"><button class="settings-row" data-setting="Log Out"><span>Log Out</span></button></div>
  </div>`;
document.querySelector('.app').append(settingsPage);
function openSettings() { settingsPage.hidden = false; settingsPage.querySelector('.settings-back').focus(); }
function closeSettings() { settingsPage.hidden = true; document.querySelector('.settings').focus(); }
document.querySelector('.settings').addEventListener('click', openSettings);
settingsPage.querySelector('.settings-back').addEventListener('click', closeSettings);
settingsPage.addEventListener('keydown', event => { if(event.key === 'Escape') closeSettings(); });
settingsPage.querySelectorAll('[data-setting]').forEach(button => button.addEventListener('click', () => notify(window.APP_TEXT.messageScreenUnavailable.replace('{screen}', button.querySelector('[data-text]').textContent))));
settingsPage.querySelector('[aria-label="Unlock with Face ID"]').addEventListener('change', event => { if(event.target.checked) notify(window.APP_TEXT.messageFaceIdPreview); });
if(new URLSearchParams(location.search).get('state') === 'settings') openSettings();
document.querySelector('.validate').addEventListener('click', () => notify(hasCredential ? window.APP_TEXT.messageCredentialAdded : window.APP_TEXT.messageNoCredentials));
// Use index.html?state=added to open the red-card state directly.
if (new URLSearchParams(location.search).get('state') === 'added') addCredential();
const card = document.querySelector('.credential');
card.setAttribute('role', 'button');
card.setAttribute('tabindex', '0');
card.setAttribute('aria-label', 'Open credential overview');
function openOverview() {
  overview.hidden = false;
  document.querySelector('.app').classList.add('show-overview');
  overview.querySelector('.close-overview').focus();
}
function closeOverview() {
  overview.hidden = true;
  document.querySelector('.app').classList.remove('show-overview');
  card.focus();
}
card.addEventListener('click', openOverview);
card.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openOverview(); }
});
overview.querySelector('.close-overview').addEventListener('click', closeOverview);
overview.addEventListener('keydown', event => { if (event.key === 'Escape') closeOverview(); });
overview.querySelector('.overview-menu').addEventListener('click', () => notify(window.APP_TEXT.messageNoOptions));
overview.querySelectorAll('[role="tab"]').forEach(tab => tab.addEventListener('click', () => {
  overview.querySelectorAll('[role="tab"]').forEach(item => { const selected = item === tab; item.classList.toggle('selected', selected); item.setAttribute('aria-selected', String(selected)); document.getElementById(item.getAttribute('aria-controls')).hidden = !selected; });
}));
if (new URLSearchParams(location.search).get('state') === 'overview') { addCredential(); openOverview(); }
overview.querySelectorAll('.detail-link').forEach(button => button.addEventListener('click', () => notify(window.APP_TEXT.messageNoLinkedScreen)));
if (new URLSearchParams(location.search).get('state') === 'details') {
  addCredential(); openOverview(); document.getElementById('details-tab').click();
}
if (new URLSearchParams(location.search).get('state') === 'details-bottom') {
  addCredential(); openOverview(); document.getElementById('details-tab').click();
  requestAnimationFrame(() => overview.querySelector('.detail-footer').scrollIntoView({block:'start'}));
}
if (new URLSearchParams(location.search).get('state') === 'pictures') {
  addCredential(); openOverview(); document.getElementById('details-tab').click();
  requestAnimationFrame(() => overview.querySelector('.detail-pictures').scrollIntoView({block:'start'}));
}

// Portrait sits in the existing blank space to the right of the Overview values.
const portrait = document.createElement('div');
portrait.className = 'credential-portrait';
portrait.innerHTML = '<div class="portrait-placeholder" aria-hidden="true"></div><img class="portrait-image" hidden>';
overview.querySelector('.identity-fields').append(portrait);
portrait.querySelector('img').alt = window.APP_TEXT.portraitAlt;
let savedPortraitUrl = null;
let draftPortraitUrl = null;
function renderPortrait(slot, url) {
  const image = slot.querySelector('.portrait-image');
  image.hidden = !url;
  slot.querySelector('.portrait-placeholder').hidden = Boolean(url);
  if (url) image.src = url;
  else image.removeAttribute('src');
}

// Add-credential form: keep the Overview layout and edit only its values/address.
const credentialEditor = document.createElement('form');
credentialEditor.className = 'overview credential-editor';
credentialEditor.hidden = true;
credentialEditor.setAttribute('aria-label', 'Add a credential');
credentialEditor.innerHTML = `<header><nav><button type="button" class="round cancel-credential" aria-label="Cancel adding credential"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="m5 9 7 7 7-7"/></svg></button><div class="heading"><h1 data-text="addFormTitle">Add a Credential</h1></div><button class="save-credential" type="submit" data-text="saveButton">Save</button></nav></header><div class="overview-tabs"><span class="editor-overview-label" data-text="overviewTab">Overview</span></div><div class="editor-fields">${document.getElementById('overview-content').innerHTML}</div>`;
const editableFields = {
  idNumber: window.APP_TEXT.idNumberLabel,
  dateOfBirth: window.APP_TEXT.dateOfBirthLabel,
  credentialClass: window.APP_TEXT.classLabel,
  holderName: window.APP_TEXT.nameInputLabel,
  holderAddress: window.APP_TEXT.addressInputLabel
};
Object.entries(editableFields).forEach(([key, label]) => {
  const target = credentialEditor.querySelector(`[data-text="${key}"]`);
  const input = document.createElement(key === 'holderAddress' ? 'textarea' : 'input');
  input.name = key;
  input.className = 'credential-field';
  input.setAttribute('aria-label', label);
  input.placeholder = label;
  input.autocomplete = 'off';
  input.required = true;
  if (key === 'holderAddress') input.rows = 2;
  target.replaceChildren(input);
});
document.querySelector('.app').append(credentialEditor);
const editorPortrait = credentialEditor.querySelector('.credential-portrait');
const portraitPicker = document.createElement('label');
portraitPicker.className = 'portrait-picker';
const portraitPickerText = document.createElement('span');
portraitPickerText.dataset.text = 'portraitUploadLabel';
portraitPickerText.textContent = window.APP_TEXT.portraitUploadLabel;
const portraitInput = document.createElement('input');
portraitInput.type = 'file';
portraitInput.accept = 'image/*';
portraitInput.setAttribute('aria-label', window.APP_TEXT.portraitUploadLabel);
portraitPicker.append(portraitPickerText, portraitInput);
editorPortrait.append(portraitPicker);
portraitInput.addEventListener('change', () => {
  const file = portraitInput.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) { notify(window.APP_TEXT.portraitFileError); return; }
  if (draftPortraitUrl && draftPortraitUrl !== savedPortraitUrl) URL.revokeObjectURL(draftPortraitUrl);
  draftPortraitUrl = URL.createObjectURL(file);
  renderPortrait(editorPortrait, draftPortraitUrl);
  portraitInput.value = '';
});
function openCredentialEditor() {
  if (draftPortraitUrl && draftPortraitUrl !== savedPortraitUrl) URL.revokeObjectURL(draftPortraitUrl);
  draftPortraitUrl = savedPortraitUrl;
  renderPortrait(editorPortrait, draftPortraitUrl);
  Object.keys(editableFields).forEach(key => {
    credentialEditor.elements.namedItem(key).value = hasCredential ? overview.querySelector(`[data-text="${key}"]`).textContent : '';
  });
  credentialEditor.hidden = false;
  credentialEditor.scrollTop = 0;
  credentialEditor.elements.namedItem('idNumber').focus();
}
function closeCredentialEditor() {
  credentialEditor.hidden = true;
  document.querySelector('[data-add]').focus();
}
credentialEditor.querySelector('.cancel-credential').addEventListener('click', closeCredentialEditor);
credentialEditor.addEventListener('keydown', event => { if (event.key === 'Escape') closeCredentialEditor(); });
credentialEditor.addEventListener('submit', event => {
  event.preventDefault();
  if (savedPortraitUrl && savedPortraitUrl !== draftPortraitUrl) URL.revokeObjectURL(savedPortraitUrl);
  savedPortraitUrl = draftPortraitUrl;
  renderPortrait(portrait, savedPortraitUrl);
  Object.keys(editableFields).forEach(key => {
    overview.querySelector(`[data-text="${key}"]`).textContent = credentialEditor.elements.namedItem(key).value.trim();
  });
  addCredential();
  closeCredentialEditor();
  card.focus();
});
if (new URLSearchParams(location.search).get('state') === 'add') openCredentialEditor();

// All app copy comes from text.js. Use stable selectors so renamed labels keep working.
function bindText(selector, key) {
  document.querySelectorAll(selector).forEach(element => {
    element.dataset.text = key;
    element.textContent = window.APP_TEXT[key];
  });
}
bindText('.empty p', 'emptyMessage');
bindText('.empty .add', 'addButton');
bindText('.settings-header h1', 'settingsTitle');
bindText('.settings-version', 'settingsVersion');
const settingLabels = {
  'Change Passcode': 'settingsPasscode', 'Renewal Reminders': 'settingsRenewals',
  'Validation History': 'settingsHistory', 'About': 'settingsAbout',
  'Troubleshooting': 'settingsTroubleshooting', 'Send Feedback': 'settingsFeedback',
  'Log Out': 'settingsLogout'
};
Object.entries(settingLabels).forEach(([setting, key]) => bindText(`[data-setting="${setting}"] > span:first-child`, key));
bindText('.settings-row:has([aria-label="Unlock with Face ID"]) > span', 'settingsFaceId');
bindText('.settings-row:has([aria-label="Validation Sounds"]) > span', 'settingsSounds');
document.querySelectorAll('[data-text]').forEach(element => {
  // Preserve form inputs nested inside the cloned value containers.
  if (!element.querySelector('.credential-field')) element.textContent = window.APP_TEXT[element.dataset.text];
});
document.title = window.APP_TEXT.browserTitle;
const accessibleLabels = [
  ['.settings', 'settingsButtonAria'], ['[data-add]', 'addButtonAria'],
  ['.close-overview,.settings-back', 'backButtonAria'], ['.overview-menu', 'moreButtonAria'],
  ['.cancel-credential', 'cancelButtonAria'], ['.overview-tabs[role="tablist"]', 'tabsAria'],
  ['.credential', 'credentialAria'], ['.settings-page', 'settingsTitle'],
  ['.credential-editor', 'addFormTitle'], ['.overview:not(.credential-editor)', 'overviewAria']
];
accessibleLabels.forEach(([selector, key]) => document.querySelectorAll(selector).forEach(element => element.setAttribute('aria-label', window.APP_TEXT[key])));
const toggles = settingsPage.querySelectorAll('.settings-toggle');
toggles[0].setAttribute('aria-label', window.APP_TEXT.settingsFaceId);
toggles[1].setAttribute('aria-label', window.APP_TEXT.settingsSounds);
document.querySelector('.details-footer-image').alt = window.APP_TEXT.footerImageAlt;


