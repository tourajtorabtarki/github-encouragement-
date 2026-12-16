// Tina GitHub Encouragement — language-pack tools (download / edit / import).
// Pure functions, no DOM: browser + Node tests. Custom pack = untrusted:
// validate shape, escape text, English fallback, safety strings only after
// second-person review (meta.safetyReviewed === true).
(function (global) {
  'use strict';
  var CODE_RE = /^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/;
  function isObj(x) { return x !== null && typeof x === 'object' && !Array.isArray(x); }
  function isStr(x) { return typeof x === 'string'; }
  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/&lt;(\/?)(code|b)&gt;/g, '<$1$2>');
  }
  function validatePack(input, reference) {
    var errors = [], missing = [];
    if (!isObj(input)) return { ok: false, errors: ['pack is not a JSON object'], missing: [], pack: null };
    var meta = input.meta;
    if (!isObj(meta)) errors.push('meta is missing');
    else {
      if (!isStr(meta.code) || !CODE_RE.test(meta.code)) errors.push('meta.code must look like "tr", "ar" or "pt-BR"');
      if (!isStr(meta.name) || !meta.name.trim()) errors.push('meta.name is missing');
      if (meta.dir !== 'rtl' && meta.dir !== 'ltr') errors.push('meta.dir must be "rtl" or "ltr"');
    }
    if (input.ui !== undefined && !isObj(input.ui)) errors.push('ui must be an object');
    var ui = isObj(input.ui) ? input.ui : {};
    Object.keys(reference.ui).forEach(function (k) {
      var val = ui[k];
      if (val === undefined || val === '') missing.push('ui.' + k);
      else if (!isStr(val)) errors.push('ui.' + k + ' must be a string');
    });
    if (input.missions === undefined) missing.push('missions');
    else if (!Array.isArray(input.missions)) errors.push('missions must be a list');
    else {
      if (input.missions.length < reference.missions.length) missing.push('missions (short)');
      input.missions.forEach(function (m, i) {
        if (!isObj(m)) { errors.push('missions[' + i + '] must be an object'); return; }
        ['title', 'body', 'badge', 'cheer'].forEach(function (k) {
          if (m[k] !== undefined && !isStr(m[k])) errors.push('missions[' + i + '].' + k + ' must be a string');
        });
        if (m.steps !== undefined && (!Array.isArray(m.steps) || m.steps.some(function (x) { return !isStr(x); })))
          errors.push('missions[' + i + '].steps must be a list of strings');
      });
    }
    if (input.safety !== undefined && !isObj(input.safety)) errors.push('safety must be an object');
    return { ok: errors.length === 0, errors: errors, missing: missing, pack: errors.length === 0 ? input : null };
  }
  function mergePack(custom, fallback) {
    function pick(val, ref) { return isStr(val) && val ? val : ref; }
    var ui = {};
    Object.keys(fallback.ui).forEach(function (k) { ui[k] = pick(isObj(custom.ui) ? custom.ui[k] : undefined, fallback.ui[k]); });
    var missions = fallback.missions.map(function (ref, i) {
      var m = Array.isArray(custom.missions) && isObj(custom.missions[i]) ? custom.missions[i] : {};
      return {
        id: ref.id, icon: pick(m.icon, ref.icon),
        title: pick(m.title, ref.title), body: pick(m.body, ref.body),
        steps: ref.steps.map(function (s, j) { return Array.isArray(m.steps) ? pick(m.steps[j], s) : s; }),
        badge: pick(m.badge, ref.badge), cheer: pick(m.cheer, ref.cheer)
      };
    });
    var reviewed = isObj(custom.meta) && custom.meta.safetyReviewed === true;
    return {
      meta: { code: custom.meta.code, name: custom.meta.name, dir: custom.meta.dir,
              reviewed: custom.meta.reviewed === true, safetyReviewed: reviewed, custom: true },
      ui: ui, missions: missions,
      safety: reviewed && isObj(custom.safety)
        ? { secrets: pick(custom.safety.secrets, fallback.safety.secrets),
            public: pick(custom.safety.public, fallback.safety.public),
            reviewNote: pick(custom.safety.reviewNote, fallback.safety.reviewNote) }
        : JSON.parse(JSON.stringify(fallback.safety))
    };
  }
  function blankTemplate(reference) {
    function blank(v) {
      if (Array.isArray(v)) return v.map(blank);
      if (isObj(v)) { var o = {}; Object.keys(v).forEach(function (k) { o[k] = blank(v[k]); }); return o; }
      return '';
    }
    var t = blank(reference);
    t.meta = { code: 'xx', name: 'Your language', dir: 'ltr', reviewed: false, safetyReviewed: false };
    t.missions = reference.missions.map(function (m, i) {
      var b = t.missions[i]; b.id = m.id; b.icon = m.icon; return b;
    });
    return t;
  }
  var api = { validatePack: validatePack, mergePack: mergePack, blankTemplate: blankTemplate, escapeHtml: escapeHtml };
  global.TINA_PACK_TOOLS = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
