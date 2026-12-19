'use strict';
const byId = id => document.getElementById(id);

// Simulate persistence across a restart without using device storage.
let saved = { withdrawn: false };
function renderGuide(offline, message) {
  byId('network').textContent = offline ? 'Offline' : 'Online';
  byId('guide').hidden = saved.withdrawn;
  byId('removed').hidden = !saved.withdrawn;
  byId('withdraw').disabled = offline || saved.withdrawn;
  byId('notice').textContent = message;
}
byId('withdraw').onclick = () => {
  saved.withdrawn = true;
  renderGuide(false, 'Withdrawal received. Now reopen offline.');
};
byId('restart').onclick = () => {
  saved = JSON.parse(JSON.stringify(saved));
  renderGuide(true, saved.withdrawn ? 'The withdrawn guide stays hidden offline.' :
    'The saved guide is available. Reset to go online.');
};
byId('reset').onclick = () => {
  saved = { withdrawn: false };
  renderGuide(false, 'Try withdrawing the guide, then reopen offline.');
};

const topics = [
  {en: ['Housing', 'Find local housing support.'], fr: ['Logement', 'Trouver une aide au logement.']},
  {en: ['Language', 'Find a conversation group.'], fr: ['Langue', 'Trouver un groupe de conversation.']}
];
let language = 'en';
let topic = 0;
function renderTopic() {
  const [title, detail] = topics[topic][language];
  byId('translation').lang = language;
  byId('lang').textContent = language.toUpperCase();
  byId('topic').textContent = title;
  byId('detail').textContent = detail;
  byId('switch').lang = language === 'en' ? 'fr' : 'en';
  byId('switch').textContent = language === 'en' ? 'Français' : 'English';
}
byId('switch').onclick = () => {
  language = language === 'en' ? 'fr' : 'en';
  renderTopic();
};
byId('next').onclick = () => {
  topic = (topic + 1) % topics.length;
  renderTopic();
};
renderTopic();

const preference = matchMedia('(prefers-reduced-motion: reduce)');
let paused = false;
function renderOrbit() {
  const stop = paused || preference.matches;
  byId('moon').style.animationPlayState = stop ? 'paused' : 'running';
  byId('motion').disabled = preference.matches;
  byId('motion').textContent = preference.matches ? 'Motion off' : paused ? 'Resume orbit' : 'Pause orbit';
  byId('motionState').textContent = preference.matches ? 'Reduced motion is enabled on this device.' :
    paused ? 'Orbit paused. Resume when ready.' : 'The orbit pauses automatically when your device requests reduced motion.';
}
preference.addEventListener('change', renderOrbit);
byId('motion').onclick = () => {
  paused = !paused;
  renderOrbit();
};
renderOrbit();
