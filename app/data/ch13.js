CHAPTERS.push({
  id: 'ch13', num: 13, title: 'Đòn bẩy kinh doanh, đòn bẩy tài chính và đòn bẩy tổng hợp', short: 'Đòn bẩy (DOL, DFL, DTL)',
  desc: 'Chi phí cố định và biến đổi, điểm hòa vốn, độ bẩy kinh doanh (DOL), độ bẩy tài chính (DFL), độ bẩy tổng hợp (DTL), rủi ro kinh doanh và rủi ro tài chính.',
  docs: [],
  theory: [
    { h: 'Đòn bẩy là gì?', html: `<p><b>Đòn bẩy</b> là việc sử dụng các khoản <b>chi phí cố định</b> để khuếch đại tác động của thay đổi doanh thu lên lợi nhuận. Có hai “điểm tựa”:</p>
      ${T(['Loại đòn bẩy', 'Chi phí cố định tạo ra đòn bẩy', 'Khuếch đại', 'Gắn với'], [
        ['Đòn bẩy kinh doanh (hoạt động)', 'Chi phí hoạt động cố định (khấu hao, thuê, lương cố định…)', 'Doanh thu → <b>EBIT</b>', 'Rủi ro kinh doanh – phía tài sản (bảng cân đối bên trái)'],
        ['Đòn bẩy tài chính', 'Chi phí tài chính cố định (lãi vay, cổ tức ưu đãi)', 'EBIT → <b>EPS</b>', 'Rủi ro tài chính – phía nguồn vốn (bảng cân đối bên phải)'],
        ['Đòn bẩy tổng hợp', 'Cả hai loại', 'Doanh thu → <b>EPS</b>', 'Tổng rủi ro của cổ đông']
      ])}
      <p>Ký hiệu: Q – sản lượng; P – giá bán; V – biến phí đơn vị; F – định phí hoạt động; I – lãi vay; PD – cổ tức ưu đãi; t – thuế suất; N – số cổ phần thường.</p>
      ${F('EBIT = Q × (P − V) − F;  Số dư đảm phí = Q × (P − V) = Doanh thu − Biến phí')}
      ${F('EPS = {(EBIT − I) × (1 − t) − PD}/{N}')}` },
    { h: 'Điểm hòa vốn', html: `${F('Điểm hòa vốn kế toán: Q<sub>BE</sub> = {F}/{P − V},  tại đó EBIT = 0')}
      ${F('Doanh thu hòa vốn: S<sub>BE</sub> = {F}/{1 − V/P},  1 − V/P là tỷ lệ số dư đảm phí')}
      ${F('Điểm hòa vốn tài chính: EBIT<sub>BE</sub> = I + {PD}/{1 − t},  tại đó EPS = 0')}
      <p>Càng gần điểm hòa vốn, độ bẩy càng lớn: chỉ một thay đổi nhỏ của doanh thu cũng làm lợi nhuận biến động mạnh (tại đúng điểm hòa vốn, DOL không xác định).</p>` },
    { h: 'Độ bẩy kinh doanh (DOL)', html: `${F('DOL = {% thay đổi EBIT}/{% thay đổi doanh thu (sản lượng)}')}
      ${F('Công thức tính tại mức Q: DOL = {Q × (P − V)}/{Q × (P − V) − F} = {Số dư đảm phí}/{EBIT} = 1 + {F}/{EBIT}')}
      <ul><li>F = 0 → DOL = 1 (không có đòn bẩy kinh doanh).</li>
      <li>Định phí càng cao (tự động hóa, thâm dụng vốn) → DOL càng lớn → EBIT càng nhạy với doanh thu → <b>rủi ro kinh doanh</b> càng cao.</li>
      <li>DOL chỉ đúng tại một mức sản lượng cụ thể; khi sản lượng tăng xa điểm hòa vốn, DOL giảm dần về 1.</li></ul>` },
    { h: 'Độ bẩy tài chính (DFL)', html: `${F('DFL = {% thay đổi EPS}/{% thay đổi EBIT}')}
      ${F('Công thức tính tại mức EBIT: DFL = {EBIT}/{EBIT − I}')}
      ${F('Có cổ phiếu ưu đãi: DFL = {EBIT}/{EBIT − I − PD/(1 − t)}')}
      <ul><li>Không có nợ và cổ phiếu ưu đãi → DFL = 1.</li>
      <li>Vay càng nhiều (lãi vay cố định càng lớn) → DFL càng lớn → EPS dao động mạnh hơn → <b>rủi ro tài chính</b> càng cao; đổi lại EPS tăng nhanh khi EBIT tăng.</li>
      <li>Cổ tức ưu đãi trả từ lợi nhuận sau thuế nên phải quy về trước thuế: PD/(1 − t).</li></ul>` },
    { h: 'Độ bẩy tổng hợp (DTL)', html: `${F('DTL = {% thay đổi EPS}/{% thay đổi doanh thu} = DOL × DFL')}
      ${F('Công thức tính tại mức Q: DTL = {Q × (P − V)}/{Q × (P − V) − F − I − PD/(1 − t)}')}
      ${F('Dự báo: % thay đổi EPS = DTL × % thay đổi doanh thu')}
      <p>Doanh nghiệp có thể <b>đánh đổi</b> hai loại đòn bẩy: ngành có DOL cao (hàng không, viễn thông) thường nên dùng ít nợ để giữ DTL ở mức chấp nhận được; doanh nghiệp có doanh thu ổn định, DOL thấp có thể vay nhiều hơn.</p>` },
    { h: 'Ví dụ tổng hợp', html: `<p>Công ty bán Q = 10.000 sản phẩm, P = $50, V = $30, định phí F = $120.000, lãi vay I = $30.000, thuế 20%, N = 20.000 cổ phần.</p>
      ${T(['Chỉ tiêu', 'Hiện tại', 'Doanh thu +10%', '% thay đổi'], [
        ['Doanh thu', '500.000', '550.000', '+10%'],
        ['− Biến phí', '300.000', '330.000', ''],
        ['Số dư đảm phí', '200.000', '220.000', ''],
        ['− Định phí', '120.000', '120.000', ''],
        ['EBIT', '80.000', '100.000', '<b>+25%</b>'],
        ['− Lãi vay', '30.000', '30.000', ''],
        ['EBT', '50.000', '70.000', '+40%'],
        ['Lợi nhuận ròng (thuế 20%)', '40.000', '56.000', ''],
        ['EPS', '2,00', '2,80', '<b>+40%</b>']
      ])}
      ${F('DOL = {200.000}/{80.000} = 2,5,  kiểm tra: 25% / 10% = 2,5')}
      ${F('DFL = {80.000}/{80.000 − 30.000} = 1,6,  kiểm tra: 40% / 25% = 1,6')}
      ${F('DTL = 2,5 × 1,6 = 4,0 = {200.000}/{50.000},  kiểm tra: 40% / 10% = 4')}
      ${F('Điểm hòa vốn: Q<sub>BE</sub> = {120.000}/{50 − 30} = 6.000 sản phẩm')}
      <p>Nếu doanh thu <b>giảm</b> 10% thì EBIT giảm 25% (còn 60.000) và EPS giảm 40% (còn 1,20) – đòn bẩy tác động theo cả hai chiều.</p>
      <p class="tip"><b>Mẹo làm bài:</b> DOL dùng <i>số dư đảm phí / EBIT</i>; DFL dùng <i>EBIT / EBT</i> (khi không có cổ phiếu ưu đãi); DTL dùng <i>số dư đảm phí / EBT</i>. Ba con số luôn phải thỏa DTL = DOL × DFL.</p>` }
  ],
  quiz: [
    Q('Công ty: Q = 10.000; P = $50; V = $30; định phí $120.000. Độ bẩy kinh doanh (DOL) là:', ['1,67', '2,50', '4,00', '1,60'], 1, 'Số dư đảm phí = 10.000 × 20 = 200.000; EBIT = 80.000 → DOL = 200.000/80.000 = <b>2,5</b>.'),
    Q('Cùng công ty trên (EBIT = $80.000), lãi vay $30.000. Độ bẩy tài chính (DFL) là:', ['1,60', '2,67', '1,38', '0,63'], 0, 'DFL = EBIT/(EBIT − I) = 80.000/50.000 = <b>1,6</b>.'),
    Q('Với DOL = 2,5 và DFL = 1,6, nếu doanh thu tăng 10% thì EPS tăng:', ['16%', '25%', '40%', '4%'], 2, 'DTL = 2,5 × 1,6 = 4 → %ΔEPS = 4 × 10% = <b>40%</b>.'),
    Q('Sản lượng hòa vốn kế toán của công ty có P = $50, V = $30, định phí $120.000 là:', ['2.400', '4.000', '6.000', '10.000'], 2, 'Q<sub>BE</sub> = F/(P − V) = 120.000/20 = <b>6.000</b> sản phẩm.'),
    Q('Khi doanh thu tăng 5%, EBIT tăng 15%. Độ bẩy kinh doanh là:', ['0,33', '3', '10', '1,5'], 1, 'DOL = %ΔEBIT/%ΔDoanh thu = 15%/5% = <b>3</b>.'),
    Q('Doanh nghiệp có DOL = 2 và DFL = 1,5. Nếu doanh thu giảm 10%, EPS sẽ:', ['Giảm 30%', 'Giảm 20%', 'Giảm 15%', 'Tăng 30%'], 0, 'DTL = 2 × 1,5 = 3 → EPS thay đổi 3 × (−10%) = <b>−30%</b>.'),
    Q('Công ty có EBIT $100.000, lãi vay $20.000, cổ tức ưu đãi $16.000, thuế suất 20%. DFL là:', ['1,25', '1,56', '1,67', '2,00'], 2, 'PD/(1 − t) = 16.000/0,8 = 20.000 → DFL = 100.000/(100.000 − 20.000 − 20.000) = <b>1,67</b>.'),
    Q('Sản phẩm giá $20, biến phí $12, định phí $40.000, sản lượng 10.000. DOL tại mức sản lượng này là:', ['1,5', '2,0', '2,5', '5,0'], 1, 'Số dư đảm phí = 10.000 × 8 = 80.000; EBIT = 40.000 → DOL = <b>2</b>. Hòa vốn tại 5.000 sản phẩm.'),
    Q('Doanh nghiệp không sử dụng nợ và cổ phiếu ưu đãi thì:', ['DOL = 1', 'DFL = 1', 'DTL = 0', 'EPS không đổi khi EBIT thay đổi'], 1, 'Không có chi phí tài chính cố định → %ΔEPS = %ΔEBIT → <b>DFL = 1</b>; khi đó DTL = DOL.'),
    Q('Yếu tố nào làm độ bẩy kinh doanh (DOL) tăng?', ['Tăng tỷ trọng định phí trong tổng chi phí', 'Tăng vay nợ', 'Giảm định phí, tăng biến phí', 'Sản lượng tăng xa điểm hòa vốn'], 0, 'DOL = 1 + F/EBIT → định phí cao hơn làm DOL lớn hơn. Vay nợ ảnh hưởng DFL, không ảnh hưởng DOL. Càng xa điểm hòa vốn, DOL càng giảm.'),
    Q('Độ bẩy tài chính phản ánh:', ['Mức nhạy cảm của EBIT trước thay đổi doanh thu', 'Mức nhạy cảm của EPS trước thay đổi EBIT', 'Mức nhạy cảm của EPS trước thay đổi doanh thu', 'Tỷ lệ nợ trên tổng tài sản'], 1, 'DFL = %ΔEPS/%ΔEBIT, sinh ra từ chi phí tài chính cố định (lãi vay, cổ tức ưu đãi).'),
    Q('Phát biểu nào về rủi ro là đúng?', ['Rủi ro kinh doanh gắn với đòn bẩy kinh doanh; rủi ro tài chính gắn với việc dùng nợ', 'Rủi ro tài chính tồn tại cả khi doanh nghiệp không vay nợ', 'Đòn bẩy tài chính làm giảm rủi ro của cổ đông', 'DTL = DOL + DFL'], 0, 'Rủi ro kinh doanh do biến động doanh thu và cơ cấu chi phí hoạt động (DOL); rủi ro tài chính tăng thêm cho cổ đông do dùng nợ (DFL). DTL = DOL <b>×</b> DFL.'),
    Q('Doanh nghiệp có DOL rất cao (định phí lớn) nên:', ['Vay thêm thật nhiều để tăng EPS', 'Hạn chế vay nợ để giữ độ bẩy tổng hợp ở mức chấp nhận được', 'Không cần quan tâm đến DFL', 'Tăng cổ tức ưu đãi'], 1, 'DTL = DOL × DFL. Khi DOL đã cao, dùng nhiều nợ làm DTL rất lớn → EPS biến động mạnh, rủi ro phá sản cao. Thường đánh đổi: DOL cao ↔ DFL thấp.'),
    Q('Công ty có số dư đảm phí $300.000, định phí $180.000, lãi vay $40.000. DTL là:', ['1,67', '3,75', '2,50', '1,50'], 1, 'EBIT = 120.000; EBT = 80.000 → DTL = 300.000/80.000 = <b>3,75</b> (= DOL 2,5 × DFL 1,5).'),
    Q('Điểm hòa vốn tài chính là mức EBIT mà tại đó:', ['EBIT = 0', 'EPS = 0', 'Doanh thu = biến phí', 'DOL = 1'], 1, 'EBIT<sub>BE</sub> = I + PD/(1 − t): EBIT vừa đủ trả lãi vay và cổ tức ưu đãi (quy trước thuế) → EPS = 0.')
  ]
});
