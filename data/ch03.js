CHAPTERS.push({
  id: 'ch3', num: 3, title: 'Phân tích báo cáo tài chính và các mô hình tài chính', short: 'Phân tích BCTC & MHTC',
  desc: 'BCTC chuẩn hóa, 5 nhóm tỷ số tài chính, đẳng thức DuPont, dự phóng theo tỷ lệ doanh thu, nhu cầu tài trợ bên ngoài (EFN), tăng trưởng nội tại và bền vững.',
  docs: [{ type: 'Slide', file: 'C03 - Phan tich BCTC va mo hinh tai chinh.pdf' }],
  theory: [
    { h: 'Báo cáo tài chính chuẩn hóa', html: `<ul><li><b>BCTC theo tỷ trọng (common-size):</b> Bảng CĐKT – mọi khoản mục tính theo % <b>tổng tài sản</b>; Báo cáo thu nhập – mọi khoản mục tính theo % <b>doanh thu</b>. Giúp so sánh doanh nghiệp có quy mô khác nhau.</li>
      <li><b>BCTC theo năm gốc (common–base year):</b> chia mỗi khoản mục cho giá trị năm gốc → phân tích xu hướng.</li>
      <li>BCTC là cơ sở để đánh giá hiệu quả hoạt động trong quá khứ, lập kế hoạch tương lai và cung cấp thông tin cho chủ nợ, nhà đầu tư.</li></ul>` },
    { h: 'Tỷ số khả năng thanh toán ngắn hạn (thanh khoản)', html: T(['Tỷ số', 'Công thức'], [
      ['Thanh toán hiện hành (current ratio)', 'TSNH / Nợ NH'], ['Thanh toán nhanh (quick ratio)', '(TSNH − Hàng tồn kho) / Nợ NH'], ['Thanh toán tiền mặt (cash ratio)', 'Tiền mặt / Nợ NH'],
      ['NWC trên tổng tài sản', 'NWC / Tổng tài sản'], ['Khoảng thời gian (interval measure)', 'TSNH / Chi phí hoạt động bình quân mỗi ngày']]) +
      `<p class="tip"><b>Tỷ số thanh khoản quá cao chưa chắc đã tốt</b> – cần xem tài sản ngắn hạn lớn vì đâu:</p>
      <ul><li><b>Tiền mặt ngắn hạn quá lớn</b> → tiền mặt <b>dư thừa</b>, không sinh lời.</li>
      <li><b>Hàng tồn kho lớn</b> → có thể là hàng tồn kho <b>ế</b>, bán chậm.</li>
      <li><b>Khoản phải thu nhiều</b> → bị <b>khách hàng chiếm dụng vốn</b>.</li></ul>` },
    { h: 'Tỷ số đòn bẩy tài chính (khả năng thanh toán dài hạn)', html: T(['Tỷ số', 'Công thức'], [
      ['Tỷ số nợ trên tổng tài sản', '(Tổng TS − Tổng VCSH) / Tổng TS'], ['Nợ trên VCSH (D/E)', 'Tổng nợ / Tổng VCSH'], ['Bội số vốn cổ phần (EM)', 'Tổng TS / Tổng VCSH = 1 + D/E'],
      ['Nợ dài hạn', 'Nợ DH / (Nợ DH + VCSH)'], ['Khả năng thanh toán lãi vay', 'EBIT / Lãi vay'], ['Đảm bảo tiền mặt', 'EBITDA / Lãi vay'], ['Khả năng trả nợ dài hạn', 'Nợ phải chịu lãi / EBITDA']]) +
      `<p class="tip">Chuyển đổi nhanh: D/A = (D/E)/(1 + D/E); D/E = (D/A)/(1 − D/A). Ví dụ D/E = 1 → D/A = 0,5.</p>` },
    { h: 'Tỷ số quản lý tài sản (hiệu quả hoạt động)', html: T(['Tỷ số', 'Công thức'], [
      ['Vòng quay hàng tồn kho', 'Giá vốn hàng bán / Hàng tồn kho'], ['Số ngày tồn kho', '365 / Vòng quay HTK'], ['Vòng quay khoản phải thu', 'Doanh thu (bán chịu) / Khoản phải thu'], ['Kỳ thu tiền bình quân (số ngày thu tiền)', '365 / Vòng quay KPT'],
      ['Vòng quay khoản phải trả', 'Giá vốn hàng bán / Khoản phải trả'], ['Kỳ thanh toán bình quân (số ngày chiếm dụng vốn của nhà cung cấp)', '365 / Vòng quay KPTr'], ['Vòng quay NWC', 'Doanh thu / NWC'], ['Vòng quay TSCĐ', 'Doanh thu / TSCĐ ròng'], ['Vòng quay tổng tài sản', 'Doanh thu / Tổng TS'], ['Mức độ thâm dụng vốn', 'Tổng tài sản / Doanh thu (nghịch đảo của vòng quay tổng TS)']]) },
    { h: 'Tỷ số khả năng sinh lợi và giá trị thị trường', html: T(['Tỷ số', 'Công thức'], [
      ['Biên lợi nhuận (profit margin)', 'LNR / Doanh thu'], ['Biên EBITDA', 'EBITDA / Doanh thu'], ['ROA', 'LNR / Tổng TS'], ['ROE', 'LNR / Tổng VCSH'],
      ['EPS', 'LNR / Số cổ phiếu lưu hành'], ['P/E', 'Giá cổ phiếu / EPS'], ['PEG', 'P/E / (Tốc độ tăng trưởng lợi nhuận × 100)'], ['P/S', 'Giá / Doanh thu mỗi cổ phiếu'],
      ['Giá thị trường trên giá trị sổ sách (M/B)', 'Giá thị trường mỗi CP / Giá trị sổ sách mỗi CP'], ['Tobin’s Q', 'Giá trị thị trường của TS / Chi phí thay thế TS'], ['Giá trị vốn hóa thị trường (GTVHTT)', 'Giá thị trường mỗi CP × Số lượng CP lưu hành'], ['EV = GTDN (giá trị doanh nghiệp)', 'GTVHTT + Giá trị vốn hóa của nợ phải chịu lãi − Tiền mặt'], ['Bội số GTDN', 'EV / EBITDA']]) +
      `<p>Giá trị sổ sách mỗi cổ phiếu = Tổng VCSH / Số cổ phiếu lưu hành.</p>
      ${F('GTVHTT = Giá thị trường cổ phiếu × Số lượng CP lưu hành')}
      ${F('EV = GTVHTT + Giá trị vốn hóa của nợ phải chịu lãi − Tiền mặt')}
      ${F('Bội số GTDN = {EV}/{EBITDA};  Biên EBITDA = {EBITDA}/{Doanh thu}')}
      <p>Ví dụ: 1 triệu CP, giá $25 → GTVHTT = $25 triệu; nợ chịu lãi $10 triệu, tiền mặt $3 triệu → EV = 25 + 10 − 3 = $32 triệu; EBITDA $8 triệu → bội số GTDN = 32/8 = 4 lần.</p>` },
    { h: 'Đẳng thức DuPont', html: `${F('ROE = Biên lợi nhuận × Vòng quay tổng tài sản × Bội số vốn cổ phần')}
      ${F('ROE = {LNR}/{Doanh thu} × {Doanh thu}/{Tổng TS} × {Tổng TS}/{VCSH} = ROA × EM')}
      <p>ROE chịu tác động của 3 yếu tố: <b>hiệu quả hoạt động</b> (biên lợi nhuận), <b>hiệu quả sử dụng tài sản</b> (vòng quay tổng TS) và <b>đòn bẩy tài chính</b> (bội số vốn cổ phần). Từ ROA và tỷ lệ nợ: ROE = ROA / (1 − D/A).</p>` },
    { h: 'Mô hình kế hoạch tài chính – phương pháp tỷ lệ % doanh thu', html: `<ul><li>Bước 1: dự báo doanh thu (động lực chính). Các khoản mục <b>biến đổi tỷ lệ thuận với doanh thu</b>: chi phí, tài sản (nếu hoạt động hết công suất), khoản phải trả.</li>
      <li>Nợ vay (ngắn hạn, dài hạn) và vốn cổ phần thường <b>không</b> tự thay đổi theo doanh thu.</li>
      <li>Lợi nhuận giữ lại tăng = LNR dự phóng × tỷ lệ lợi nhuận giữ lại (b = 1 − tỷ lệ chi trả cổ tức).</li>
      <li><b>EFN (nhu cầu tài trợ bên ngoài)</b> = Tổng tài sản dự phóng − Tổng nợ và VCSH dự phóng (khi chưa huy động thêm).</li></ul>
      ${F('EFN = [{Tài sản − Nợ phát sinh}/{Doanh thu}] × ΔDoanh thu − Biên lợi nhuận × Doanh thu dự phóng × % Lợi nhuận giữ lại')}
      <p>Nợ phát sinh (nợ tự phát): khoản phải trả, chi phí phải trả… tăng tự động theo doanh thu. Biên lợi nhuận × Doanh thu dự phóng = LNR dự phóng; % lợi nhuận giữ lại = b = 1 − tỷ lệ chi trả cổ tức. Viết gọn: EFN = (A − L)/S × ΔS − PM × S<sub>1</sub> × b.</p>
      <p>Ví dụ: doanh thu $10.000 tăng 20%; tài sản = 80% doanh thu, nợ phát sinh = 10% doanh thu; biên lợi nhuận 5%; chi trả cổ tức 40%. EFN = (80% − 10%) × 2.000 − 5% × 12.000 × 60% = 1.400 − 360 = <b>$1.040</b>.</p>
      <p>Nếu doanh nghiệp chưa hoạt động hết công suất: doanh thu tối đa = Doanh thu hiện tại / % công suất; chỉ cần đầu tư thêm TSCĐ khi doanh thu vượt mức đó.</p>` },
    { h: 'Tăng trưởng nội tại và tăng trưởng bền vững', html: `${F('Tỷ lệ tăng trưởng nội tại (IGR) = {ROA × b}/{1 − ROA × b}')}
      <p>IGR là tốc độ tăng trưởng tối đa <b>không cần bất kỳ nguồn tài trợ bên ngoài nào</b>.</p>
      ${F('Tỷ lệ tăng trưởng bền vững (SGR) = {ROE × b}/{1 − ROE × b}')}
      <p>SGR là tốc độ tăng trưởng tối đa không phát hành thêm vốn cổ phần, <b>giữ nguyên tỷ lệ nợ/VCSH</b>. Các yếu tố quyết định SGR: biên lợi nhuận, chính sách cổ tức, chính sách tài trợ (D/E), vòng quay tổng tài sản.</p>
      <p class="tip">Nếu tốc độ tăng trưởng mục tiêu &gt; SGR, doanh nghiệp phải: phát hành cổ phần mới, tăng đòn bẩy, giảm cổ tức, tăng biên lợi nhuận hoặc tăng vòng quay tài sản.</p>` }
  ],
  cases: {
    mixton: `<b>Bài 4 – Mixton, Inc.</b>
      ${T(['Báo cáo thu nhập', '$'], [['Doanh thu', '20.300'], ['Chi phí', '17.100'], ['Thu nhập chịu thuế', '3.200'], ['Thuế (21%)', '672'], ['Thu nhập ròng', '2.528']])}
      ${T(['Bảng CĐKT', '$', '', '$'], [['Tài sản', '47.000', 'Nợ phải trả', '26.900'], ['', '', 'Vốn chủ sở hữu', '20.100'], ['Tổng', '47.000', 'Tổng', '47.000']])}
      <p>Tài sản và chi phí tỷ lệ thuận với doanh thu; nợ và VCSH thì không. Cổ tức đã trả $1.400, tỷ lệ chi trả giữ nguyên. Doanh thu năm tới dự kiến $23.345.</p>`,
    florist: `<b>Bài 9 – Charming Florist Ltd.</b> Doanh thu dự kiến tăng 16% lên $320 triệu. TSNH, TSCĐ và phải trả người bán lần lượt bằng 20%, 70% và 15% doanh thu. Tỷ lệ chi trả cổ tức 30%. Nợ dài hạn hiện có $105 triệu, mệnh giá cổ phiếu phổ thông $45 triệu. Biên lợi nhuận 9%.`,
    optical: `<b>Bài 13 – Optical Scam</b> – dự báo doanh thu tăng 15%.
      ${T(['Báo cáo thu nhập', '$'], [['Doanh thu', '24.046.000'], ['Chi phí', '21.395.000'], ['Thu nhập chịu thuế', '2.651.000'], ['Thuế', '662.750'], ['Thu nhập ròng', '1.988.250'], ['&nbsp;&nbsp;Cổ tức', '397.600'], ['&nbsp;&nbsp;Bổ sung LN giữ lại', '1.590.650']])}
      ${T(['Tài sản', '$', 'Nợ và VCSH', '$'], [['Tài sản ngắn hạn', '7.245.000', 'Phải trả người bán', '5.200.000'], ['Tài sản cố định', '19.380.000', 'Nợ dài hạn', '5.900.000'], ['', '', 'Cổ phiếu phổ thông', '3.100.000'], ['', '', 'LN giữ lại lũy kế', '12.425.000'], ['', '', 'Tổng VCSH', '15.525.000'], ['<b>Tổng tài sản</b>', '26.625.000', '<b>Tổng nợ và VCSH</b>', '26.625.000']])}`
  },
  quiz: [
    Q('Rogers, Inc. có bội số vốn cổ phần 1,43, vòng quay tổng tài sản 1,87 và biên lợi nhuận 6,05%. ROE là:', ['11,31%', '16,18%', '8,65%', '18,72%'], 1, 'ROE = 0,0605 × 1,87 × 1,43 = <b>16,18%</b>.', { src: 'Bài 1 – Ch.3' }),
    Q('Kodi có D/E = 0,63, ROA = 8,4%, tổng VCSH $645.000. Bội số vốn cổ phần, ROE và thu nhập ròng lần lượt là:', ['1,63; 13,69%; $88.313', '0,63; 5,29%; $34.142', '1,63; 8,40%; $54.180', '1,37; 11,51%; $74.240'], 0, 'EM = 1 + D/E = 1,63; ROE = 8,4% × 1,63 = 13,69%; LNR = 13,692% × 645.000 = <b>$88.313</b>.', { src: 'Bài 2 – Ch.3' }),
    Q('Y3K có doanh thu $5.987, tổng tài sản $2.532, D/E = 0,57. Nếu ROE là 11%, thu nhập ròng là:', ['$278,52', '$177,40', '$658,57', '$113,00'], 1, 'EM = 1,57 → VCSH = 2.532/1,57 = 1.612,74; LNR = 11% × 1.612,74 = <b>$177,40</b>.', { src: 'Bài 3 – Ch.3' }),
    Q('Nhu cầu tài trợ bên ngoài (EFN) của Mixton là:', ['$5.752,80', '$7.050,00', '$4.455,60', '$6.355,40'], 0, 'Tăng trưởng = 23.345/20.300 = 15%. TS dự phóng = 54.050. LNR = 2.528 × 1,15 = 2.907,2; tỷ lệ giữ lại = 1 − 1.400/2.528 = 0,4462 → bổ sung LNGL = 1.297,2 → VCSH = 21.397,2. EFN = 54.050 − 26.900 − 21.397,2 = <b>5.752,8</b>.', { src: 'Bài 4 – Ch.3', cs: 'mixton' }),
    Q('Vòng quay tổng tài sản 3,20; biên lợi nhuận 5,2%; bội số vốn cổ phần 0,95; tỷ lệ chi trả cổ tức 35%. Tỷ lệ tăng trưởng bền vững là:', ['10,28%', '11,45%', '15,81%', '5,86%'], 1, 'ROE = 3,2 × 0,052 × 0,95 = 15,808%; b = 0,65; SGR = 0,10275/(1 − 0,10275) = <b>11,45%</b>.', { src: 'Bài 7 – Ch.3' }),
    Q('Lợi nhuận giữ lại lũy kế trên bảng CĐKT hiện tại của Charming Florist (lập theo doanh thu hiện tại) là:', ['$56,90 triệu', '$45,00 triệu', '$77,06 triệu', '$41,38 triệu'], 0, 'Doanh thu hiện tại = 320/1,16 = 275,86. TSNH = 55,17; TSCĐ = 193,10 → Tổng TS = 248,28; Phải trả = 41,38. LNGL = 248,28 − 41,38 − 105 − 45 = <b>56,90 triệu</b>.', { src: 'Bài 9 – Ch.3', cs: 'florist' }),
    Q('Nhu cầu vốn bên ngoài của Charming Florist cho năm tới là:', ['$20,16 triệu', '$12,94 triệu', '$39,72 triệu', '$6,62 triệu'], 1, 'TS dự phóng = 90% × 320 = 288; Phải trả = 48; LNR = 9% × 320 = 28,8; bổ sung LNGL = 70% × 28,8 = 20,16 → LNGL = 77,06. Nguồn vốn = 48 + 105 + 45 + 77,06 = 275,06 → EFN = <b>12,94 triệu</b>.', { src: 'Bài 9 – Ch.3', cs: 'florist' }),
    Q('Công ty A có tỷ số nợ/tổng TS 60%, ROA 4,5%; Công ty B có 35% và 8%. Công ty nào có ROE cao hơn?', ['Công ty A (11,25% so với 12,31%)', 'Công ty B (12,31% so với 11,25%)', 'Bằng nhau', 'Không đủ dữ liệu'], 1, 'ROE = ROA/(1 − D/A): A = 4,5%/0,4 = 11,25%; B = 8%/0,65 = <b>12,31%</b> → B cao hơn.', { src: 'Bài 11 – Ch.3' }),
    Q('EFN của Optical Scam theo công thức trong chương (tỷ lệ chi trả cổ tức không đổi) là xấp xỉ:', ['$1.384.503', '$3.213.750', '$927.263', '$2.164.503'], 0, 'ΔS = 3.606.900; ΔTS = 15% × 26.625.000 = 3.993.750; ΔPhải trả = 780.000; LNR mới = 2.286.487,5; b = 0,8 → bổ sung LNGL = 1.829.247,5. EFN = 3.993.750 − 780.000 − 1.829.247,5 = <b>1.384.502,5</b>.', { src: 'Bài 13 – Ch.3', cs: 'optical' }),
    Q('Tỷ lệ tăng trưởng bền vững của Optical Scam là:', ['12,81%', '11,42%', '8,00%', '15,00%'], 1, 'ROE = 1.988.250/15.525.000 = 12,807%; b = 0,8; SGR = 0,10246/(1 − 0,10246) = <b>11,42%</b> &lt; 15% nên cần vốn bên ngoài.', { src: 'Bài 13 – Ch.3', cs: 'optical' }),
    Q('Optical Scam có thể loại bỏ hoàn toàn EFN chỉ bằng cách ngừng trả cổ tức không?', ['Có, EFN về 0', 'Không, vẫn cần khoảng $927.263', 'Có, còn dư $500.000', 'Không, EFN tăng lên'], 1, 'Giữ lại 100%: bổ sung LNGL = 2.286.487,5 → EFN = 3.213.750 − 2.286.487,5 = <b>927.262,5</b> &gt; 0. Cần thêm biện pháp: vay nợ, phát hành cổ phần, tăng biên lợi nhuận hoặc vòng quay tài sản.', { src: 'Bài 13 – Ch.3', cs: 'optical' }),
    Q('Công ty có thu nhập ròng $213.700, biên lợi nhuận 7,1%, khoản phải thu $126.385; 65% doanh thu là bán chịu. Số ngày thu tiền bình quân là:', ['15,33 ngày', '23,58 ngày', '36,28 ngày', '17,46 ngày'], 1, 'Doanh thu = 213.700/0,071 = 3.009.859; bán chịu = 1.956.408; vòng quay KPT = 15,48 → số ngày = 365/15,48 = <b>23,58 ngày</b>.', { src: 'Bài 14 – Ch.3' }),
    Q('Mikado có nợ DH/(nợ DH + VCSH) = 0,35; thanh toán hiện hành 1,45; nợ NH $1.140; doanh thu $8.370; biên lợi nhuận 8,3%; ROE 16,5%. TSCĐ ròng là:', ['$5.964,48', '$7.617,48', '$4.210,36', '$6.477,48'], 0, 'TSNH = 1,45 × 1.140 = 1.653; LNR = 694,71; VCSH = 694,71/0,165 = 4.210,36; Nợ DH = 0,35/0,65 × 4.210,36 = 2.267,12; Tổng TS = 1.140 + 2.267,12 + 4.210,36 = 7.617,48; TSCĐ = 7.617,48 − 1.653 = <b>5.964,48</b>.', { src: 'Bài 15 – Ch.3' }),
    Q('Whipporwill có LNR $19.382, thuế suất 21%, lãi vay $3.681, khấu hao $4.738. Tỷ số đảm bảo tiền mặt là:', ['7,67 lần', '8,95 lần', '6,67 lần', '5,27 lần'], 1, 'EBT = 19.382/0,79 = 24.534,18; EBIT = 28.215,18; (EBIT + KH)/Lãi vay = 32.953,18/3.681 = <b>8,95 lần</b>.', { src: 'Bài 16 – Ch.3' }),
    Q('Một công ty có tỷ số nợ trên vốn chủ sở hữu là 0,42. Tỷ số nợ trên tổng tài sản là:', ['0,30', '0,61', '0,35', '0,43'], 0, 'D/A = 0,42/1,42 = <b>0,296 ≈ 0,30</b>.', { src: 'Quiz 3' }),
    Q('Báo cáo thu nhập theo tỷ trọng thể hiện tất cả các mục theo tỷ lệ phần trăm của:', ['Tổng tài sản', 'Tổng vốn chủ sở hữu', 'Doanh thu', 'Thu nhập chịu thuế'], 2, 'BCTN common-size chia theo doanh thu; Bảng CĐKT common-size chia theo tổng tài sản.', { src: 'Quiz 3' }),
    Q('Bốn năm trước công ty A mua thiết bị $176.000, nay giá trị sổ sách $64.500, có thể bán $58.900 (TSCĐ duy nhất). NWC là $57.200, nợ dài hạn $111.300. Giá trị sổ sách của vốn cổ phần là:', ['$11.600', '$8.500', '$7.700', '$10.400'], 3, 'VCSH sổ sách = TSCĐ sổ sách + NWC − Nợ DH = 64.500 + 57.200 − 111.300 = <b>10.400</b> (dùng giá trị sổ sách, không dùng giá bán $58.900).', { src: 'Quiz 3' }),
    Q('Công ty có ROE 15%, nợ/vốn cổ phần 50%, vòng quay tổng tài sản 1,25, biên lợi nhuận 8%. Với tổng vốn cổ phần $3.200, lợi nhuận ròng là:', ['$480', '$580', '$500', '$540'], 0, 'LNR = ROE × VCSH = 15% × 3.200 = <b>$480</b>.', { src: 'Quiz 3' }),
    Q('Minden có tiền mặt $20.000, khoản phải thu $70.000, hàng tồn kho $90.000; nợ ngắn hạn $75.000. Khả năng thanh toán hiện hành là:', ['2,4', '1,8', '2,2', '2,0'], 0, '(20.000 + 70.000 + 90.000)/75.000 = <b>2,4</b>.', { src: 'Quiz 3' }),
    Q('Công ty B có doanh thu $2.800.000, giá vốn $2.100.000, hàng tồn kho $600.000, khoản phải thu $600.000. Trung bình công ty mất bao lâu để bán hết hàng tồn kho?', ['104,29 ngày', '166,37 ngày', '42,10 ngày', '78,21 ngày'], 0, 'Vòng quay HTK = 2.100.000/600.000 = 3,5 → 365/3,5 = <b>104,29 ngày</b>.', { src: 'Quiz 3' }),
    Q('Tỷ số đo lường số ngày mà công ty chiếm dụng tiền của nhà cung cấp được gọi là:', ['Kỳ luân chuyển tiền mặt', 'Kỳ thu tiền bình quân', 'Kỳ luân chuyển hàng tồn kho', 'Kỳ thanh toán bình quân'], 3, 'Kỳ thanh toán bình quân = 365 / vòng quay khoản phải trả.', { src: 'Quiz 3' }),
    Q('Công ty A có tổng VCSH $2.050.000, 100.000 cổ phiếu lưu hành, giá $57,25/cổ phiếu. Giá thị trường và giá trị sổ sách mỗi cổ phiếu chênh lệch bao nhiêu?', ['$40,25', '$39,50', '$38,25', '$36,75'], 3, 'BVPS = 2.050.000/100.000 = 20,50 → 57,25 − 20,50 = <b>$36,75</b>.', { src: 'Quiz 3' }),
    Q('______ là tỷ lệ tăng trưởng tối đa mà doanh nghiệp có thể đạt được khi không sử dụng bất kỳ nguồn tài trợ nào từ bên ngoài.', ['Tỷ lệ tăng trưởng lợi tức cổ phần', 'Tỷ lệ tăng trưởng doanh thu', 'Tỷ lệ tăng trưởng ổn định', 'Tỷ lệ tăng trưởng nội tại'], 3, 'IGR = ROA·b/(1 − ROA·b). (Tăng trưởng bền vững thì cho phép vay thêm nợ để giữ D/E.)', { src: 'Quiz 3' }),
    Q('Nếu một công ty có tỷ số nợ trên vốn chủ sở hữu là 1,0 thì tỷ số tổng nợ trên tổng nguồn vốn là:', ['2,0', '1,0', '0,5', '1,5'], 2, 'D/A = 1/(1 + 1) = <b>0,5</b>.', { src: 'Quiz 3' }),
    Q('Câu nào đúng trong các câu sau:', ['Thông tin lịch sử không cung cấp giá trị nào cho người dự đoán hiệu quả hoạt động trong tương lai', 'Giá trị sổ sách phải luôn được ưu tiên hơn giá trị thị trường', 'Người cho vay tiềm năng không bao giờ đặt niềm tin vào thông tin BCTC', 'BCTC thường xuyên được sử dụng làm cơ sở để đánh giá hiệu quả hoạt động'], 3, 'BCTC là nguồn thông tin chính để đánh giá hiệu quả, lập kế hoạch và ra quyết định cho vay/đầu tư.', { src: 'Quiz 3' }),
    Q('Công ty A có doanh thu thuần $356.000, tổng tài sản $525.000, biên lợi nhuận ròng 4,2%, tỷ lệ nợ/tổng tài sản 0,45. ROE là:', ['6,33%', '5,18%', '6,49%', '5,31%'], 1, 'LNR = 4,2% × 356.000 = 14.952; VCSH = 55% × 525.000 = 288.750; ROE = <b>5,18%</b>.', { src: 'Quiz 3' }),
    Q('Theo đẳng thức DuPont, ROE KHÔNG chịu ảnh hưởng trực tiếp của yếu tố nào?', ['Biên lợi nhuận', 'Vòng quay tổng tài sản', 'Bội số vốn cổ phần', 'Tỷ số thanh toán hiện hành'], 3, 'ROE = PM × TAT × EM; tỷ số thanh khoản không nằm trong đẳng thức.', { src: 'Tự luyện' }),
    Q('Một công ty có ROA 10% và tỷ lệ giữ lại 60%. Tỷ lệ tăng trưởng nội tại là:', ['6,00%', '6,38%', '10,00%', '16,67%'], 1, 'IGR = 0,06/(1 − 0,06) = <b>6,38%</b>.', { src: 'Tự luyện' }),
    Q('Công ty có EBIT $50.000, lãi vay $12.500. Khả năng thanh toán lãi vay là:', ['0,25 lần', '4 lần', '3 lần', '5 lần'], 1, 'Khả năng thanh toán lãi vay = EBIT / Lãi vay = 50.000/12.500 = <b>4 lần</b>.', { src: 'Tự luyện' }),
    Q('Khi sử dụng phương pháp tỷ lệ % doanh thu, khoản mục nào thường KHÔNG thay đổi tự động theo doanh thu?', ['Khoản phải thu', 'Hàng tồn kho', 'Phải trả người bán', 'Nợ vay dài hạn'], 3, 'Nợ vay và vốn cổ phần là quyết định của nhà quản lý, không tự thay đổi theo doanh thu; phải trả người bán là nguồn vốn tự phát.', { src: 'Tự luyện' }),
    Q('Công ty hoạt động ở 80% công suất với doanh thu $400.000. Doanh thu tối đa có thể đạt được mà không cần đầu tư thêm TSCĐ là:', ['$480.000', '$500.000', '$320.000', '$720.000'], 1, 'Doanh thu hết công suất = 400.000/0,8 = <b>$500.000</b>.', { src: 'Tự luyện' }),
    Q('Yếu tố nào sau đây làm TĂNG tỷ lệ tăng trưởng bền vững?', ['Tăng tỷ lệ chi trả cổ tức', 'Giảm biên lợi nhuận', 'Tăng tỷ số nợ trên VCSH', 'Giảm vòng quay tổng tài sản'], 2, 'SGR tăng khi ROE tăng (PM, TAT, EM tăng) hoặc tỷ lệ giữ lại tăng. Tăng D/E làm EM tăng.', { src: 'Tự luyện' }),
    Q('Công ty có EPS $2,50 và giá cổ phiếu $40. Tỷ số P/E là:', ['6,25', '16', '0,0625', '100'], 1, 'P/E = 40/2,5 = <b>16</b>.', { src: 'Tự luyện' }),
    Q('Công ty có TSNH $8.000, hàng tồn kho $3.000, nợ NH $4.000. Tỷ số thanh toán nhanh là:', ['2,00', '1,25', '0,75', '2,75'], 1, '(8.000 − 3.000)/4.000 = <b>1,25</b>.', { src: 'Tự luyện' })
  ]
});
