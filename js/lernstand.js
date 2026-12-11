/* =====================================================================
   Lernstand an die Ausbilder melden (Google Formular)
   ---------------------------------------------------------------------
   - Beim ersten Öffnen eines Trainers muss man seinen Namen eingeben,
     vorher kann man nicht üben (Pflicht, so gewünscht).
   - Nach jeder fertigen Runde (Zuordnen / Quiz) wird eine Zeile an das
     Google Formular geschickt. Die Antworten landen in der Tabelle des
     Formular-Besitzers; die Teilnehmer sehen sie nicht.
   - Solange unten keine Formular-Adresse eingetragen ist, wird nichts
     geschickt (Name wird trotzdem schon abgefragt).
   ===================================================================== */
const LERNSTAND = (() => {

  /* ---- 1. Formular-Daten (aus dem „vorausgefüllten Link“) ---- */
  const FORM = {
    url: 'https://docs.google.com/forms/d/e/1FAIpQLScvI-DYKzuKdhlcNv9tVzsfFHfGv7Voorn4vPrP0RThKlGA3w/formResponse',
    felder: {           // entry-Nummern der Fragen im Formular
      name:     'entry.103238734',
      fahrzeug: 'entry.1899850793',
      modus:    'entry.956101143',
      runde:    'entry.1990195555',
      gekonnt:  'entry.444536074',
      richtig:  'entry.1783716705'
    }
  };

  /* ---- 2. Name merken (gilt für TLF und LF gemeinsam) ---- */
  const KEY = 'aple_name';          // '' = noch kein Name
  const get = () => { try { const v = localStorage.getItem(KEY) || ''; return v === '-' ? '' : v } catch (e) { return '' } };
  const needsName = () => !!FORM.url && !get();
  const set = v  => { try { localStorage.setItem(KEY, v) } catch (e) {} };
  const esc = s  => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  /* ---- 3. Aussehen ---- */
  const css = document.createElement('style');
  css.textContent = `
    .ls-ask{border-left:4px solid var(--red)}
    .ls-ask h3{margin:0 0 4px}
    .ls-row{display:flex;gap:8px;margin-top:12px}
    .ls-row input{flex:1;min-width:0;font:inherit;font-size:1rem;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:#faf9f7}
    .ls-row input:focus{outline:2px solid var(--red);border-color:transparent}
    .ls-me{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:.88rem;color:var(--muted);margin:-4px 0 14px;padding:0 4px}
    .ls-me b{color:var(--ink)}
    .ls-me button{background:none;border:0;padding:0;color:var(--red);font:inherit;font-weight:600;cursor:pointer}
    @media (max-width:560px){.ls-row{flex-direction:column}.ls-row .btn{width:100%}}`;
  document.head.appendChild(css);

  /* ---- 4. Bausteine für die Startansicht des Trainers ---- */
  function panelHTML() {
    if (!FORM.url) return '';      // erst anzeigen, wenn das Formular eingetragen ist
    const n = get();
    if (!n) return `
      <div class="panel ls-ask">
        <h3>Wie heißt du?</h3>
        <p class="small muted" style="margin:0">Damit die Ausbilder sehen, wie weit du bist: Nach jeder Runde wird dein Ergebnis
        (Name, Fahrzeug, Punkte, Datum) an die BTF Traisen geschickt. Nur die Ausbilder sehen das, nicht die anderen Teilnehmer.
        Bitte gib deinen Namen ein, dann geht's los.</p>
        <div class="ls-row"><input id="ls-in" type="text" maxlength="40" autocomplete="name" placeholder="Vor- und Nachname">
        <button class="btn" id="ls-ok">Speichern</button></div>
      </div>`;
    return `<div class="ls-me"><span>Angemeldet als <b>${esc(n)}</b> · Ergebnisse gehen an die Ausbilder</span><button id="ls-chg">ändern</button></div>`;
  }

  function bind(root, refresh) {
    const ok = root.querySelector('#ls-ok'), inp = root.querySelector('#ls-in');
    if (ok) {
      const save = () => { const v = inp.value.trim().replace(/\s+/g, ' '); if (!v) { inp.focus(); return } set(v); refresh() };
      ok.onclick = save;
      inp.onkeydown = e => { if (e.key === 'Enter') save() };
    }
    const ch = root.querySelector('#ls-chg'); if (ch) ch.onclick = () => { set(''); refresh() };
  }

  /* ---- 5. Ergebnis einer Runde abschicken ---- */
  function send(d) {
    const n = get();
    if (!n || !FORM.url) return;
    const werte = { name: n, fahrzeug: d.fahrzeug, modus: d.modus, runde: d.runde, gekonnt: d.gekonnt, richtig: d.richtig };
    const body = new URLSearchParams();
    for (const k in FORM.felder) if (FORM.felder[k]) body.append(FORM.felder[k], werte[k]);
    try { fetch(FORM.url, { method: 'POST', mode: 'no-cors', body }).catch(() => {}) } catch (e) {}
  }

  return { panelHTML, bind, send, needsName, name: get };
})();
