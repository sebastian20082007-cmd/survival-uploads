document.querySelectorAll('.blick').forEach(function (b) {
  var r = b.querySelector('input'), setze = function () { b.style.setProperty('--p', r.value); };
  r.value = 50; r.addEventListener('input', setze); setze();
});
var jetzt = new Date(), bald = null;
var tag = function (d) { return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }); };
document.querySelectorAll('[data-publish]').forEach(function (w) {
  var d = new Date(w.dataset.publish), da = d <= jetzt, s = w.querySelector('.bald');
  w.querySelector('a').hidden = !da; s.hidden = da; s.textContent = 'Out on ' + tag(d);
  if (!da && (!bald || d < bald.d)) bald = { d: d, t: w.dataset.titel };
});
if (bald) { var n = document.querySelector('.naechster'); n.textContent = 'Next film on ' + tag(bald.d) + ': ' + bald.t; n.hidden = false; }
