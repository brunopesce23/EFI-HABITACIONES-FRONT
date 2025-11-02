export const onlyDigits = (s) => String(s || '').replace(/\D/g, '');

// DNI
export const normalizeDNI = (s) => onlyDigits(s);
export const isValidDNI = (s) => /^\d{7,8}$/.test(normalizeDNI(s));
export const formatDNI = (s) => {
  const d = normalizeDNI(s);
  if (!d) return '';
  if (d.length <= 3) return d;
  if (d.length <= 6) return d.replace(/(\d{1,3})(\d{1,3})/, '$1.$2');
  return d.replace(/(\d{1,3})(\d{3})(\d{3})$/, '$1.$2.$3');
};

// Celular AR
export const normalizeCellAR = (s) => onlyDigits(s);
export const isValidCellAR = (s) => {
  const d = normalizeCellAR(s);
  return d.length >= 10 && d.length <= 13;
};
export const formatCellAR = (s) => {
  const digits = normalizeCellAR(s);
  if (!digits) return '';
  if (digits.startsWith('54')) {
    let rest = digits.slice(2);
    let pref = '+54 ';
    if (rest.startsWith('9')) { pref += '9 '; rest = rest.slice(1); }
    const area = rest.slice(0, 3);
    const num = rest.slice(3);
    if (num.length > 4) return `${pref}${area} ${num.slice(0, num.length - 4)}-${num.slice(-4)}`;
    return `${pref}${area} ${num}`;
  }
  if (digits.length >= 10) {
    const area = digits.slice(0, 3);
    const num = digits.slice(3);
    if (num.length > 4) return `${area} ${num.slice(0, num.length - 4)}-${num.slice(-4)}`;
    return `${area} ${num}`;
  }
  return digits;
};
