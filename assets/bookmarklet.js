(() => {
  'use strict';
  const run = async () => {
  const HOST = 'imigresen-online.imi.gov.my';
  if (location.hostname !== HOST || !document.forms.permohonan) {
    if (confirm('MDAC 공식 등록 페이지가 아닙니다. 그쪽으로 이동할까요?\n이동한 뒤 북마크를 다시 눌러 주세요.\n\nThis is not the official MDAC registration page. Go there now?\nClick the bookmark again after it loads.')) location.href = 'https://' + HOST + '/mdac/main?registerMain';
    return;
  }
  const KEY = 'mdacDefaults';
  const TEXT = ['name', 'passNo', 'email', 'confirmEmail', 'mobile', 'accommodationAddress1', 'accommodationAddress2'];
  const DATE = ['dob', 'passExpDte'];
  /* 순서가 중요하다: 국적을 바꾸면 전화 국가코드 목록을, 주를 바꾸면 도시 목록을 서버에서 다시 불러온다 */
  const SELECT = ['sex', 'pob', 'nationality', 'region', 'trvlMode', 'embark', 'accommodationStay', 'accommodationState', 'accommodationCity'];
  const LAST = ['accommodationPostcode'];
  const byId = (id) => document.getElementById(id);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const idle = async () => { await sleep(150); for (let i = 0; i < 100 && window.jQuery && jQuery.active > 0; i++) await sleep(100); };
  const read = () => {
    const d = {};
    for (const id of [...TEXT, ...DATE, ...SELECT, ...LAST]) {
      const el = byId(id);
      if (el && el.value) d[id] = el.tagName === 'INPUT' && el.classList.contains('uppercase') ? el.value.toUpperCase() : el.value;
    }
    return d;
  };
  const save = () => {
    const d = read();
    if (!d.name || !d.passNo) { alert('이름과 여권번호를 먼저 입력한 뒤 다시 누르세요.\nEnter at least your name and passport number first.'); return; }
    localStorage.setItem(KEY, JSON.stringify(d));
    alert('저장했습니다 (' + Object.keys(d).length + '개 칸). 입국일·출국일·편명은 저장하지 않습니다.\nSaved ' + Object.keys(d).length + ' fields. Dates and flight number are not saved.');
  };
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (!saved) { if (confirm('저장된 기본 정보가 없습니다. 지금 화면에 입력된 값을 저장할까요?\nNo saved details yet. Save what is on the form now?')) save(); return; }
  if (!confirm('저장된 기본 정보로 채울까요?\n(취소하면 지금 화면 값으로 다시 저장할지 묻습니다)\n\nFill the form with your saved details?\n(Cancel to overwrite them with what is on the form now)')) {
    if (confirm('지금 화면의 값으로 기본 정보를 덮어쓸까요?\nOverwrite saved details with the current form?')) save();
    return;
  }
  const setText = (id) => {
    const el = byId(id);
    if (!el || saved[id] == null) return;
    el.value = saved[id];
    el.dispatchEvent(new Event('input', { bubbles: true }));
  };
  const missing = [];
  TEXT.forEach(setText);
  for (const id of DATE) {
    if (!saved[id]) continue;
    const $el = jQuery('#' + id);
    $el.val(saved[id]);
    try { $el.datepicker('update', saved[id]); } catch (e) {}
  }
  for (const id of SELECT) {
    const el = byId(id);
    const v = saved[id];
    if (!el || !v) continue;
    if (![...el.options].some((o) => o.value === v)) { missing.push(id); continue; }
    el.value = v;
    el.dispatchEvent(new Event('change', { bubbles: true }));
    await idle();
  }
  LAST.forEach(setText);
  alert('채웠습니다. / Filled.' + (missing.length ? '\n선택지를 못 찾은 칸 / Not found: ' + missing.join(', ') : '') + '\n입국일·출국일·편명, 캡차, 제출은 직접 해 주세요.\nPlease enter the dates and flight number, solve the captcha and submit yourself.');
};
  const href = 'javascript:' + encodeURIComponent('(' + run.toString() + ')();');
  const bookmark = document.getElementById('bm');
  const copy = document.getElementById('copy');
  const status = document.getElementById('install-status');
  const fallback = document.getElementById('copy-fallback');
  const field = document.getElementById('bookmark-url');
  const korean = document.documentElement.lang === 'ko';
  bookmark.href = href;
  copy.disabled = false;
  bookmark.addEventListener('click', (event) => {
    event.preventDefault();
    status.textContent = korean
      ? '이 버튼을 북마크바로 끌어다 놓으세요. 설치한 북마크는 공식 MDAC 등록 페이지에서 실행합니다.'
      : 'Drag this button to your bookmarks bar. Run the saved bookmark on the official MDAC registration page.';
  });
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(href);
      fallback.hidden = true;
      status.textContent = korean
        ? '복사했습니다. 새 북마크의 URL 칸에 붙여넣으세요.'
        : 'Copied. Paste it into the URL field of a new bookmark.';
    } catch {
      fallback.hidden = false;
      field.value = href;
      field.focus();
      field.select();
      status.textContent = korean
        ? '자동 복사를 사용할 수 없습니다. 아래 주소를 직접 복사해 새 북마크의 URL 칸에 붙여넣으세요.'
        : 'Automatic copying is unavailable. Copy the address below into the URL field of a new bookmark.';
    }
  });
})();
