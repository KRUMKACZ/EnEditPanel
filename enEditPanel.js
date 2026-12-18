(() => {
  const version = 'v 18.12.26';

  if (!document.getElementById('en-edit-panel-styles')) {
    document.head.insertAdjacentHTML('beforeend',
      '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/fontawesome.min.css" integrity="sha512-UuQ/zJlbMVAw/UU8vVBhnI4op+/tFOpQZVT+FormmIEhRSCnJWyHiBbEVgM4Uztsht41f3FzVWgLuwzUqOObKw==" crossorigin="anonymous" referrerpolicy="no-referrer" />'
    );
    document.head.insertAdjacentHTML('beforeend',
      '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/solid.min.css" integrity="sha512-Hp+WwK4QdKZk9/W0ViDvLunYjFrGJmNDt6sCflZNkjgvNq9mY+0tMbd6tWMiAlcf1OQyqL4gn2rYp7UsfssZPA==" crossorigin="anonymous" referrerpolicy="no-referrer" />'
    );

    document.head.insertAdjacentHTML('beforeend',
      `
<style id="en-edit-panel-styles">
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
    font-size: 15px;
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
    template: '<p style="color:yellow; text-align: center;">$selection</p>',
  });
  buttons.push({
    title: 'Выравнивание по правому краю',
    icon: 'fa-align-right',
    template: '<p style="color:yellow; text-align: right;">$selection</p>',
  });
  buttons.push({
    title: 'Выравнивание по ширине',
    icon: 'fa-align-justify',
    template: '<p style="color:yellow; text-align: justify;">$selection</p>',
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
  function createColorPicker(textarea) {
    const wrapper = document.createElement('div');
    wrapper.className = 'en-colors';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'stylebutton en-color-toggle';
    toggle.title = 'Цвет текста';
    toggle.setAttribute('aria-label', toggle.title);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<i class="fas fa-fill-drip"></i> ▾';

    const palette = document.createElement('div');
    palette.className = 'en-palette';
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

  const author = {
    title: 'Info',
    icon: 'fa-info',
    onclick: () =>
      alert(`EnEditPanel ${version} - панель редактирования заданий игрового движка Encounter.

Предложения по улучшению и расширению функционала панели пишем: ТГ: @free_md

© 2019 Viruss // Refactoring - OldBuddy // arena.en.cx`),
  };

  function initPanels() {
    const fields = document.querySelectorAll('div.enPnl1 > textarea.textarea_blank');
    for (const textarea of fields) {
      if (textarea.hasAttribute('data-en-edit-panel')) continue;
      const toolbar = document.createElement('div');
      toolbar.className = 'buttonPanel';
      for (const item of [...buttons, author]) {
        if (item === author) toolbar.append(createColorPicker(textarea));
        const button = document.createElement('div');
        button.title = item.title;
        button.className = item.content ? 'stylebutton' : 'stylebuttonico';
        button.innerHTML = item.content ?? `<i class="fas ${item.icon}"></i>`;
        button.onclick = item.onclick
          ? () => item.onclick(textarea)
          : () => applyTemplate(textarea, item.template, item.emptyPlaceholder);
        toolbar.append(button);
      }
      textarea.parentNode.before(toolbar);
      textarea.setAttribute('data-en-edit-panel', '');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPanels, { once: true });
  } else {
    initPanels();
  }
})();
