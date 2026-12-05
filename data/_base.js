/* Hàm dựng dữ liệu dùng chung cho các file chương.
   Q(câu hỏi, [lựa chọn], chỉ số đáp án đúng (0 = A), giải thích, {src: nguồn, cs: mã đề chung})
   T([tiêu đề cột], [[ô, ô…], …]) → bảng số liệu như đề gốc */
window.CHAPTERS = window.CHAPTERS || [];
window.Q = (q, o, a, e, x) => Object.assign({ q, o, a, e }, x || {});
window.T = (head, rows, cap) => '<div class="tblwrap"><table class="dt">' + (cap ? '<caption>' + cap + '</caption>' : '') +
  (head && head.length ? '<tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr>' : '') +
  rows.map(r => '<tr>' + r.map((c, i) => '<td' + (i && /^[-−$(\d.,%\s)]+$/.test(String(c)) ? ' class="n"' : '') + '>' + c + '</td>').join('') + '</tr>').join('') + '</table></div>';
window.F = s => '<div class="formula">' + s + '</div>';
