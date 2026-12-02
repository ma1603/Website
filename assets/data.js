/* ============================================================
   NỘI DUNG WEBSITE NHÓM 08 — SỬA CHỮ Ở FILE NÀY LÀ ĐỦ
   - Chỉ sửa phần chữ trong dấu nháy '...'; Giữ nguyên dấu phẩy, ngoặc.
   - Mỗi câu kết thúc bằng dấu chấm.
   ============================================================ */
window.SITE = {
  nhom: {
    ma: '08', ten: 'Sinh Tố Dâu', viet: 'STD', lop: '26C06', mon: 'Kỹ Năng Mềm',
    truong: 'Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM',
    email: 'nnmanh2619@clc.fitus.edu.vn',
    video: 'https://youtu.be/3AOVD1nvg0c'
  },

  /* THÀNH VIÊN (Thứ tự: Anh, Bảo, Minh, Nguyên, Nhân)
     soThich: nhac, phim, sach, game, bong-chuyen, cong-nghe
     sticker: bộ sticker riêng của từng người
     viec: My Works, chia theo giai đoạn */
  thanhVien: [
    { id: 'minh-anh', ten: 'Nguyễn Ngọc Minh Anh', goi: 'Minh Anh', mssv: '26127024', email: 'nnmanh2619@clc.fitus.edu.vn', vaiTro: 'Trưởng nhóm',
      gioiThieu: 'Mình đảm nhận vị trí trưởng nhóm. Mình thích nghe nhạc và xem phim vào buổi tối.',
      theManh: 'Mình có chút gu thẩm mỹ.', hocDuoc: 'Cách quản lí và làm việc nhóm.',
      soThich: ['nhac', 'phim'], anh: 'img/minh-anh.jpg',
      mau: { nen: '#1f3d34', nen2: '#2f5a4c', nhan: '#f6d55c', phu: '#f49ac1' },
      sticker: ['crown', 'film', 'heart', 'vinyl', 'spark', 'star', 'cloud', 'flower'],
      viec: [
        ['Báo cáo Ý tưởng', ['Đề xuất ý tưởng cảm biến giám sát nước xả chén dĩa, kèm cơ sở khoa học.', 'Soạn nội dung Mind Map; Chia việc và theo dõi tiến độ.', 'Thuyết trình Phần 1: Vấn đề và sản phẩm.', 'Tổng hợp câu hỏi, nhận xét của GV; Đối chiếu số liệu Phần 1 với tài liệu gốc.']],
        ['Báo cáo Tiến độ', ['Tạo thư mục Google Drive, cấp quyền cho GV; Lập file Gantt.', 'Lập dàn ý, gộp slide; Đối chiếu slide với Gantt, biên bản, minh chứng.', 'Đối chiếu 4 nguồn tài liệu; Sửa nội dung sản phẩm.', 'Nộp Moodle; Thuyết trình báo cáo tiến độ ngày 12/11.']],
        ['TN + Biên bản', ['Chuẩn bị bút đo TDS, ống tiêm, cân cho thí nghiệm 09/11.', 'Cùng cả nhóm làm TN-A, B, C.', 'Lập biên bản các buổi họp nhóm.']]] },
    { id: 'gia-bao', ten: 'Nguyễn Gia Bảo', goi: 'Gia Bảo', mssv: '26127045', email: 'ngbao2615@clc.fitus.edu.vn', vaiTro: 'Thành viên',
      gioiThieu: 'Mình là người đam mê công nghệ và thích dành thời gian đọc sách, nghe nhạc để thư giãn.',
      theManh: 'Khả năng thích nghi nhanh và tư duy giải quyết vấn đề hiệu quả.',
      hocDuoc: 'Qua đồ án Kỹ Năng Mềm, mình đã tích lũy được nhiều kinh nghiệm thực tế giá trị về làm việc nhóm.',
      soThich: ['cong-nghe', 'sach', 'nhac'], anh: '',
      mau: { nen: '#1c2f6b', nen2: '#2c4a9a', nhan: '#c9e265', phu: '#8fb4ff' },
      sticker: ['rocket', 'bulb', 'book', 'chip', 'headphone', 'spark', 'planet', 'bolt'],
      viec: [
        ['Báo cáo Ý tưởng', ['Đọc danh sách câu hỏi cần xem lại; Tìm báo giá linh kiện.']],
        ['Báo cáo Tiến độ', ['Đọc biên bản lần 2, 3; Phản hồi xác nhận.', 'Gom tài liệu tham khảo và minh chứng.', 'Lập bảng báo giá linh kiện; Tìm datasheet cảm biến.', 'Trình bày slide phần linh kiện.']],
        ['TN', ['Chuẩn bị thau nhựa, chén sứ, ly nhựa, bút lông, băng keo cho thí nghiệm 09/11.']]] },
    { id: 'quang-minh', ten: 'Đinh Quang Minh', goi: 'Quang Minh', mssv: '26127281', email: 'dqminh2630@clc.fitus.edu.vn', vaiTro: 'Thành viên',
      gioiThieu: 'Xin chào! Mình tên là Đinh Quang Minh.',
      theManh: 'Mình có thể thích nghi nhanh chóng với môi trường mới và suy nghĩ nhanh nhạy.',
      hocDuoc: 'Qua đồ án Kỹ Năng Mềm, mình học được cách tự tin hơn khi thuyết trình trước mọi người, đồng thời cải thiện được kỹ năng làm việc nhóm và kỹ năng giao tiếp.',
      soThich: ['phim', 'bong-chuyen'], anh: 'img/quang-minh.jpg',
      mau: { nen: '#4a2c0b', nen2: '#7a4a12', nhan: '#f4a63a', phu: '#ffd58a' },
      sticker: ['volley', 'popcorn', 'bolt', 'mic', 'star', 'film', 'spark', 'smile'],
      viec: [
        ['Báo cáo Ý tưởng', ['Thuyết trình Phần 3: Vận hành và đánh giá.', 'Mua giấy A0 cho Mind Map.', 'Đối chiếu giá nước với biểu giá chính thức.']],
        ['Báo cáo Tiến độ', ['Viết phần slide đánh giá tiến độ.', 'Tra giá nước chính thức; Tính lượng nước và tiền nước theo 2 mức.', 'Trình bày slide phần tiền nước.']],
        ['TN', ['Chuẩn bị ca đong, khăn lau; Hứng nước máy cho buổi thí nghiệm.', 'Quay video thí nghiệm.']]] },
    { id: 'dac-nguyen', ten: 'Nguyễn Đắc Nguyên', goi: 'Đắc Nguyên', mssv: '26127322', email: 'ndnguyen2639@clc.fitus.edu.vn', vaiTro: 'Thành viên',
      gioiThieu: 'Mình thường nghe nhạc, xem phim và chơi game vào thời gian rảnh.',
      theManh: 'Mình cảm thấy bản thân là người khá biết lắng nghe và kiên nhẫn.',
      hocDuoc: 'Đồ án Kỹ Năng Mềm đã tạo cơ hội giúp mình rèn luyện kỹ năng quản lý thời gian và phối hợp nhóm tốt hơn.',
      soThich: ['nhac', 'phim', 'game'], anh: 'img/dac-nguyen.jpg',
      mau: { nen: '#0e3b3f', nen2: '#165a5f', nhan: '#5fd3c4', phu: '#c9e265' },
      sticker: ['game', 'headphone', 'hourglass', 'ear', 'film', 'spark', 'star', 'cloud'],
      viec: [
        ['Báo cáo Ý tưởng', ['Thuyết trình Phần 2: Công nghệ và cấu tạo (Nhận thay khi nhóm cần).', 'Mua bút màu cho Mind Map.', 'Đối chiếu cách đo với Standard Methods, ISO 7027.']],
        ['Báo cáo Tiến độ', ['Chuẩn bị minh chứng kỹ thuật cho buổi Demo: Sơ đồ khối, nguyên lý đo.', 'Viết phần slide các việc chuẩn bị thực hiện.', 'Trình bày slide phần thí nghiệm.']],
        ['TN', ['Chuẩn bị can, bình nhựa 5 L.', 'Đo và nhập số thí nghiệm vào sheet; Quay video TN-B phần 1.']]] },
    { id: 'thien-nhan', ten: 'Nguyễn Đình Thiện Nhân', goi: 'Thiện Nhân', mssv: '26127331', email: 'ndtnhan2624@clc.fitus.edu.vn', vaiTro: 'Thành viên',
      gioiThieu: 'Mình là Nhân, sở thích của mình là nghe nhạc.',
      theManh: 'Mình khá bình tĩnh trong công việc và phối hợp với nhóm.',
      hocDuoc: 'Qua đồ án Kỹ Năng Mềm, mình đã tự tin hơn khi nêu ý kiến và biết cách lắng nghe các thành viên.',
      soThich: ['nhac'], anh: 'img/thien-nhan.jpg',
      mau: { nen: '#3a1640', nen2: '#5e2466', nhan: '#f28ad0', phu: '#c9e265' },
      sticker: ['vinyl', 'chat', 'leaf', 'heart', 'nhac', 'flower', 'spark', 'smile'],
      viec: [
        ['Báo cáo Ý tưởng', ['Mua bút màu cho Mind Map.', 'Lưu ảnh Mind Map và tài liệu thuyết trình vào thư mục nhóm.']],
        ['Báo cáo Tiến độ', ['Lập form khảo sát thực khách; Tổng hợp 83 phản hồi.', 'Thêm animation, video thí nghiệm vào slide.', 'Trình bày slide phần khảo sát.']],
        ['TN', ['Chuẩn bị nước rửa chén.', 'Đo và nhập số thí nghiệm vào sheet; Quay video TN-A, C và TN-B phần 1.']]] }
  ],

  /* HOẠT ĐỘNG: Theo thứ tự thời gian. 4 mục cuối hiện ở Latest Activities trang chủ.
     tep: các tệp hiện trong trang chi tiết (doc = trang ảnh, video, tn = số liệu thí nghiệm, ks = biểu đồ khảo sát) */
  hoatDong: [
    { id: 'thanh-lap', ngay: '15/10/26', ten: 'Thành lập Nhóm', the: 'Hợp đồng', anh: 'doc/hopdong_1.jpg',
      noiDung: 'Cả 5 thành viên ký hợp đồng thành lập nhóm: Nguyên tắc làm việc, kế hoạch giao tiếp, thưởng phạt, cách đánh giá cuối môn.',
      tep: [{ loai: 'doc', ten: 'Hợp đồng Thành lập Nhóm', anh: 'hopdong', so: 6 }] },
    { id: 'hop-1', ngay: '21/10/26', ten: 'Họp lần 1', the: 'Biên bản + Mind Map', anh: 'doc/mm-a0_1.jpg',
      noiDung: 'Thống nhất hạng mục đồ án và tỉ trọng điểm; Chọn hướng sản phẩm theo chủ đề Sức khỏe; Cả nhóm vẽ Mind Map khổ A0 ngay trong buổi họp.',
      tep: [{ loai: 'doc', ten: 'Biên bản Họp nhóm Lần 1', anh: 'bb1', so: 4 }, { loai: 'doc', ten: 'Mind Map A0 Báo cáo Ý tưởng', anh: 'mm-a0', so: 1, mot: 1 }] },
    { id: 'hop-2', ngay: '22/10/26', ten: 'Báo cáo Ý tưởng + Họp lần 2', the: 'Mind Map + Nội dung + Biên bản', anh: 'doc/tt2210_1.jpg',
      noiDung: 'Thuyết trình ý tưởng 3 phần; Ghi nhận câu hỏi, nhận xét của GV; Phân công xem lại từng phần.',
      tep: [{ loai: 'doc', ten: 'Mind Map A0 Báo cáo Ý tưởng', anh: 'mm-a0', so: 1, mot: 1 }, { loai: 'doc', ten: 'Nội dung thuyết trình Báo cáo Ý tưởng', anh: 'tt2210', so: 7 }, { loai: 'doc', ten: 'Biên bản Họp nhóm Lần 2', anh: 'bb2', so: 5 }] },
    { id: 'hop-3', ngay: '29/10/26', ten: 'Họp lần 3', the: 'Biên bản', anh: 'doc/bb3_1.jpg',
      noiDung: 'Đánh giá việc tuần trước; Phân công báo cáo tiến độ: Slide, Gantt, Drive, minh chứng kỹ thuật, khảo sát.',
      tep: [{ loai: 'doc', ten: 'Biên bản Họp nhóm Lần 3', anh: 'bb3', so: 5 }] },
    { id: 'khao-sat', ngay: '08/11/26 – 12/11/26', ten: 'Khảo sát Thực khách', the: 'Biểu đồ', anh: '', ve: 'ks',
      noiDung: 'Google Form 7 câu; 83 phản hồi, sinh viên chiếm 69,9%.',
      tep: [{ loai: 'ks' }] },
    { id: 'mindmap-tn', ngay: '09/11/26', ten: 'Mind Map TN', the: 'Mind Map', anh: 'doc/mm-tn_1.jpg',
      noiDung: 'Bản gọn quy trình 3 thí nghiệm: Chuẩn bị, TN-A + TN-C song song TN-B phần 1, TN-B phần 2, kết thúc; Ghi rõ ai làm gì và ghi số vào ô nào.',
      tep: [{ loai: 'doc', ten: 'Mind Map TN 09/11 (Bản gọn)', anh: 'mm-tn', so: 1, mot: 1 }] },
    { id: 'hop-4', ngay: '09/11/26', ten: 'Họp lần 4 + 3 TN', the: 'Video + Biên bản + Mind Map', anh: 'doc/tn-ac-poster.jpg',
      noiDung: 'Làm TN-A, B, C bằng bút đo TDS: Ngưỡng đèn đỏ 0,5 ml/L; Mỗi chén mang sang ≈ 1,5 ml nước rửa; Thau 2 L tới ngưỡng sau ≈ 131 chén.',
      tep: [{ loai: 'video' }, { loai: 'tn' }, { loai: 'doc', ten: 'Biên bản Họp nhóm Lần 4', anh: 'bb4', so: 7 }, { loai: 'doc', ten: 'Mind Map TN 09/11 (Bản gọn)', anh: 'mm-tn', so: 1, mot: 1 }] },
    { id: 'bctd', ngay: '12/11/26', ten: 'Báo cáo Tiến Độ', the: 'Slide + Mind Map', anh: 'doc/slide_1.jpg',
      noiDung: 'Trưởng nhóm thuyết trình 14 slide; 4 thành viên còn lại trình bày slide theo mảng mình phụ trách.',
      tep: [{ loai: 'doc', ten: 'Slide Báo cáo Tiến Độ', anh: 'slide', so: 14, rong: 1 }, { loai: 'doc', ten: 'Nội dung thuyết trình', anh: 'tt1211', so: 3 }, { loai: 'doc', ten: 'Mind Map A0 (Bản cập nhật 11/11)', anh: 'mm-a0-moi', so: 1, mot: 1 }] },
    { id: 'hop-5', ngay: '19/11/26', ten: 'Họp lần 5', the: 'Biên bản', anh: 'doc/bb5_1.jpg',
      noiDung: 'Chốt khung kịch bản video 8 cảnh (Không quá 5 phút); Phân vai chuẩn bị lời dẫn, nguồn số liệu, storyboard, clip TN và biểu đồ khảo sát.',
      tep: [{ loai: 'doc', ten: 'Biên bản Họp nhóm Lần 5', anh: 'bb5', so: 7 }] },
    { id: 'hop-6', ngay: '23/11/26', ten: 'Họp lần 6', the: 'Biên bản', anh: 'doc/bb6_1.jpg',
      noiDung: 'Chốt prototype mô phỏng (Không mua linh kiện, không lắp mạch thật); Phân công poster, website, cuốn báo cáo, bảng đánh giá thành viên và dựng video.',
      tep: [{ loai: 'doc', ten: 'Biên bản Họp nhóm Lần 6', anh: 'bb6', so: 7 }] },
    { id: 'danh-gia', ngay: '02/12/26', ten: 'Đánh giá Thành viên', the: 'Bảng đánh giá', anh: 'doc/dg_1.jpg',
      noiDung: 'Bảng đánh giá mức độ tham gia và đóng góp của từng thành viên theo mẫu GV; Tổng 100%, đủ chữ ký 5 thành viên.',
      tep: [{ loai: 'doc', ten: 'Bảng Đánh giá Thành viên', anh: 'dg', so: 1, mot: 1 }] }
  ],

  /* LATEST ACTIVITIES trang chủ (Theo thứ tự hiện; ten, the, anh để trống thì lấy theo hoạt động) */
  latest: [{ id: 'bctd' }, { id: 'hop-4' }, { id: 'khao-sat' }, { id: 'hop-2', ten: 'Báo cáo Ý tưởng', the: 'Mind Map', anh: 'doc/mm-a0_1.jpg' }],

  /* SỐ LIỆU THÍ NGHIỆM 09/11/2026 (Trích từ sheet TN) */
  tn: {
    chung: [['Nước rửa chén', 'Sunlight Chanh 100'], ['Thời gian', 'Thứ Hai 09/11/2026, 13:28 – 15:30'], ['Địa điểm', 'Sảnh I'], ['Dụng cụ đo', 'Bút đo TDS có hiện nhiệt độ'], ['Người đo, nhập số', 'Đắc Nguyên, Thiện Nhân'], ['Người quay video', 'Quang Minh, Thiện Nhân']],
    but: { nhan: ['Đầu buổi 1', 'Đầu buổi 2', 'Đầu buổi 3', 'Cuối buổi'], ppm: [45, 45, 46, 62], c: [29, 29, 29, 28] },
    muc: [0, 0.5, 1, 2, 3, 5],
    a: [[47, 47, 47], [72, 75, 77], [116, 103, 115], [178, 169, 171], [242, 242, 242], [352, 345, 352]],
    aTB: [47.0, 74.7, 111.3, 172.7, 242.0, 349.7], aSD: [0, 2.5, 7.2, 4.7, 0, 4.0],
    c: [[47, 47, 43], [50, 50, 52], [60, 59, 55], [59, 60, 60], [66, 70, 72], [90, 90, 91]],
    cTB: [45.7, 50.7, 58.0, 59.7, 69.3, 90.3], cSD: [2.3, 1.2, 2.6, 0.6, 3.1, 0.6], cSoSanh: 46.0, nguongC: 49.0,
    doDoc: 61.4, r2: 0.998,
    bCan: [1, 1, 2, 1, 1, 2, 1, 1, 4, 1], bTB: 1.5, bSD: 0.97,
    bLuot: [0, 10, 20, 30, 40, 50, 60, 70, 80], bDo: [46, 48, 52, 54, 56, 57, 58, 61, 62], bMH: [46.0, 48.3, 50.6, 52.8, 55.1, 57.3, 59.5, 61.7, 63.9],
    ketQua: [['Mức đèn đỏ đề xuất', '0,5 ml/L'], ['Ngưỡng đèn đỏ quy ra số đo nước xả', '74,7 ppm'], ['Số chén tới ngưỡng đèn đỏ (Thau 2 L)', '≈ 131 chén'], ['Số chén tới mức 1 ml/L', '≈ 319 chén'], ['Lệch lớn nhất giữa số đo TN-B và mô hình', '1,9 ppm']]
  },

  /* KHẢO SÁT THỰC KHÁCH (Trích từ sheet Khảo sát, n = 83) */
  ks: {
    n: 83,
    cau: [
      { q: 'Bạn hiện là?', a: [['Sinh viên', 58], ['Đi làm', 12], ['Học sinh', 9], ['Khác', 4]] },
      { q: 'Mỗi tuần ăn ở quán bên ngoài bao nhiêu bữa?', a: [['0–2', 29], ['3–5', 35], ['6–10', 9], ['Trên 10', 10]] },
      { q: 'Mức lo về độ sạch chén dĩa ở quán (1 = Không hề, 5 = Cực kì)', a: [['1', 5], ['2', 4], ['3', 19], ['4', 21], ['5', 34]] },
      { q: 'Đã từng nhìn thấy khu rửa chén của quán thường ăn chưa?', a: [['Có thấy', 43], ['Không thấy', 28], ['Không nhớ', 12]] },
      { q: 'Nếu quán có mã QR hiển thị chỉ số xả sạch, có quét không?', a: [['Chắc chắn có', 38], ['Có thể quét', 33], ['Không quét', 12]] },
      { q: 'Giữa hai quán ngon như nhau, có ưu tiên quán có chỉ số cao hơn?', a: [['Có', 68], ['Còn tùy', 11], ['Không', 4]] },
      { q: 'Sẵn sàng đi xa thêm bao nhiêu phút để ăn ở quán có chỉ số cao?', a: [['Không đi thêm', 8], ['Dưới 5 phút', 24], ['5–10 phút', 35], ['Trên 10 phút', 16]] }],
    nhom: { ten: ['Ăn ngoài ≥ 3 bữa/tuần (54)', 'Ăn ngoài 0–2 bữa/tuần (29)'], chi: ['Lo nhiều (Mức 4–5)', 'Sẽ quét QR', 'Ưu tiên quán có chỉ số', 'Chịu đi thêm ≥ 5 phút'], v: [[65, 83, 81, 61], [69, 90, 83, 62]] }
  }
};
