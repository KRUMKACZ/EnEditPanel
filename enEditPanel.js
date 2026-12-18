(() => {
  const version = '2.0.0';

  const oldStyles = document.getElementById('en-edit-panel-styles');
  if (!oldStyles) {
    document.head.insertAdjacentHTML('beforeend',
      '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/fontawesome.min.css" integrity="sha512-UuQ/zJlbMVAw/UU8vVBhnI4op+/tFOpQZVT+FormmIEhRSCnJWyHiBbEVgM4Uztsht41f3FzVWgLuwzUqOObKw==" crossorigin="anonymous" referrerpolicy="no-referrer" />'
    );
    document.head.insertAdjacentHTML('beforeend',
      '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/solid.min.css" integrity="sha512-Hp+WwK4QdKZk9/W0ViDvLunYjFrGJmNDt6sCflZNkjgvNq9mY+0tMbd6tWMiAlcf1OQyqL4gn2rYp7UsfssZPA==" crossorigin="anonymous" referrerpolicy="no-referrer" />'
    );

  }
  if (oldStyles?.dataset.eepVersion !== version) {
    oldStyles?.remove();
    document.head.insertAdjacentHTML('beforeend',
      `
<style id="en-edit-panel-styles" data-eep-version="${version}">
.eep-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    clear: both;
    height: auto;
    overflow: visible;
    margin-bottom: 4px;
}
.eep-toolbar .en-palette[hidden] { display: none; }
dialog.eep-about {
    position: fixed;
    inset: 0;
    margin: auto;
    box-sizing: border-box;
    width: min(340px, 92vw);
    padding: 18px 20px;
    background: #101914;
    color: #edf8ef;
    border: 1px solid #31764b;
    border-radius: 12px;
    box-shadow: 0 16px 54px #0009;
    font: 14px/1.5 Arial, sans-serif;
    text-align: left;
}
.eep-about::backdrop { background: #000a; }
.eep-about header { display: flex; align-items: center; gap: 10px; }
.eep-about strong { font-size: 19px; color: white; }
.eep-about header span { color: #92e8af; }
.eep-about button {
    margin-left: auto;
    background: transparent;
    color: white;
    border: 0;
    font: 24px/30px Arial, sans-serif;
    cursor: pointer;
}
.eep-about dl {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 10px 24px;
    border-top: 1px solid #30513b;
    margin: 14px 0 0;
    padding: 16px 0 0;
}
.eep-about dt { color: #adc5b5; }
.eep-about dd { margin: 0; }
.eep-about a { color: #69ef96; text-decoration: underline; }
.buttonPanel .stylebutton {
    padding: 0px 7px 0px 7px;
    min-width: 13px;
    height: 27px;
    border: 1px solid #1B7C1F;
    color: #04FC3E;
    float: left;
    cursor: pointer;
    font-size: 13px;
    line-height: 27px;
}

.buttonPanel .stylebuttonico {
    padding: 4px 7px 0px 7px;
    height: 23px;
    border: 1px solid #1B7C1F;
    color: #04FC3E;
    float: left;
    cursor: pointer;
    font-size: 18px;
    line-height: 27px;
}

.buttonPanel .en-colors {
    float: left;
    position: relative;
}
.buttonPanel .en-color-toggle {
    display: flex;
    align-items: center;
    gap: 5px;
    background: transparent;
    height: 29px;
    box-sizing: border-box;
    font: 13px/1.2 Arial, sans-serif;
    width: auto;
    white-space: nowrap;
}
.buttonPanel .en-palette {
    position: absolute;
    top: 100%;
    z-index: 1000;
    padding: 5px;
    background: #101710;
    border: 1px solid #1B7C1F;
    box-shadow: 0 3px 8px #0008;
}
.buttonPanel .en-palette:not([hidden]) {
    display: grid;
    grid-template-columns: repeat(4, 32px);
    gap: 4px;
}
.buttonPanel .en-swatch {
    width: 32px;
    height: 32px;
    padding: 0;
    border: 1px solid #ffffff66;
    border-radius: 3px;
    cursor: pointer;
}
.buttonPanel .en-swatch:hover, .buttonPanel .en-swatch:focus {
    outline: 2px solid white;
}
.buttonPanel .en-tools:not([hidden]) {
    display: flex;
    flex-direction: column;
    width: min(230px, 85vw);
    max-height: 45vh;
    overflow: auto;
    gap: 0;
}
.buttonPanel .en-tools button {
    background: transparent;
    border: 0;
    color: #e5f4e3;
    text-align: left;
    padding: 7px 10px;
    cursor: pointer;
    font: 14px/1.3 Arial, sans-serif;
}
.buttonPanel .en-tools button:hover, .buttonPanel .en-tools button:focus {
    background: #205a2a;
    color: white;
}
</style>`
    );
  }

  function replaceText(txtarea, selectionReplacer, start, end) {
    const scrollPos = txtarea.scrollTop;
    const from = start ?? txtarea.selectionStart;
    const to = end ?? txtarea.selectionEnd;
    const text = selectionReplacer(txtarea.value.slice(from, to));
    txtarea.setRangeText(text, from, to, 'end');
    txtarea.focus();
    txtarea.scrollTop = scrollPos;
    txtarea.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function applyTemplate(textarea, template, placeholder = 'ТЕКСТ // ССЫЛКА') {
    const start = textarea.selectionStart;
    const selection = textarea.value.slice(start, textarea.selectionEnd) || placeholder;
    const offset = start + template.indexOf('$selection');
    replaceText(textarea, () => template.replaceAll('$selection', () => selection));
    textarea.setSelectionRange(offset, offset + selection.length);
  }

  function selected(field) {
    return field.value.slice(field.selectionStart, field.selectionEnd);
  }

  function transform(field, fn) {
    const start = field.selectionStart;
    const value = fn(selected(field));
    if (value == null) return;
    replaceText(field, () => value);
    field.setSelectionRange(start, start + value.length);
  }

  // Update only the opening tag. Keep the author's HTML and selection intact.
  function alignedTag(tag, direction) {
    const style = /\sstyle\s*=\s*(["'])(.*?)\1/is;
    if (!style.test(tag)) return tag.slice(0, -1) + ` style="text-align: ${direction};">`;
    return tag.replace(style, (_, quote, css) => {
      const rest = css.replace(/(^|;)\s*text-align\s*:[^;]*/gi, '$1').trim().replace(/^;+|;+$/g, '');
      return ` style=${quote}${rest ? rest + '; ' : ''}text-align: ${direction};${quote}`;
    });
  }

  function align(field, direction) {
    const { value, selectionStart: start, selectionEnd: end } = field;
    const tags = /<\/?(p|h[1-6]|div|li|td|th|blockquote)\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi;
    const stack = [];
    const changes = [];
    for (const match of value.matchAll(tags)) {
      const [tag, name] = match;
      const at = match.index;
      if (tag.startsWith('</')) {
        const open = stack.at(-1);
        if (!open || open.name !== name.toLowerCase()) continue;
        stack.pop();
        const inside = open.end <= start && end <= at;
        const overlaps = start < at + tag.length && end > open.at;
        if (overlaps && (!inside || !changes.length)) changes.push(open);
      } else {
        stack.push({ tag, name: name.toLowerCase(), at, end: at + tag.length });
      }
    }
    if (!changes.length) {
      applyTemplate(field, `<p style="text-align: ${direction};">$selection</p>`, 'ТЕКСТ');
      return;
    }
    let from = start;
    let to = end;
    let output = value;
    for (const item of changes.sort((a, b) => b.at - a.at)) {
      const tag = alignedTag(item.tag, direction);
      output = output.slice(0, item.at) + tag + output.slice(item.end);
      const delta = tag.length - item.tag.length;
      if (item.end <= start) from += delta;
      if (item.end <= end) to += delta;
    }
    replaceText(field, () => output, 0, value.length);
    field.setSelectionRange(from, to);
  }

  function lines(text) {
    return text.split(/\r?\n|<br\s*\/?>/i).map(s => s.trim()).filter(Boolean);
  }

  function list(text, type) {
    const items = lines(text || 'Пункт 1\nПункт 2');
    return `<${type}>\n${items.map(s => '  <li>' + s + '</li>').join('\n')}\n</${type}>`;
  }

  function table(text) {
    const rows = lines(text || 'Заголовок 1\tЗаголовок 2\nТекст\tТекст')
      .map(row => row.split(/\t|\|/).map(cell => cell.trim()));
    const width = Math.max(...rows.map(row => row.length));
    const html = rows.map((row, i) => {
      const tag = i ? 'td' : 'th';
      const cells = Array.from({ length: width }, (_, j) =>
        `<${tag} style="border:1px solid;padding:4px">${row[j] ?? ''}</${tag}>`);
      return '  <tr>' + cells.join('') + '</tr>';
    });
    return '<table style="border-collapse:collapse">\n' + html.join('\n') + '\n</table>';
  }

  function clean(text) {
    const template = document.createElement('template');
    template.innerHTML = text;
    const root = template.content;
    root.querySelectorAll('script,style').forEach(node => node.remove());
    root.querySelectorAll('br').forEach(node => node.replaceWith('\n'));
    root.querySelectorAll('p,div,h1,h2,h3,h4,h5,h6,li,tr,blockquote').forEach(node => node.after('\n'));
    root.querySelectorAll('td,th').forEach(node => node.after('\t'));
    return root.textContent.replace(/\n+$/, '').replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  }

  const formatting = [
    ...['h1', 'h2', 'h3', 'p', 'sup', 'sub'].map((tag, i) => ({
      title: ['Заголовок H1', 'Заголовок H2', 'Заголовок H3', 'Абзац', 'Верхний индекс', 'Нижний индекс'][i],
      onclick: field => applyTemplate(field, `<${tag}>$selection</${tag}>`, 'ТЕКСТ'),
    })),
    { title: 'Разделитель', onclick: field => replaceText(field, () => '<hr>', field.selectionStart, field.selectionStart) },
    { title: 'Маркированный список', onclick: field => transform(field, text => list(text, 'ul')) },
    { title: 'Нумерованный список', onclick: field => transform(field, text => list(text, 'ol')) },
    { title: 'Таблица из строк (Tab или |)', onclick: field => transform(field, table) },
    { title: 'Переносы строк → <br>', onclick: field => transform(field, text =>
      text.replace(/(<br\s*\/?>)?\r?\n/gi, '<br>\n')) },
    { title: 'Очистить форматирование', onclick: field => transform(field, clean) },
  ];

  function gallery(field, width, mode) {
    const input = selected(field) || prompt('Ссылка на изображение');
    if (!input?.trim()) return;
    const urls = lines(input);
    if (urls.some(url => !/^(?:https?:\/\/|\/|\.\.?\/)[^\s<>"']+$/i.test(url))) {
      alert('Укажите по одной ссылке на картинку в каждой строке.');
      return;
    }
    const images = urls.map(url => {
      const src = url.replace(/&(?!(?:amp|#\d+);)/g, '&amp;');
      const img = `<img src="${src}" style="width:${width}%;max-width:100%;height:auto" alt="">`;
      if (mode === 'caption') return `<figure>${img}<figcaption>Подпись</figcaption></figure>`;
      if (mode === 'spoiler') return `<details><summary>Показать изображение</summary>${img}</details>`;
      return `<a href="${src}" target="_blank" rel="noopener">${img}</a>`;
    });
    replaceText(field, () => '<div style="text-align:center">' + images.join('<br>\n') + '</div>');
  }

  const images = [
    ...[25, 50, 75, 100].map(width => ({
      title: `Галерея · ширина ${width}%`, onclick: field => gallery(field, width),
    })),
    { title: 'С подписью', onclick: field => gallery(field, 100, 'caption') },
    { title: 'Под спойлером', onclick: field => gallery(field, 100, 'spoiler') },
  ];

  const maps = [
    ['GEO', (lat, lon) => `geo:${lat},${lon}?q=${lat},${lon}`],
    ['Google Maps', (lat, lon) => `https://www.google.com/maps?q=${lat},${lon}`],
    ['Яндекс Карты', (lat, lon) => `https://yandex.ru/maps/?pt=${lon},${lat}&amp;z=16`],
    ['OpenStreetMap', (lat, lon) => `https://www.openstreetmap.org/?mlat=${lat}&amp;mlon=${lon}#map=16/${lat}/${lon}`],
    ['Только координаты', null],
  ].map(([title, link]) => ({
    title,
    onclick(field) {
      const text = selected(field) || prompt('Широта, долгота', '53.596721, 19.568342');
      if (!text) return;
      const pair = text.trim().match(/^([+-]?\d+(?:[.,]\d+)?)(?:\s*[,;]\s*|\s+)([+-]?\d+(?:[.,]\d+)?)$/);
      const [lat, lon] = pair ? pair.slice(1).map(s => s.replace(',', '.').replace(/^\+/, '')) : [];
      if (!pair || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
        alert('Проверьте координаты. Широта от −90 до 90, долгота от −180 до 180.');
        return;
      }
      const label = lat + ', ' + lon;
      replaceText(field, () => link ? `<a href="${link(lat, lon)}">${label}</a>` : label);
    },
  }));

  const buttons = [];
  buttons.push({
    title: 'Тег переноса строки',
    icon: 'fa-level-down-alt',
    onclick: (target) =>
      replaceText(
        target,
        () => '<br>',
        target.selectionStart,
        target.selectionStart
      ),
  });
  buttons.push({
    title: 'Жирное выделение текста',
    icon: 'fa-bold',
    template: '<b>$selection</b>',
  });
  buttons.push({
    title: 'Желтый текст курсивом',
    icon: 'fa-italic',
    template: '<i style="color: yellow;">$selection</i>',
  });
  buttons.push({
    title: 'Нижнее подчеркивание',
    icon: 'fa-underline',
    template: '<u>$selection</u>',
  });
  buttons.push({
    title: 'Зачеркнутый текст',
    icon: 'fa-strikethrough',
    template: '<del>$selection</del>',
  });
  buttons.push({
    title: 'Простая ссылка',
    icon: 'fa-link',
    template: '<a href="$selection">ТЕКСТ</a>',
  });
  buttons.push({
    title: 'Ссылка на новое окно',
    icon: 'fa-arrow-up-right-from-square',
    template: '<a href="$selection" target="_blank">ТЕКСТ</a>',
  });
  buttons.push({
    title: 'Выравнивание по центру',
    icon: 'fa-align-center',
    onclick: field => align(field, 'center'),
  });
  buttons.push({
    title: 'Выравнивание по правому краю',
    icon: 'fa-align-right',
    onclick: field => align(field, 'right'),
  });
  buttons.push({
    title: 'Выравнивание по ширине',
    icon: 'fa-align-justify',
    onclick: field => align(field, 'justify'),
  });
  buttons.push({
    title: 'Спойлер',
    icon: 'fa-angle-double-down',
    template:
      '<details style="margin-left:17px"><summary style="color:yellow;font-weight:bold;cursor:pointer;margin:8px 0 8px -17px">ЗАГОЛОВОК</summary> $selection </details>',
  });
  buttons.push({
    title: 'Цитирование с разделителями',
    icon: 'fa-quote-left',
    template: '<hr><blockquote> $selection </blockquote><hr>',
  });
  buttons.push({
    title: 'Изображение c ограничением размера в %',
    icon: 'fa-minimize',
    template: '<a href="$selection" target="_blank"><img src="$selection" style="width:50%;height:auto"></a>',
  });
  buttons.push({
    title: 'Изображение в виде ссылки',
    icon: 'fa-images',
    template: '<a href="$selection" target="_blank"><img src="$selection" style="max-width:100%;height:auto"></a>',
  });
  buttons.push({
    title: 'Изображение',
    icon: 'fa-image',
    template: '<img src="$selection" style="max-width:100%;height:auto">',
  });
  buttons.push({
    title: 'Карта изображений (внешний ресурс)',
    icon: 'fa-map-location-dot',
    onclick: () =>
      window.open('https://www.image-map.net', '_blank'),
  });
  buttons.push({
    title: 'Теги для вставки видео',
    icon: 'fa-video',
    emptyPlaceholder: 'ССЫЛКА НА ВИДЕО.webm',
    template: `<p style="text-align: justify"><span style="color: #FF9933"><b>Название</b></span>
<video width="640" style="max-width:100%;height:auto" src="$selection" controls preload="metadata">

<p>Если видео не воспроизводится, скачайте его по ссылке: <a href="$selection">Download</a> (РАЗМЕР Mb)</p> </video></p>`,
  });
  buttons.push({
    title: 'Теги для вставки аудио',
    icon: 'fa-music',
    emptyPlaceholder: 'ССЫЛКА НА МУЗЫКУ.mp3',
    template: `<audio controls><source src="$selection" type="audio/mpeg">
Тег audio не поддерживается вашим браузером. <a href="$selection">Скачайте музыку</a></audio>`,
  });
  buttons.push({
    title: 'Красный, предупредительный текст',
    icon: 'fa-exclamation-triangle',
    template: '<p style="color:red;"><b>ВНИМАНИЕ!</b> $selection </p>',
  });
  buttons.push({
    title: 'Координаты',
    icon: 'fa-map-marker-alt',
    template: '<a href="geo:$selection?q=$selection">$selection</a>',
  });
  buttons.push({
    title: 'Форма ответа',
    content: '<b>ФО:</b>',
    template: '<span style="color: yellow;"><b>ФО:</b> $selection </span>',
  });
  buttons.push({
    title: 'Пример ответа',
    content: '<b>Пример:</b>',
    template: '<span style="color: yellow;"><b>Пример:</b> $selection </span>',
  });

  const colors = [
    ['#FFFFFF', 'Белый'],
    ['#00FF00', 'Лайм'],
    ['#008000', 'Зеленый'],
    ['#FF0000', 'Красный'],
    ['#FF1493', 'Пурпурно-розовый'],
    ['#FFFF00', 'Желтый'],
    ['#FFA500', 'Оранжевый'],
    ['#0000FF', 'Синий'],
    ['#800080', 'Пурпурный'],
    ['#FF00FF', 'Фуксия'],
    ['#00FFFF', 'Аква'],
  ];
  function dropdown(textarea, title, icon, items) {
    const wrapper = document.createElement('div');
    wrapper.className = 'en-colors';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'stylebutton en-color-toggle';
    toggle.title = title;
    toggle.setAttribute('aria-label', toggle.title);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = `<i class="fas ${icon}" aria-hidden="true"></i> ${title} ▾`;

    const palette = document.createElement('div');
    palette.className = items ? 'en-palette en-tools' : 'en-palette';
    palette.hidden = true;
    wrapper.append(toggle, palette);

    function close() {
      palette.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      document.removeEventListener('click', outside, true);
      document.removeEventListener('focusin', outside, true);
      document.removeEventListener('keydown', escape);
    }

    function outside(event) {
      if (!wrapper.contains(event.target)) close();
    }

    function escape(event) {
      if (event.key === 'Escape') {
        close();
        toggle.focus();
      }
    }

    toggle.onclick = () => {
      if (!palette.hidden) return close();
      palette.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      // Keep the palette inside the viewport near either edge of a narrow screen.
      palette.style.left = '0px';
      palette.style.top = '100%';
      const rect = palette.getBoundingClientRect();
      const overflow = rect.right - document.documentElement.clientWidth + 4;
      const shift = Math.max(4 - rect.left, -Math.max(0, overflow));
      palette.style.left = shift + 'px';
      if (rect.bottom > window.innerHeight && wrapper.getBoundingClientRect().top >= rect.height) {
        palette.style.top = -rect.height + 'px';
      }
      document.addEventListener('click', outside, true);
      document.addEventListener('focusin', outside, true);
      document.addEventListener('keydown', escape);
    };

    if (items) {
      for (const item of items) {
        const action = document.createElement('button');
        action.type = 'button';
        action.textContent = item.title;
        action.onclick = () => {
          close();
          item.onclick(textarea);
        };
        palette.append(action);
      }
      return wrapper;
    }

    for (const [color, name] of colors) {
      const swatch = document.createElement('button');
      swatch.type = 'button';
      swatch.className = 'en-swatch';
      swatch.title = name;
      swatch.setAttribute('aria-label', name);
      swatch.style.backgroundColor = color;
      swatch.onclick = () => {
        close();
        applyTemplate(textarea, `<span style="color: ${color}">$selection</span>`);
        toggle.firstElementChild.style.color = color;
      };
      palette.append(swatch);
    }
    return wrapper;
  }

  function showAbout() {
    const dialog = document.createElement('dialog');
    dialog.className = 'eep-about';
    dialog.setAttribute('aria-labelledby', 'eep-about-title');
    dialog.innerHTML = `
      <header>
        <strong id="eep-about-title">EnEditPanel</strong>
        <span>v${version}</span>
        <button type="button" aria-label="Закрыть" autofocus>×</button>
      </header>
      <dl>
        <dt>Автор</dt><dd>VIRUSS</dd>
        <dt>Рефакторинг</dt><dd>OldBuddy</dd>
        <dt>Telegram</dt><dd><a href="https://t.me/free_md" target="_blank" rel="noopener noreferrer">@free_md</a></dd>
      </dl>`;
    dialog.querySelector('button').onclick = () => dialog.close();
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => dialog.remove(), { once: true });
    document.body.append(dialog);
    dialog.showModal();
  }

  function aboutButton() {
    const button = document.createElement('button');
    button.type = 'button';
    button.title = 'Об авторе';
    button.textContent = button.title;
    button.className = 'stylebutton en-color-toggle';
    button.setAttribute('aria-haspopup', 'dialog');
    button.onclick = showAbout;
    return button;
  }

  // Older builds placed an unversioned toolbar next to the field.
  function previousPanel(node) {
    if (!node || node.tagName !== 'DIV') return false;
    const titles = new Set(Array.from(node.children, button => button.title));
    return ['Тег переноса строки', 'Выравнивание по центру', 'Форма ответа', 'Info']
      .every(title => titles.has(title));
  }

  function hideLegacyPanel(toolbar) {
    for (const neighbor of [toolbar.previousElementSibling, toolbar.nextElementSibling]) {
      let node = neighbor;
      while (previousPanel(node)) {
        node.hidden = true;
        node = neighbor === toolbar.previousElementSibling ? node.previousElementSibling : node.nextElementSibling;
      }
    }
  }

  function initPanels() {
    const fields = document.querySelectorAll('div.enPnl1 > textarea.textarea_blank');
    for (const textarea of fields) {
      const container = textarea.parentNode;
      let previous = container.previousElementSibling;
      while (previousPanel(previous)) previous = previous.previousElementSibling;
      if (previous?.dataset.eepVersion === version) continue;

      const toolbar = document.createElement('div');
      toolbar.className = 'buttonPanel eep-toolbar';
      toolbar.dataset.eepVersion = version;
      toolbar.append(
        dropdown(textarea, 'Цвет', 'fa-fill-drip'),
        dropdown(textarea, 'Формат', 'fa-heading', formatting),
        dropdown(textarea, 'Галерея', 'fa-photo-film', images),
        dropdown(textarea, 'Карты', 'fa-map', maps),
        aboutButton()
      );
      for (const item of buttons) {
        const button = document.createElement('div');
        button.title = item.title;
        button.className = item.content ? 'stylebutton' : 'stylebuttonico';
        button.innerHTML = item.content ?? `<i class="fas ${item.icon}"></i>`;
        button.onclick = item.onclick
          ? () => item.onclick(textarea)
          : () => applyTemplate(textarea, item.template, item.emptyPlaceholder);
        toolbar.append(button);
      }
      if (previous?.matches('.eep-toolbar[data-eep-version]')) previous.remove();
      container.before(toolbar);
      textarea.setAttribute('data-en-edit-panel', version);
      hideLegacyPanel(toolbar);
      const observer = new MutationObserver(() => {
        if (!toolbar.isConnected) observer.disconnect();
        else hideLegacyPanel(toolbar);
      });
      observer.observe(toolbar.parentNode, { childList: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPanels, { once: true });
  } else {
    initPanels();
  }
})();
