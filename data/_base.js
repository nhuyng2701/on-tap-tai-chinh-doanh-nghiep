/* Hàm dựng dữ liệu dùng chung cho các file chương.
   Q(câu hỏi, [lựa chọn], chỉ số đáp án đúng (0 = A), giải thích, {src: nguồn, cs: mã đề chung})
   T([tiêu đề cột], [[ô, ô…], …]) → bảng số liệu như đề gốc */
window.CHAPTERS = window.CHAPTERS || [];
window.Q = (q, o, a, e, x) => Object.assign({ q, o, a, e }, x || {});
window.T = (head, rows, cap) => '<div class="tblwrap"><table class="dt">' + (cap ? '<caption>' + cap + '</caption>' : '') +
  (head && head.length ? '<tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr>' : '') +
  rows.map(r => '<tr>' + r.map((c, i) => '<td' + (i && /^[-−$(\d.,%\s)]+$/.test(String(c)) ? ' class="n"' : '') + '>' + c + '</td>').join('') + '</tr>').join('') + '</table></div>';
/* F('…') → khung công thức dễ đọc:
   - {tử}/{mẫu} → phân số xếp chồng (lồng nhau được);
   - "Nhãn: công thức" → nhãn nhỏ phía trên; vế trái dấu "=" đầu tiên được tô đậm;
   - nhiều công thức cách nhau bởi ";␣␣" → mỗi công thức một dòng; ",␣␣ghi chú" → ghi chú nhỏ;
   - công thức dài có nhiều dấu "=" → mỗi vế một dòng. */
window.F = s => {
  const frac = t => { let p; do { p = t; t = t.replace(/\{([^{}]*)\}\/\{([^{}]*)\}/g, '<span class="frac"><span>$1</span><span>$2</span></span>'); } while (t !== p); return t; };
  const one = part => {
    let note = '';
    const nm = /^(.*?),\s{2,}(.+)$/.exec(part); if (nm) { part = nm[1]; note = nm[2]; }
    let label = '';
    const lm = /^([^=<{]{2,60}?):\s+(.*)$/.exec(part); if (lm) { label = lm[1]; part = lm[2]; }
    const plain = part.replace(/<[^>]+>/g, '').replace(/[{}]/g, '');
    const sides = part.split(' = ');
    let body;
    if (sides.length === 1) body = frac(part);
    else {
      const lhs = '<b class="lhs">' + frac(sides[0]) + '</b>';
      if (sides.length > 2 && plain.length > 60) body = lhs + ' = ' + frac(sides[1]) + sides.slice(2).map(x => '<br><span class="eqc">= ' + frac(x) + '</span>').join('');
      else body = lhs + ' = ' + sides.slice(1).map(frac).join(' = ');
    }
    return '<div class="fl">' + (label ? '<small class="flabel">' + label + '</small>' : '') + '<div class="fbody">' + body + '</div>' + (note ? '<small class="fnote">' + note + '</small>' : '') + '</div>';
  };
  return '<div class="formula">' + s.split(/;\s{2,}/).map(one).join('') + '</div>';
};
