'use strict';

const root = document.documentElement;
const byId = id => document.getElementById(id);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const forms = [
  {
    id: 'moon', name: '月影猎手',
    description: '新月升起，额前的月牙和身上的纹路一同亮起。要是你在林间看见两点青光，眨眨眼，我也会看见你。',
    quip: '嘘……月亮都要被你摸弯了。'
  },
  {
    id: 'ember', name: '烈焰之心',
    description: '我把篝火的余烬藏进了鬃毛。跑起来的时候，身后像是跟着一整群萤火虫。',
    quip: '爪子有点烫。要不要顺便烤条鱼？'
  },
  {
    id: 'frost', name: '霜月雪豹',
    description: '在冬泉谷等过一场大雪，醒来时连尾巴尖都变白了。如今在雪地里，只有一串梅花印会出卖我。',
    quip: '别抖我的毛，刚接住一片雪花。'
  },
  {
    id: 'legion', name: '军团再临',
    description: '那段追着神器跑的日子，留给我一身流动的幽光。有时我会盯着自己的尾巴看，直到忘了原本要去哪里。',
    quip: '发光归发光，我可不是夜灯。'
  },
  {
    id: 'classic', name: '经典旧世',
    description: '深紫色的短毛，金色的眼睛。这是我记忆里最初的暗夜精灵猫形态，也是最适合在泰达希尔的树荫下打盹的一身。',
    quip: '还是泰达希尔的月亮，看着亲切。'
  }
];

const panel = byId('panel');
const gallery = byId('forms');
const speech = byId('cat-speech');
const prowl = byId('prowl');
const stage = byId('stage');
const scene = stage.firstElementChild;
const menu = byId('menu');
let current = forms[0];
let preview = current;
let pets = 0;
let prowling = false;
let sleepTimer;
let speechTimer;

function onActivity() {
  clearTimeout(sleepTimer);
  if (!prowling && !panel.open) {
    sleepTimer = setTimeout(() => document.body.classList.add('sleeping'), 20000);
  }
}

function wake() {
  document.body.classList.remove('sleeping');
  speech.classList.remove('visible');
  onActivity();
}

function speak(text) {
  clearTimeout(speechTimer);
  speech.textContent = text;
  speech.classList.add('visible');
  speechTimer = setTimeout(() => speech.classList.remove('visible'), 4200);
}

// Short-lived particles originate at the touch point or rise through the silhouette.
function sparkle(event, wide = false) {
  if (reducedMotion.matches) return;
  const bounds = byId('cat-touch').getBoundingClientRect();
  const direct = event?.target === byId('cat-touch') && event.detail;
  const x = (direct ? event.clientX : bounds.left + bounds.width / 2) + scrollX;
  const y = (direct ? event.clientY : bounds.top + bounds.height / 2) + scrollY;
  for (let i = 0; i < (wide ? 70 : 18); i++) {
    const dot = document.createElement('i');
    dot.className = 'mote';
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random());
    const dx = Math.cos(a) * r;
    const dy = Math.sin(a) * r;
    dot.style.left = x + (wide ? bounds.width * dx * .5 : 0) + 'px';
    dot.style.top = y + (wide ? bounds.height * dy * .5 : 0) + 'px';
    byId('motes').append(dot);
    dot.animate([
      { transform: 'scale(.3)', opacity: 0 },
      { opacity: 1, offset: .22 },
      { transform: 'translate(' + dx * 90 + 'px,' + (wide ? -145 : dy * 70 - 35) + 'px) scale(.2)', opacity: 0 }
    ], { duration: wide ? 1700 : 950, delay: Math.random() * (wide ? 540 : 100), easing: 'ease-out' })
      .onfinish = () => dot.remove();
  }
}

function setProwl(next) {
  prowling = next;
  document.body.classList.toggle('prowling', next);
  prowl.setAttribute('aria-pressed', next);
  byId('prowl-icon').src = next
    ? 'img/icons/spell_nature_invisibilty.jpg'
    : 'img/icons/ability_druid_prowl.jpg';
  byId('prowl-label').textContent = next ? '取消潜行' : '进入潜行';
  prowl.querySelector('.skill-tip').textContent = next ? '取消潜行' : '潜行';
  byId('pet').querySelector('span').textContent = next ? '找找猫德' : '摸摸猫德';
  byId('cat-touch').setAttribute('aria-label', next ? '找出潜行中的猫德' : '轻轻摸摸猫德');
  wake();
  sparkle(null, true);
}

function pet(event) {
  const sleeping = document.body.classList.contains('sleeping');
  wake();
  if (prowling) {
    setProwl(false);
    speak('这都能找到？潜行白练了。');
    return;
  }
  sparkle(event);
  if (sleeping) {
    speak('嗯？开怪了？……那我再睡五分钟。');
    return;
  }
  const lines = [
    '呼噜……今天不打木桩。',
    '别摸了，再摸要掉毛了。',
    '月亮还没下班，我先睡了。',
    '你已获得猫德的信任。并没有掉落坐骑。',
    current.quip
  ];
  speak(lines[pets++ % lines.length]);
}

prowl.addEventListener('click', () => setProwl(!prowling));
byId('cat-touch').addEventListener('click', pet);
byId('pet').addEventListener('click', pet);
for (const name of ['pointermove', 'keydown', 'scroll']) {
  window.addEventListener(name, onActivity, { passive: true });
}
onActivity();

function markSelected(group, form) {
  for (const button of group.children) {
    button.setAttribute('aria-pressed', button.dataset.form === form.id);
  }
}

function selectForm(form) {
  wake();
  if (form === current) return;
  current = form;
  root.dataset.era = form.id;
  byId('form-name').textContent = form.name;
  markSelected(document.querySelector('.dock .portraits'), form);
  for (const item of stage.children) {
    item.classList.toggle('active', item.dataset.form === form.id);
  }
  sparkle(null, true);
}

function showPreview(form) {
  preview = form;
  markSelected(gallery.querySelector('.portraits'), form);
  gallery.querySelector('.illustration').dataset.form = form.id;
  gallery.querySelector('h3').textContent = form.name;
  gallery.querySelector('p').textContent = form.description;
  byId('choose').textContent = current === form ? '返回林间' : '切换形态';
}

for (const form of forms) {
  if (form !== current) {
    const layer = scene.cloneNode(true);
    layer.classList.remove('active');
    layer.dataset.form = form.id;
    stage.append(layer);
  }
  for (const group of document.querySelectorAll('.portraits')) {
    const button = document.createElement('button');
    button.className = 'portrait';
    button.dataset.form = form.id;
    button.title = form.name;
    button.setAttribute('aria-label', form.name);
    button.setAttribute('aria-pressed', form === current);
    button.addEventListener('click', () => gallery.contains(button) ? showPreview(form) : selectForm(form));
    group.append(button);
  }
}

byId('choose').addEventListener('click', () => {
  panel.close();
  selectForm(preview);
});

const entries = [...byId('journal').querySelectorAll('article')];
let entry = 0;
function showEntry(index) {
  entry = (index + entries.length) % entries.length;
  entries.forEach((article, i) => { article.hidden = entry !== i; });
  byId('pages').textContent = (entry + 1) + ' / ' + entries.length;
  if (panel.open && panel.scrollHeight > panel.clientHeight) {
    const heading = entries[entry].querySelector('h3');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: 'start' });
  }
}
showEntry(0);
byId('prev').addEventListener('click', () => showEntry(entry - 1));
byId('next').addEventListener('click', () => showEntry(entry + 1));

function toggleMenu(open) {
  byId('navigation').classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
  menu.querySelector('use').setAttribute('href', open ? '#cross' : '#bars');
}
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  toggleMenu(open);
  if (open) byId('navigation').firstElementChild.focus({ preventScroll: true });
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target) && menu.getAttribute('aria-expanded') === 'true') toggleMenu(false);
});
byId('navigation').addEventListener('focusout', event => {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget) && event.relatedTarget !== menu) {
    toggleMenu(false);
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
  if (!panel.open || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  const step = event.key === 'ArrowLeft' ? -1 : 1;
  if (!byId('journal').hidden) showEntry(entry + step);
  if (!gallery.hidden) {
    showPreview(forms[(forms.indexOf(preview) + step + forms.length) % forms.length]);
    gallery.querySelector('[aria-pressed="true"]').focus();
  }
});

for (const button of document.querySelectorAll('[data-open]')) {
  button.addEventListener('click', () => {
    const section = byId(button.dataset.open);
    for (const item of panel.querySelectorAll('section')) item.hidden = item !== section;
    if (section === gallery) showPreview(current);
    byId('panel-title').textContent = document.querySelector('nav [data-open="' + section.id + '"]').textContent;
    if (menu.getAttribute('aria-expanded') === 'true') menu.focus();
    panel.showModal();
    panel.scrollTop = 0;
    wake();
  });
}
panel.querySelector('.close').addEventListener('click', () => panel.close());
panel.addEventListener('click', event => { if (event.target === panel) panel.close(); });
panel.addEventListener('close', onActivity);

const fullscreen = byId('fullscreen');
if (document.fullscreenEnabled) {
  fullscreen.hidden = false;
  fullscreen.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await root.requestFullscreen();
    } catch {
      speak('浏览器没有允许全屏。');
    }
  });
  document.addEventListener('fullscreenchange', () => {
    const full = !!document.fullscreenElement;
    fullscreen.title = full ? '退出全屏' : '全屏';
    fullscreen.setAttribute('aria-label', fullscreen.title);
    fullscreen.querySelector('use').setAttribute('href', full ? '#shrink' : '#expand');
  });
}

for (let i = 0; i < 34; i++) {
  const mote = document.createElement('i');
  mote.className = 'mote';
  mote.style.left = Math.random() * 100 + '%';
  mote.style.top = Math.random() * 100 + '%';
  mote.style.setProperty('--size', 1 + Math.random() * 2 + 'px');
  mote.style.animationDelay = -Math.random() * 20 + 's';
  mote.style.animationDuration = 9 + Math.random() * 11 + 's';
  byId('motes').append(mote);
}
document.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || reducedMotion.matches || panel.open) return;
  const x = 6 - 12 * event.clientX / innerWidth;
  const y = 5 - 10 * event.clientY / innerHeight;
  stage.style.transform = 'translate(' + x + 'px,' + y + 'px)';
});
