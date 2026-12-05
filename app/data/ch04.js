CHAPTERS.push({
  id: 'ch4', num: 4, title: 'Phương pháp định giá dòng tiền chiết khấu', short: 'Giá trị tiền tệ theo thời gian',
  desc: 'FV, PV, ghép lãi nhiều kỳ, APR và EAR, ghép lãi liên tục, dòng tiền đều, dòng tiền đều vĩnh viễn và tăng trưởng.',
  docs: [{ type: 'Slide', file: 'C04 - Dinh gia dong tien chiet khau.pdf' }],
  theory: [
    { h: 'Giá trị tương lai và giá trị hiện tại (một kỳ, nhiều kỳ)', html: `${F('Lãi kép: FV<sub>t</sub> = PV × (1 + r)<sup>t</sup>')}${F('PV = {FV}/{(1 + r)<sup>t</sup>}')}
      ${F('Lãi đơn: FV<sub>t</sub> = PV × (1 + r × t)')}
      <ul><li><b>Lãi đơn</b>: lãi chỉ tính trên số tiền gốc ban đầu, mỗi kỳ nhận cùng một khoản lãi PV × r.</li>
      <li>Ví dụ: gửi $1.000, lãi suất 8%/năm trong 5 năm → lãi đơn: FV = 1.000 × (1 + 0,08 × 5) = <b>$1.400</b>; lãi kép: FV = 1.000 × 1,08<sup>5</sup> = <b>$1.469,33</b>. Chênh lệch $69,33 là lãi trên lãi.</li></ul>
      <ul><li>(1 + r)<sup>t</sup> là <b>thừa số giá trị tương lai</b>; 1/(1 + r)<sup>t</sup> là <b>thừa số chiết khấu</b>. Thời gian t là số mũ.</li>
      <li><b>Lãi kép</b>: lãi được tính trên cả lãi đã nhận (lãi trên lãi). Vì vậy tăng gấp đôi thời gian thì số tiền lãi tăng <b>hơn</b> gấp đôi.</li>
      <li>Tìm lãi suất: r = (FV/PV)<sup>1/t</sup> − 1. Tìm số kỳ: t = ln(FV/PV) / ln(1 + r).</li>
      <li>Quy tắc 72: thời gian để tiền tăng gấp đôi ≈ 72 / (r × 100).</li></ul>` },
    { h: 'Giá trị hiện tại ròng (NPV) và nhiều dòng tiền', html: `${F('NPV = −C<sub>0</sub> + Σ {C<sub>t</sub>}/{(1 + r)<sup>t</sup>}')}
      <p>Với chuỗi dòng tiền không đều: chiết khấu từng dòng tiền về hiện tại rồi cộng lại (hoặc ghép lãi từng dòng tiền về thời điểm tương lai). Chấp nhận khoản đầu tư khi NPV &gt; 0.</p>` },
    { h: 'Ghép lãi nhiều lần trong năm: APR và EAR', html: `${F('FV = C<sub>0</sub> × (1 + {r}/{m})<sup>m·T</sup>')}${F('EAR = (1 + {APR}/{m})<sup>m</sup> − 1')}
      <ul><li><b>APR (lãi suất công bố năm, stated rate)</b>: lãi suất danh nghĩa chưa tính ghép lãi. <b>EAR</b>: lãi suất thực tế sau khi tính ghép lãi – dùng để so sánh các khoản vay/đầu tư.</li>
      <li>Ghép lãi càng nhiều lần, EAR càng cao. Người đi vay chọn EAR thấp nhất; người gửi tiền chọn EAR cao nhất.</li></ul>
      ${F('Ghép lãi liên tục: FV = C<sub>0</sub> × e<sup>r·T</sup>;  EAR = e<sup>r</sup> − 1')}` },
    { h: 'Dòng tiền đều vĩnh viễn (perpetuity)', html: `${F('Dòng tiền đều vĩnh viễn: PV = {C}/{r}')}${F('Tăng trưởng vĩnh viễn: PV = {C<sub>1</sub>}/{r − g},  với r &gt; g')}
      <ul><li>C<sub>1</sub> là dòng tiền <b>một kỳ sau</b> thời điểm định giá. Nếu dòng tiền đầu tiên xuất hiện ở năm 2 thì công thức cho giá trị tại năm 1, cần chiết khấu thêm 1 năm.</li>
      <li>Ví dụ: trái phiếu consol trả $50/năm mãi mãi, r = 2,9% → PV = 50/0,029 = $1.724,14.</li></ul>` },
    { h: 'Dòng tiền đều (annuity)', html: `${F('PV = C × {1 − {1}/{(1 + r)<sup>T</sup>}}/{r}')}${F('FV = C × {(1 + r)<sup>T</sup> − 1}/{r}')}
      ${F('Dòng tiền đều tăng trưởng: PV = {C<sub>1</sub>}/{r − g} × [1 − ({1 + g}/{1 + r})<sup>T</sup>]')}
      <ul><li><b>Dòng tiền đều cuối kỳ</b> (ordinary annuity): khoản đầu tiên ở cuối kỳ 1 – hai công thức trên.</li>
      <li>Dòng tiền theo tháng: dùng r/12 và số kỳ = số năm × 12.</li></ul>
      <h4>Dòng tiền đều đầu kỳ (annuity due)</h4>
      ${F('Giá trị hiện tại: PV<sub>đầu kỳ</sub> = C × {1 − (1 + r)<sup>−t</sup>}/{r} × (1 + r)')}
      ${F('Giá trị tương lai: FV<sub>đầu kỳ</sub> = C × {(1 + r)<sup>t</sup> − 1}/{r} × (1 + r)')}
      <ul><li>Mỗi khoản tiền đến <b>sớm hơn một kỳ</b> so với dòng tiền đều cuối kỳ (khoản đầu tiên nhận/trả ngay hôm nay) nên giá trị = dòng tiền đều cuối kỳ × (1 + r).</li>
      <li>Nhận biết: đề có “đầu mỗi năm”, “trả ngay hôm nay”, “trả trước”, tiền thuê nhà, học phí, phí bảo hiểm…</li>
      <li>Ví dụ: $1.000 mỗi năm trong 5 năm, r = 10%, trả đầu mỗi năm → PV = 3.790,79 × 1,1 = <b>$4.169,87</b>; FV = 6.105,10 × 1,1 = <b>$6.715,61</b>.</li></ul>
      <h4>Dòng tiền đều trì hoãn (delayed annuity)</h4>
      ${F('Dòng tiền đều trì hoãn: PV = C × {1 − (1 + r)<sup>−t</sup>}/{r} × (1 + r)<sup>−k</sup>')}
      ${F('Số khoản tiền: t = y − x + 1,  x = năm nhận khoản đầu tiên (số năm nhỏ hơn trong đề), y = năm nhận khoản cuối cùng (số năm lớn hơn);  Số năm trì hoãn: k = y − t,  (= x − 1)')}
      <ul><li>Phần C × [1 − (1 + r)<sup>−t</sup>]/r cho giá trị của t khoản tiền tại <b>năm k</b> (một năm trước khoản đầu tiên); nhân thêm (1 + r)<sup>−k</sup> để đưa về hiện tại.</li>
      <li>Ví dụ: nhận $5.000 mỗi năm từ năm 3 đến năm 7, r = 10% → x = 3, y = 7; t = 7 − 3 + 1 = 5; k = 7 − 5 = 2.<br>PV = 5.000 × [1 − 1,1<sup>−5</sup>]/0,1 × 1,1<sup>−2</sup> = 18.953,93 × 0,826446 = <b>$15.664,41</b>.</li></ul>
      <p class="tip">Nhận biết PV hay FV: đề hỏi “giá trị hôm nay/bây giờ/khi bắt đầu” → PV; hỏi “sẽ có bao nhiêu vào cuối năm thứ n/khi nghỉ hưu” → FV.</p>` },
    { h: 'Khoản vay trả góp (amortized loan)', html: `<ul><li><b>Khoản vay chiết khấu thuần</b>: trả một lần cả gốc lẫn lãi khi đáo hạn. <b>Khoản vay trả lãi định kỳ</b>: trả lãi mỗi kỳ, gốc trả khi đáo hạn.</li>
      <li><b>Khoản vay trả góp</b>: mỗi kỳ trả một khoản cố định gồm lãi và một phần gốc; khoản trả = PV khoản vay / thừa số PV dòng tiền đều.</li>
      <li>Lãi suất ngầm của khoản vay trả dần không đều: tìm r sao cho PV các khoản trả bằng số tiền vay (thử – sai hoặc dùng máy tính tài chính).</li></ul>` }
  ],
  cases: {
    pv3: `<b>Bài 3 – Tính giá trị hiện tại</b>${T(['Trường hợp', 'Thời gian', 'Lãi suất', 'Giá trị tương lai'], [['1', '17 năm', '9%', '$16.832'], ['2', '9 năm', '7%', '$48.318'], ['3', '23 năm', '13%', '$886.073'], ['4', '35 năm', '21%', '$550.164']])}`,
    r4: `<b>Bài 4 – Tính lãi suất</b>${T(['Trường hợp', 'Giá trị hiện tại', 'Thời gian', 'Giá trị tương lai'], [['1', '$181', '8 năm', '$317'], ['2', '$335', '13 năm', '$1.080'], ['3', '$48.000', '11 năm', '$185.382'], ['4', '$40.353', '25 năm', '$531.618']])}`,
    ear15: `<b>Bài 15 – Tính EAR</b>${T(['Trường hợp', 'APR', 'Số lần ghép lãi'], [['1', '7,8%', 'Hàng quý'], ['2', '15,3%', 'Hàng tháng'], ['3', '12,4%', 'Hàng ngày'], ['4', '11,4%', 'Liên tục']])}`,
    mendez: `<b>Bài 11 – Mendez Co.</b>${T(['Năm', 'Dòng tiền'], [['1', '$470'], ['2', '$610'], ['3', '$735'], ['4', '$920']])}`
  },
  quiz: [
    Q('Giá trị tương lai của $1.640 ghép lãi hằng năm trong 10 năm với lãi suất 5% là:', ['$2.460,00', '$2.671,39', '$4.253,74', '$2.511,26'], 1, 'FV = 1.640 × 1,05<sup>10</sup> = <b>$2.671,39</b>.', { src: 'Bài 2 – Ch.4' }),
    Q('Giá trị tương lai của $1.640 trong 20 năm với lãi suất 5% là $4.351,41, trong khi 10 năm là $2.671,39. Vì sao tiền lãi 20 năm không chỉ gấp đôi tiền lãi 10 năm?', ['Vì lãi suất tăng theo thời gian', 'Vì lãi kép: lãi được tính trên cả tiền lãi đã tích lũy', 'Vì có lạm phát', 'Vì sai số làm tròn'], 1, 'Lãi 10 năm = 1.031,39; lãi 20 năm = 2.711,41 &gt; 2 × 1.031,39 do “lãi trên lãi”.', { src: 'Bài 2 – Ch.4' }),
    Q('Giá trị hiện tại ở trường hợp 1 (17 năm, 9%, FV $16.832) là:', ['$3.889,42', '$7.093,19', '$4.239,47', '$5.322,10'], 0, 'PV = 16.832/1,09<sup>17</sup> = <b>$3.889,42</b>. Các trường hợp còn lại: $26.281,79; $53.292,40; $696,63.', { src: 'Bài 3 – Ch.4', cs: 'pv3' }),
    Q('Giá trị hiện tại ở trường hợp 4 (35 năm, 21%, FV $550.164) là:', ['$696,63', '$1.248,50', '$5.501,64', '$26.198,29'], 0, 'PV = 550.164/1,21<sup>35</sup> = <b>$696,63</b> – lãi suất cao và thời gian dài làm giá trị hiện tại rất nhỏ.', { src: 'Bài 3 – Ch.4', cs: 'pv3' }),
    Q('Lãi suất ở trường hợp 1 ($181 → $317 sau 8 năm) là:', ['9,42%', '7,26%', '6,13%', '8,00%'], 1, 'r = (317/181)<sup>1/8</sup> − 1 = <b>7,26%</b>. Các trường hợp còn lại: 9,42%; 13,07%; 10,86%.', { src: 'Bài 4 – Ch.4', cs: 'r4' }),
    Q('Lãi suất ở trường hợp 3 ($48.000 → $185.382 sau 11 năm) là:', ['10,86%', '13,07%', '12,46%', '14,50%'], 1, 'r = (185.382/48.000)<sup>1/11</sup> − 1 = <b>13,07%</b>.', { src: 'Bài 4 – Ch.4', cs: 'r4' }),
    Q('Giá của một trái phiếu consol trả $50 mỗi năm mãi mãi (khoản đầu tiên sau 1 năm), lãi suất thị trường 2,9% là:', ['$1.450,00', '$1.724,14', '$1.774,14', '$5.000,00'], 1, 'PV dòng tiền đều vĩnh viễn = C/r = 50/0,029 = <b>$1.724,14</b>.', { src: 'Bài 9 – Ch.4' }),
    Q('Giá trị tương lai của $4.250 ghép lãi liên tục trong 9 năm với APR 12% là:', ['$12.514,89', '$11.786,26', '$8.840,00', '$13.205,42'], 0, 'FV = 4.250 × e<sup>0,12×9</sup> = 4.250 × e<sup>1,08</sup> = <b>$12.514,89</b>. Các câu còn lại: 5 năm 8% → $6.340,25; 17 năm 5% → $9.943,50; 10 năm 9% → $10.453,31.', { src: 'Bài 10 – Ch.4' }),
    Q('Giá trị hiện tại của các dòng tiền Mendez với lãi suất chiết khấu 10% là:', ['$2.735,00', '$2.111,99', '$1.758,27', '$1.550,39'], 1, 'PV = 470/1,1 + 610/1,1<sup>2</sup> + 735/1,1<sup>3</sup> + 920/1,1<sup>4</sup> = <b>$2.111,99</b>.', { src: 'Bài 11 – Ch.4', cs: 'mendez' }),
    Q('Giá trị hiện tại của các dòng tiền Mendez ở lãi suất 18% và 24% lần lượt là:', ['$1.758,27 và $1.550,39', '$1.840,12 và $1.602,77', '$1.550,39 và $1.758,27', '$2.111,99 và $1.758,27'], 0, 'Lãi suất chiết khấu càng cao, PV càng nhỏ: 18% → <b>$1.758,27</b>; 24% → <b>$1.550,39</b>.', { src: 'Bài 11 – Ch.4', cs: 'mendez' }),
    Q('EAR của APR 15,3% ghép lãi hàng tháng là:', ['15,30%', '16,42%', '15,89%', '16,95%'], 1, 'EAR = (1 + 0,153/12)<sup>12</sup> − 1 = <b>16,42%</b>. Các trường hợp còn lại: quý 7,8% → 8,03%; ngày 12,4% → 13,20%; liên tục 11,4% → 12,08%.', { src: 'Bài 15 – Ch.4', cs: 'ear15' }),
    Q('EAR của APR 11,4% ghép lãi liên tục là:', ['11,40%', '11,98%', '12,08%', '12,40%'], 2, 'EAR = e<sup>0,114</sup> − 1 = <b>12,08%</b>.', { src: 'Bài 15 – Ch.4', cs: 'ear15' }),
    Q('First National cho vay 13,8% ghép lãi hàng tháng; First United cho vay 14,1% ghép lãi bán niên. Người đi vay nên chọn:', ['First National (EAR 14,71%)', 'First United (EAR 14,60%)', 'Hai ngân hàng như nhau', 'First National vì APR thấp hơn'], 1, 'EAR First National = (1 + 0,138/12)<sup>12</sup> − 1 = 14,71%; First United = (1 + 0,141/2)<sup>2</sup> − 1 = 14,60% → chọn <b>First United</b> (EAR thấp hơn).', { src: 'Bài 17 – Ch.4' }),
    Q('Tiết kiệm 30 năm: $850/tháng vào tài khoản cổ phiếu (11%/năm) và $250/tháng vào tài khoản trái phiếu (6%/năm), APR ghép lãi tháng. Khi nghỉ hưu gộp vào tài khoản 5%/năm và rút trong 25 năm. Số tiền rút mỗi tháng là:', ['$11.218,40', '$15.403,78', '$13.927,55', '$18.106,04'], 1, 'FV cổ phiếu = 850 × [(1 + 0,11/12)<sup>360</sup> − 1]/(0,11/12) = 2.383.841,78; FV trái phiếu = 251.128,76 → tổng 2.634.970,54. Khoản rút = 2.634.970,54 × (0,05/12)/[1 − (1 + 0,05/12)<sup>−300</sup>] = <b>$15.403,78</b>.', { src: 'Bài 23 – Ch.4' }),
    Q('Công nghệ của Mark Weinstein tạo dòng tiền đầu tiên $225.000 sau 2 năm, sau đó tăng 3,2%/năm vĩnh viễn; tỷ suất chiết khấu 10,1%. Giá trị hiện tại là:', ['$3.260.869,57', '$2.961.734,39', '$2.689.990,45', '$2.228.000,00'], 1, 'Giá trị tại năm 1 = 225.000/(0,101 − 0,032) = 3.260.869,57; chiết khấu thêm 1 năm: 3.260.869,57/1,101 = <b>$2.961.734,39</b>.', { src: 'Bài 26 – Ch.4' }),
    Q('Giá trị hôm nay của $5.100 mỗi năm, tỷ suất chiết khấu 7,9%, khoản đầu tiên sau 6 năm và khoản cuối sau 20 năm là:', ['$44.038,73', '$30.030,78', '$32.402,21', '$27.832,03'], 1, 'Có 15 khoản (năm 6–20). PV tại năm 5 = 5.100 × [1 − 1,079<sup>−15</sup>]/0,079 = 44.038,73; chiết khấu 5 năm: /1,079<sup>5</sup> = <b>$30.030,78</b>.', { src: 'Bài 28 – Ch.4' }),
    Q('Doanh nghiệp T vay 6.200 triệu đồng, trả dần trong 6 năm: năm đầu 1.000 triệu, mỗi năm sau tăng 250 triệu; kỳ trả đầu tiên 1 năm sau khi nhận vốn. Lãi suất của khoản nợ là:', ['16,03%/năm', '14,52%/năm', '12,71%/năm', '13,87%/năm'], 2, 'Các khoản trả: 1.000; 1.250; 1.500; 1.750; 2.000; 2.250. Tìm r để PV = 6.200 → r = <b>12,71%</b> (thử – sai/IRR).', { src: 'Quiz 4' }),
    Q('Cha mẹ cho bạn $100 mỗi tháng trong 4 năm học đại học. Với lãi suất chiết khấu 6%/năm, các khoản này có giá trị bao nhiêu khi bạn mới bắt đầu học?', ['$4.198,79', '$4.167,09', '$4.258,03', '$3.797,40'], 2, 'PV = 100 × [1 − 1,005<sup>−48</sup>]/0,005 = <b>$4.258,03</b> (r tháng = 0,5%; 48 kỳ).', { src: 'Quiz 4' }),
    Q('Giá trị tương lai của $24.000 sau 25 năm, ghép lãi hằng năm 7%/năm là:', ['$130.258,38', '$220.123,78', '$150.216,65', '$199.236,74'], 0, 'FV = 24.000 × 1,07<sup>25</sup> = <b>$130.258,38</b>.', { src: 'Quiz 4' }),
    Q('Gửi 20 triệu đồng cuối mỗi năm trong 10 năm, lãi suất 10%/năm. Số tiền có vào cuối năm thứ 10 là:', ['195,5 triệu đồng', '318,75 triệu đồng', '447,56 triệu đồng', '307,4 triệu đồng'], 1, 'FV dòng tiền đều = 20 × (1,1<sup>10</sup> − 1)/0,1 = <b>318,75 triệu</b>.', { src: 'Quiz 4' }),
    Q('Giá trị tương lai của $20.500 sau 5 năm, ghép lãi định kỳ 6 tháng với lãi suất 9,5%/năm là:', ['$32.605,75', '$20.500,00', '$47.202,46', '$50.803,67'], 0, 'FV = 20.500 × (1 + 0,095/2)<sup>10</sup> = <b>$32.605,75</b>.', { src: 'Quiz 4' }),
    Q('Gửi $750 mỗi quý (bắt đầu cuối quý này) vào tài khoản 6% ghép lãi hàng quý. Cần gửi bao nhiêu kỳ để số dư đạt $30.000?', ['36,56 kỳ', '31,57 kỳ', '61,54 kỳ', '21 kỳ'], 1, '30.000 = 750 × (1,015<sup>n</sup> − 1)/0,015 → 1,015<sup>n</sup> = 1,6 → n = ln1,6/ln1,015 = <b>31,57 kỳ</b>.', { src: 'Quiz 4' }),
    Q('PV của dòng tiền đều $5.600/năm, khoản đầu tiên sau 2 năm, khoản cuối sau 15 năm, lãi suất 8%/năm là:', ['$39.581,45', '$42.747,89', '$46.168,32', '$38.374,36'], 1, '14 khoản (năm 2–15). PV tại năm 1 = 5.600 × [1 − 1,08<sup>−14</sup>]/0,08 = 46.167,73; /1,08 = <b>$42.747,90</b>.', { src: 'Quiz 4' }),
    Q('Biến nào sau đây là số mũ trong công thức giá trị hiện tại?', ['Giá trị tương lai', 'Lãi suất', 'Giá trị hiện tại', 'Thời gian'], 3, 'PV = FV/(1 + r)<sup>t</sup>: thời gian t là số mũ.', { src: 'Quiz 4' }),
    Q('Dòng tiền đều 23 kỳ, mỗi kỳ $5.000, khoản đầu tiên sau 3 năm, khoản cuối sau 25 năm, lãi suất 10%/năm. Giá trị hiện tại là:', ['$56.267,82', '$42.768,32', '$36.707,51', '$44.416,09'], 2, 'PV tại năm 2 = 5.000 × [1 − 1,1<sup>−23</sup>]/0,1 = 44.416,09; chiết khấu 2 năm: /1,1<sup>2</sup> = <b>$36.707,51</b>.', { src: 'Quiz 4' }),
    Q('Theo quy tắc 72, với lãi suất 8%/năm, số tiền đầu tư tăng gấp đôi sau khoảng:', ['6 năm', '8 năm', '9 năm', '12 năm'], 2, '72/8 = <b>9 năm</b> (chính xác: ln2/ln1,08 = 9,01 năm).', { src: 'Tự luyện' }),
    Q('Dòng tiền đều đầu kỳ (annuity due) có giá trị hiện tại so với dòng tiền đều cuối kỳ cùng số kỳ và lãi suất:', ['Bằng nhau', 'Lớn hơn (1 + r) lần', 'Nhỏ hơn (1 + r) lần', 'Lớn hơn r lần'], 1, 'Mỗi khoản đến sớm hơn 1 kỳ nên PV<sub>đầu kỳ</sub> = PV<sub>cuối kỳ</sub> × (1 + r).', { src: 'Tự luyện' }),
    Q('Khoản vay $20.000 trả góp đều hàng năm trong 5 năm, lãi suất 8%. Khoản trả mỗi năm xấp xỉ:', ['$4.000,00', '$5.009,13', '$4.320,00', '$5.600,00'], 1, 'C = 20.000 × 0,08/[1 − 1,08<sup>−5</sup>] = <b>$5.009,13</b>.', { src: 'Tự luyện' }),
    Q('Cổ phiếu trả cổ tức $2 vào năm tới, tăng trưởng 4%/năm mãi mãi, tỷ suất sinh lợi yêu cầu 10%. Giá trị hiện tại là:', ['$20,00', '$33,33', '$34,67', '$50,00'], 1, 'PV = C<sub>1</sub>/(r − g) = 2/(0,10 − 0,04) = <b>$33,33</b>.', { src: 'Tự luyện' }),
    Q('Với cùng APR, số lần ghép lãi trong năm càng nhiều thì:', ['EAR càng thấp', 'EAR càng cao', 'EAR không đổi', 'APR tăng'], 1, 'EAR = (1 + APR/m)<sup>m</sup> − 1 tăng khi m tăng, giới hạn là ghép lãi liên tục e<sup>APR</sup> − 1.', { src: 'Tự luyện' }),
    Q('Bạn cần $50.000 sau 6 năm, lãi suất 7%/năm. Số tiền cần gửi hôm nay là:', ['$33.317,10', '$35.000,00', '$46.728,97', '$30.502,10'], 0, 'PV = 50.000/1,07<sup>6</sup> = <b>$33.317,10</b>.', { src: 'Tự luyện' }),
    Q('Đầu tư $1.000 hôm nay, sau 12 năm nhận $3.000. Lãi suất ngầm định là:', ['8,00%', '9,59%', '16,67%', '10,25%'], 1, 'r = 3<sup>1/12</sup> − 1 = <b>9,59%</b>.', { src: 'Tự luyện' })
  ]
});
