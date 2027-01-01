/* VHD helpers. The theme toggle and the section bar live in ../../assets/site.js. */

/* Class-of-recommendation chip: cls('IIa', 'B') -> <span class="chip cls-IIa">IIa · B</span> */
function chip(cls, level) {
  var key = cls === 'KSE' ? 'KR' : (cls === '—' ? 'none' : cls);
  var label = level ? cls + ' · ' + level : cls;
  return '<span class="chip cls-' + key + '">' + label + '</span>';
}
