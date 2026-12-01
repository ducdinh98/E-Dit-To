import fs from "node:fs";
import path from "node:path";

const WORKSPACE = "f:/App nha lam/motion-video-demo";
const PROJ_9X16 = path.join(WORKSPACE, "videos/tat-tan-tat-xiaomi-9x16");
const COMP_DIR = path.join(PROJ_9X16, "compositions");
const CACHE_DIR = "D:/cache/tat-tan-tat-xiaomi-9x16";
const VOICE_WORDS_JSON = path.join(CACHE_DIR, "voice_words_9x16.json");
const TIMELINE_JSON = path.join(CACHE_DIR, "timeline_9x16.json");
const OUT_JSON = path.join(PROJ_9X16, "subtitles.json");
const OUT_PREVIEW = path.join(CACHE_DIR, "subtitles_preview.txt");

fs.mkdirSync(COMP_DIR, { recursive: true });

const tl = JSON.parse(fs.readFileSync(TIMELINE_JSON, "utf8"));
const S = Object.fromEntries(tl.scenes.map((s) => [s.num, [s.start, Number((s.start + s.dur).toFixed(2))]]));

// Clean proofread Vietnamese text aligned to each scene's shifted bounds [start, end]
// Scene 04 is split cleanly around Cut 1 (49.09s)
const CLEAN_SEGMENTS = [
  [S[1][0], S[1][1], "Theo báo cáo mới nhất từ Omdia, lần đầu tiên trong lịch sử thì Xiaomi đã vươn lên Top 1 thị phần smartphone tại Việt Nam trong Quý 3/2026 với 27% thị phần và mức tăng trưởng đến tận 50%, vượt mặt cả Samsung lẫn Apple."],
  [S[2][0], S[2][1], "Điều đáng kinh ngạc hơn đấy chính là từ cái mác 'điện thoại cấu hình cao giá rẻ', Xiaomi bây giờ đã bán cả flagship Xiaomi 18 Pro Max với mức giá ngang ngửa so với cả iPhone, phủ kín gia dụng với thương hiệu Mijia,"],
  [S[3][0], S[3][1], "...tự làm chip XRING O1 và bàn giao hơn 50.000 ô tô điện chỉ trong tháng 10/2026. Thế nhưng toàn bộ đế chế đó lại khởi nguồn từ đúng một bát cháo kê ở Bắc Kinh vào 16 năm trước."],
  [S[4][0], 49.09, "Trong video ngày hôm nay, chúng ta sẽ cùng nhau quay ngược về tháng 4/2010 để hiểu về hành trình không tưởng của Xiaomi. Toàn bộ nội dung đều được tôi tổng hợp từ nhiều nguồn khác nhau, nên nếu có gì sai hay cần đính chính thì mời các bạn comment bên dưới. Và video này cũng không được Xiaomi hay bất kỳ bên nào tài trợ luôn."],
  [49.09, S[4][1], "Còn bây giờ thì chúng ta sẽ cùng nhau bắt đầu vào video nhá."],
  [S[5][0], S[5][1], "Ngày 6 tháng 4 năm 2010, tại một văn phòng khiêm tốn ở Bắc Kinh. Lôi Quân, một doanh nhân phần mềm 40 tuổi đã đạt tự do tài chính sau khi dẫn dắt hãng phần mềm Kingsoft lên sàn, ngồi cùng với 7 cộng sự đồng sáng lập và nâng bát cháo kê để khai trương startup mới mang tên Xiaomi."],
  [S[6][0], S[6][1], "Trong tiếng Trung thì Xiaomi có nghĩa là Tiểu Mễ, còn có một nghĩa khác đấy chính là hạt kê nhỏ, còn chữ MI cũng được ẩn dụ cho Mobile Internet và Mission Impossible."],
  [S[7][0], S[7][1], "Vào thời điểm năm 2010 thì thị trường smartphone đang đứng trước một nghịch lý khá là lớn. Một bên là những tượng đài xa xỉ như iPhone 4 hay HTC, Samsung bán giá trên trời so với thu nhập người châu Á. Bên kia là hàng loạt điện thoại nội địa Trung Quốc bị gắn mác hàng giá rẻ, dùng vài tháng là giật lag. Lôi Quân nhìn thấy một khoảng trống khổng lồ ở giữa: tại sao không làm ra những chiếc smartphone cấu hình ngang ngửa flagship quốc tế nhưng bán ở mức giá dễ tiếp cận hơn."],
  [S[8][0], S[8][1], "Thay vì lao đầu đi mua dây chuyền sản xuất ngay giống như các hãng phần cứng truyền thống, thì Xiaomi chơi một nước cờ thiên tài chưa từng có. Họ làm phần mềm trước!"],
  [S[9][0], S[9][1], "Ngày 16 tháng 8 năm 2010, Xiaomi tung ra một phiên bản ROM tùy biến từ Android mang tên là MIUI với giao diện mượt mà dễ dùng và đặc biệt là họ lập một diễn đàn lắng nghe ý kiến của đúng 100 người dùng đầu tiên."],
  [S[10][0], S[10][1], "Cứ mỗi thứ Sáu hàng tuần họ sẽ đều cập nhật những tính năng mới theo đúng yêu cầu của cộng đồng. Chính chiến thuật 'làm bạn cùng người dùng' này đã giúp cho MIUI gom về hàng trăm ngàn fan cuồng hay còn gọi là Mi Fan trung thành tuyệt đối ngay cả khi Xiaomi còn chưa bán ra một chiếc điện thoại nào."],
  [S[11][0], S[11][1], "Sau khi cộng đồng Mi Fan đã đủ nóng thì tháng 8/2011, Lôi Quân bước lên sân khấu với chiếc áo phông đen và quần jeans — hình ảnh khiến báo giới phương Tây gọi ông là 'Steve Jobs của Trung Quốc' — để trình làng chiếc điện thoại đầu tay mang tên là Xiaomi Mi 1."],
  [S[12][0], S[12][1], "Cả hội trường gần như nổ tung khi mức giá hiện lên màn hình. Một chiếc điện thoại sở hữu vi xử lý lõi kép mạnh nhất thời điểm đó của Qualcomm nhưng chỉ bán với mức giá là 1.999 nhân dân tệ, tương đương khoảng 314 USD, rẻ bằng một nửa so với chiếc iPhone 4 hay flagship Samsung cùng cấu hình."],
  [S[13][0], S[13][1], "Bí quyết để Xiaomi bán được mức giá sát sườn mà không bị lỗ nằm ở mô hình bán hàng trực tuyến trực tiếp: không tốn bất kỳ chi phí thuê mặt bằng cửa hàng nào, không tốn chi phí quảng cáo truyền hình đắt đỏ, không qua trung gian đại lý, mà chỉ mở bán từng đợt nhỏ trên website chính chủ khiến máy cứ lên kệ là cháy hàng trong vài phút — vừa tạo hiệu ứng khan hiếm FOMO, vừa giúp Xiaomi thu tiền mặt ngay lập tức mà không lo bị tồn kho."],
  [S[14][0], S[14][1], "Cú hích đó đã biến thành một cơn bão thực sự ở thế hệ tiếp theo: Xiaomi Mi 2 ra mắt năm 2012 bán sạch hơn 10 triệu chiếc chỉ trong vòng một năm, và khi Xiaomi tung thêm thương hiệu con giá mềm Redmi vào năm 2013, doanh số đã bùng nổ theo cấp số nhân."],
  [S[15][0], S[15][1], "Kết quả là đến năm 2014 — chỉ vỏn vẹn 4 năm sau bát cháo kê đầu tiên — Xiaomi đã chính thức vượt qua cả gã khổng lồ Samsung để trở thành hãng smartphone số 1 tại Trung Quốc và bước sang năm 2015 đã leo lên Top 4 toàn cầu."],
  [S[16][0], S[16][1], "Nhưng nếu mọi thứ cứ bình bình thẳng tiến như vậy thì câu chuyện với Xiaomi đã quá là dễ đoán rồi. Và đây là lúc mô hình kinh doanh từng đưa Xiaomi lên mây bất ngờ quay sang bóp nghẹt chính họ vào năm 2016. Hai vấn đề chí mạng bùng nổ cùng lúc: thứ nhất vì tăng trưởng quá nóng trong vài năm, chuỗi cung ứng linh kiện của Xiaomi đã bị quá tải. Họ liên tục thiếu màn hình, thiếu chip khiến người mua muốn bỏ tiền ra cũng không có máy mà mua, biến hiệu ứng khan hiếm thành sự bực bội và mất niềm tin."],
  [S[17][0], S[17][1], "Thứ hai là khi thị trường mua sắm online ở các thành phố lớn Trung Quốc trở nên bão hòa, hai đối thủ đồng hương là OPPO và vivo đã đánh úp đúng điểm yếu chết người của Xiaomi bằng chiến thuật 'lấy nông thôn bao vây thành thị': họ phủ sóng hàng trăm nghìn cửa hàng bán lẻ truyền thống ở khắp các tỉnh lẻ với mức hoa hồng chiết khấu cao cho chủ tiệm. Xiaomi lúc đó gần như không có bất kỳ hệ thống cửa hàng vật lý nào để chống đỡ."],
  [S[18][0], S[18][1], "Hậu quả đấy chính là một cú rơi tự do kinh hoàng: doanh số smartphone của Xiaomi lao dốc mạnh trong năm 2016, mất sạch ngôi vương tại Trung Quốc và bị truyền thông quốc tế đồng loạt đặt câu hỏi liệu 'bong bóng Xiaomi' đã vỡ hay chưa?"],
  [S[19][0], S[19][1], "Trước bờ vực sụp đổ, Lôi Quân đã đưa ra 3 quyết định mang tính sống còn giúp Xiaomi trở thành hãng smartphone hiếm hoi trong lịch sử rơi khỏi đỉnh lại tự bò ngược trở lại. Đầu tiên là ông trực tiếp bãi nhiệm lãnh đạo chuỗi cung ứng cũ và tự tay ngồi đàm phán với từng nhà cung cấp linh kiện lớn như Samsung, Sony, Qualcomm để giải quyết chấm dứt cơn khát hàng."],
  [S[20][0], S[20][1], "Thứ hai là để đập tan định kiến 'Xiaomi chỉ biết nhái iPhone', họ bắt tay với nhà thiết kế huyền thoại người Pháp Philippe Starck tung ra siêu phẩm Xiaomi Mi MIX — chiếc điện thoại màn hình không viền 3 cạnh bằng gốm nguyên khối đi trước cả thế giới 1 năm, trước khi cả iPhone X ra mắt, khiến cả giới công nghệ quốc tế phải ngả mũ thán phục."],
  [S[21][0], S[21][1], "Thứ ba, Xiaomi quyết định phản công thẳng vào mặt trận offline bằng chuỗi cửa hàng trải nghiệm Mi Home thiết kế tối giản sang trọng giống như Apple Store, nhưng bán đủ thứ đồ gia dụng thông minh: nồi cơm điện, sạc dự phòng, balo, máy lọc không khí với mức giá rẻ để kéo khách ghé tiệm mỗi tuần. Từ vài chục cửa hàng, Xiaomi mở thần tốc đến 400 cửa hàng Mi Home vào tháng 5/2018 và hơn 1.800 cửa hàng vào cuối năm 2019, đồng thời đánh chiếm thị trường Ấn Độ với vị trí số 1 vào Quý 1/2018."],
  [S[22][0], S[22][1], "Đỉnh cao của màn hồi sinh này đấy chính là sự kiện IPO lên sàn chứng khoán Hồng Kông vào tháng 7/2018, nơi Lôi Quân khiến cả giới tài chính Phố Wall phải choáng váng khi ghi thẳng vào điều lệ công ty một lời thề chưa từng có."],
  [S[23][0], S[23][1], "Từ năm 2018 trở đi, biên lợi nhuận ròng sau thuế của toàn bộ mảng cứng Xiaomi sẽ mãi mãi không bao giờ vượt quá 5% trong 1 năm. Nếu vượt quá 5%, hãng sẽ hoàn trả phần dư cho người dùng. Và thực tế trong báo cáo năm 2018 cho thấy biên lợi nhuận phần cứng của họ chỉ còn dưới 1% mà thôi."],
  [S[24][0], S[24][1], "Nhưng cái lời thề 5% lợi nhuận phần cứng lại vô tình biến thành một cái nhà tù biên lợi nhuận. Bán hàng chục triệu chiếc máy giá rẻ giúp cho Xiaomi có độ phủ khổng lồ, nhưng phần lớn lợi nhuận của ngành di động vẫn chảy vào trong túi của Apple. Chưa kể đúng lúc đó, bão địa chính trị lại ập tới."],
  [S[25][0], S[25][1], "Ngày 14 tháng 1 năm 2021, trong những ngày cuối nhiệm kỳ của Tổng thống Donald Trump, Bộ Quốc phòng Mỹ bất ngờ đưa Xiaomi vào danh sách đen các công ty liên quan đến quân đội Trung Quốc, cấm nhà đầu tư Mỹ mua cổ phiếu khiến giá cổ phiếu của Xiaomi rơi tự do 11% chỉ trong đúng một phiên."],
  [S[26][0], S[26][1], "Thay vì im lặng chịu trận, chỉ 15 ngày sau, ngày 29 tháng 1 năm 2021, Xiaomi chơi lớn khi đệ đơn kiện ngược trực tiếp Bộ Quốc phòng và Bộ Tài chính Mỹ ra tòa án liên bang và làm nên một chiến thắng pháp lý hiếm hoi trong lịch sử khi tòa án Mỹ ra phán quyết gỡ bỏ hoàn toàn Xiaomi khỏi danh sách đen vào tháng 5/2021,"],
  [S[27][0], S[27][1], "tránh được vết xe đổ bị cấm linh kiện như Huawei. Xiaomi dồn toàn lực cho chiến lược cao cấp hóa bắt đầu từ dòng Xiaomi 10 Pro (2020), rồi tung ra cú đấm định danh thương hiệu vào tháng 7/2022 khi chính thức hợp tác chiến lược cùng nhãn quang học huyền thoại của Đức là Leica trên siêu phẩm Xiaomi 12S Ultra."],
  [S[28][0], S[28][1], "Song song với đó hãng xây dựng một nhà máy không ánh đèn vận hành 24/7 hoàn toàn bằng robot AI không cần công nhân,"],
  [S[29][0], S[29][1], "và đến cuối năm 2023 chính thức khai tử cái tên MIUI sau 13 năm để chuyển sang hệ điều hành thống nhất HyperOS, đặt nền móng kết nối cho toàn bộ hệ sinh thái Người × Xe × Nhà."],
  [S[30][0], S[30][1], "Khi Lôi Quân tuyên bố đặt cược toàn bộ danh tiếng của cả đời mình vào mảng ô tô điện thông minh với vốn đầu tư ban đầu hàng chục tỷ tệ, nhiều người đã cười nhạo: một hãng làm điện thoại và nồi cơm điện thì biết gì về ô tô."],
  [S[31][0], S[31][1], "Thậm chí vào tháng 2 năm 2024, đối thủ vĩ đại nhất của họ là Apple vừa tuyên bố hủy bỏ dự án xe điện Apple Car sau 10 năm đốt hơn 10 tỷ USD."],
  [S[32][0], S[32][1], "Thế nhưng, chỉ đúng 1 tháng sau, tháng 3 năm 2024, Xiaomi khiến cả ngành công nghiệp ô tô toàn cầu há hốc mồm khi trình làng chiếc sedan thể thao chạy điện đầu tiên mang tên Xiaomi SU7 — đẹp sắc sảo, kết nối liền mạch với điện thoại và nhà thông minh của Xiaomi. Chiếc xe này đạt hơn 135.000 xe giao tới tay khách hàng ngay trong năm đầu tiên 2024 và nhiều lần vượt mặt doanh số của Tesla Model 3 tại Trung Quốc."],
  [S[33][0], S[33][1], "Không dừng lại ở xe phổ thông, tháng 2 năm 2025 họ tung ra con quái vật đường đua mang tên Xiaomi SU7 Ultra với công suất là 1.548 mã lực, mức giá là 529.900 nhân dân tệ, lập kỷ lục vòng chạy chấn động tại trường đua khắc nghiệt nhất hành tinh Nürburgring với thành tích 6 phút 22 giây 091."],
  [S[34][0], S[34][1], "Tiếp nối bằng mẫu SUV điện Xiaomi YU7 giữa năm 2025 tầm hoạt động đến tận 835 km và dòng SUV mở rộng tầm hoạt động Sky Nomad năm 2026. Mảng xe điện của Xiaomi đã cán mốc 500.000 xe giao lũy kế"],
  [S[35][0], S[35][1], "ngay đầu tháng 12/2025, vượt cột mốc 50.168 xe giao trong riêng tháng 10/2026, biến mảng Xe điện và AI chiếm tới 23% tổng doanh thu của tập đoàn."],
  [S[36][0], S[36][1], "Chưa dừng lại ở đó, nhân dịp kỷ niệm 15 năm thành lập vào tháng 5 năm 2025, Xiaomi chính thức bước vào hàng ngũ số ít những gã khổng lồ tự thiết kế được vi xử lý di động cao cấp khi trình làng con chip XRING O1 trên Xiaomi 15S Pro và Xiaomi Pad 7 Ultra — khẳng định tham vọng tự chủ công nghệ lõi từ silicon đến bốn bánh xe."],
  [S[37][0], S[37][1], "Để thấy rõ công thức của Xiaomi lợi hại đến mức nào thì chúng ta không cần phải nhìn đâu quá xa. Cứ nhìn thẳng vào hành trình gần một thập kỷ của họ ngay tại Việt Nam. Trước năm 2017, dù chưa hề mở bất kỳ văn phòng chính thức nào, Xiaomi đã tạo nên một cộng đồng fan cực kỳ đông đảo trong giới sinh viên và đam mê công nghệ thông qua con đường hàng xách tay: mua máy nội địa về tự mở khóa bootloader, thức đêm cài ROM quốc tế và truyền tay nhau những cục sạc dự phòng hay vòng đeo tay Mi Band giá rẻ đến khó tin."],
  [S[38][0], S[38][1], "Nhận thấy sức nóng đó, ngày 15 tháng 3 năm 2017, Xiaomi chính thức bắt tay với nhà phân phối Digiworld đặt chân vào Việt Nam với bộ ba mở màn gây náo loạn thị trường: Redmi 4A giá 2,99 triệu, Redmi Note 4 giá 4,69 triệu và siêu phẩm không viền Xiaomi Mi MIX giá 16,99 triệu."],
  [S[39][0], S[39][1], "Chưa đến 1 năm sau, ngày 6 tháng 1 năm 2018, khi Xiaomi khai trương cửa hàng Mi Store ủy quyền đầu tiên tại Crescent Mall, cảnh tượng hàng nghìn người xếp hàng kín lối đã khiến cho cả thị trường bán lẻ Việt Nam phải giật mình."],
  [S[40][0], S[40][1], "Thế nhưng nếu chỉ bám mãi vào danh xưng 'máy giá rẻ cho sinh viên', thì Xiaomi đã không bao giờ vượt khỏi cái bóng khổng lồ của Samsung tại Việt Nam."],
  [S[41][0], S[41][1], "Bước ngoặt thực sự diễn ra trong giai đoạn 2024–2026 khi Xiaomi Việt Nam đầu tư đồng bộ cả 3 mũi nhọn: mở cửa hàng Xiaomi Store trực tiếp vận hành tại Crescent Mall từ tháng 9/2025 để nâng tầm trải nghiệm, phủ kín mạng lưới hậu mãi đến tận 100 trung tâm bảo hành trên toàn quốc, và đưa nguyên dàn đồ gia dụng cỡ lớn Mijia từ tủ lạnh, máy giặt sấy đến máy lạnh chính hãng vào từng gia đình Việt, bên cạnh mảng tai nghe và đồng hồ thông minh vốn đã dẫn đầu."],
  [S[42][0], S[42][1], "Chiến lược đánh hai gọng kìm — vừa giữ vững phân khúc quốc dân bằng dòng Redmi Note 17 Series pin 10.000 mAh tăng trưởng tới 160% sau 10 ngày lên kệ, vừa chinh phục nhóm khách hàng chịu chi bằng dòng Xiaomi 17T Series và flagship Xiaomi 18 Pro, 18 Pro Max với camera Leica —"],
  [S[43][0], S[43][1], "đã giúp cho Xiaomi liên tục bám sát ngôi Top 2 (đạt 21% thị phần trong Quý 2/2026) rồi chính thức soán ngôi Top 1 thị phần smartphone Việt Nam trong Quý 3/2026 với 27% thị phần và mức tăng trưởng 50% so với cùng kỳ theo báo cáo của Omdia."],
  [S[44][0], S[44][1], "Quay trở lại cột mốc tháng 11 năm 2026 mà chúng ta đã nhắc tới ở đầu video: với doanh thu Quý 1/2026 đạt 99,1 tỷ tệ, đứng vững Top 3 nhà sản xuất smartphone trên toàn cầu, Top 3 tại 47 quốc gia và vùng lãnh thổ, xây dựng hệ thống 94 điểm bảo hành cùng hệ sinh thái gia dụng Mijia phủ sóng khắp Việt Nam để lần đầu tiên chinh phục ngôi Top 1 thị phần smartphone tại Việt Nam với 27% — rõ ràng câu chuyện của Xiaomi không còn là một hiện tượng giá rẻ ăn may nữa."],
  [S[45][0], S[45][1], "Vậy đằng sau toàn bộ hành trình 16 năm đi từ bát cháo kê năm 2010 đến những siêu xe điện 1.548 mã lực và con chip tự thiết kế vào năm 2026, Xiaomi thật sự là một công ty như thế nào?"],
  [S[46][0], S[46][1], "Nếu như Apple là bậc thầy của sự tinh giản khép kín và Samsung là chiến binh công nghiệp nắm giữ linh kiện cốt lõi, thì Xiaomi chính là kẻ phổ cập hóa công nghệ cao cấp nhanh nhất thế giới — một kiến trúc sư chuỗi cung ứng và hệ sinh thái bậc thầy, biết lắng nghe người dùng, dám tự khóa biên lợi nhuận ở mức thấp để đổi lấy niềm tin của đại chúng, và khi bị dồn vào chân tường thì cũng đủ bản lĩnh để tự đập đi xây lại từ con số không."],
  [S[47][0], S[47][1], "Hạt kê nhỏ năm 2010 bây giờ đã thật sự nở rộ thành một cánh đồng bao la, bao trùm từ điện thoại trên tay, ngôi nhà mà các bạn đang ở cho đến cả xe mà các bạn có thể lái trong tương lai."],
  [S[48][0], S[48][1], "Còn bạn, món đồ Xiaomi đầu tiên mà các bạn từng mua trong đời là gì? Một chiếc điện thoại Redmi, cục sạc dự phòng, hay là chiếc vòng đeo tay Mi Band? Anh em hãy chia sẻ những kỷ niệm của các bạn về Xiaomi ngay dưới phần bình luận nhá."],
];

const MAX_CHARS = 50;
const HARD_MAX = 56;

const GLUE_PHRASES = [
  "Xiaomi 18 Pro Max", "Xiaomi 18 Pro", "Xiaomi 17T Series", "Xiaomi 15S Pro",
  "Xiaomi Pad 7 Ultra", "Xiaomi SU7 Ultra", "Xiaomi SU7", "Xiaomi YU7",
  "Xiaomi Mi MIX", "Xiaomi Mi 1", "Xiaomi Mi 2", "Xiaomi Store", "Redmi Note 17 Series",
  "Redmi Note 4", "Redmi 4A", "Sky Nomad", "XRING O1", "Apple Car", "Tesla Model 3",
  "Crescent Mall", "Philippe Starck", "Donald Trump", "Kingsoft", "HyperOS", "Digiworld",
  "Mi Band", "Mi Fan", "Mi Home", "Mi Store", "1.999 nhân dân tệ", "529.900 nhân dân tệ",
  "500.000 xe", "50.168 xe", "135.000 xe", "10.000 mAh", "1.548 mã lực", "99,1 tỷ tệ",
  "Quý 3/2026", "Quý 2/2026", "Quý 1/2026", "Quý 1/2018", "bát cháo kê", "Việt Nam", "Trung Quốc",
];

function glueTokens(text) {
  let out = text;
  for (const p of GLUE_PHRASES) {
    const escaped = p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    out = out.replace(new RegExp(escaped, "gi"), (m) => m.replace(/ /g, "\u00A0"));
  }
  return out;
}
const unglueTokens = (t) => t.replace(/\u00A0/g, " ");

function splitLongClause(clause) {
  const clean = clause.replace(/\s+/g, " ").trim();
  if (!clean) return [];
  if (clean.length <= HARD_MAX) return [clean];
  const words = glueTokens(clean).split(" ");
  const CONJ = new Set(["thì", "nhưng", "mà", "và", "khi", "để", "nên", "hay", "vì", "với", "trước", "sau", "còn", "tuy", "hoặc", "đến", "lúc", "nếu", "trong", "tại"]);
  const chunks = [];
  let i = 0;
  while (i < words.length) {
    const rest = unglueTokens(words.slice(i).join(" "));
    if (rest.length <= HARD_MAX) { chunks.push(rest); break; }
    const targetLen = rest.length <= MAX_CHARS * 2 ? Math.ceil(rest.length / 2) + 2 : MAX_CHARS;
    let bestIdx = -1, bestScore = -1e9, curLen = 0;
    for (let j = i; j < words.length; j++) {
      curLen += (j === i ? 0 : 1) + words[j].length;
      if (curLen > HARD_MAX) break;
      const wc = unglueTokens(words.slice(i, j + 1).join(" ")).split(" ").length;
      if (wc < 3 && j > i) continue;
      let score = -Math.abs(curLen - Math.min(targetLen, MAX_CHARS));
      if (/[,;:–—]$/.test(words[j])) score += 32;
      if (j + 1 < words.length && CONJ.has(unglueTokens(words[j + 1]).toLowerCase())) score += 20;
      const remWords = unglueTokens(words.slice(j + 1).join(" ")).split(" ").filter(Boolean).length;
      if (remWords > 0 && remWords < 3) score -= 24;
      if (score > bestScore) { bestScore = score; bestIdx = j; }
    }
    if (bestIdx === -1) {
      let len = 0; bestIdx = i;
      for (let j = i; j < words.length; j++) {
        const nl = len + (j === i ? 0 : 1) + words[j].length;
        if (nl > HARD_MAX && j > i) break;
        len = nl; bestIdx = j;
      }
    }
    chunks.push(unglueTokens(words.slice(i, bestIdx + 1).join(" ")));
    i = bestIdx + 1;
  }
  return chunks;
}

function splitToCues(text) {
  const sentences = text.replace(/([.?!:])\s+/g, "$1\n").split("\n").map((s) => s.trim()).filter(Boolean);
  const out = [];
  for (const sent of sentences) {
    if (sent.length <= HARD_MAX) { out.push(sent); continue; }
    const parts = sent.split(/(?<=[,;—])\s+/).filter(Boolean);
    let buf = "";
    for (const part of parts) {
      if (!buf) buf = part;
      else if ((buf + " " + part).length <= MAX_CHARS) buf += " " + part;
      else { out.push(...splitLongClause(buf)); buf = part; }
    }
    if (buf) out.push(...splitLongClause(buf));
  }
  return out;
}

const cleanWeight = (s) => Math.max(1, s.replace(/[^\p{L}\p{N}]/gu, "").length);
const wordList = JSON.parse(fs.readFileSync(VOICE_WORDS_JSON, "utf8"));
const allWords = wordList
  .map((w) => {
    const start = Number(w.start);
    const end = Math.max(start + 0.04, Number(w.end));
    const text = String(w.word || w.text || "").trim();
    return { text, start, end, mid: (start + end) / 2 };
  })
  .filter((w) => w.text)
  .sort((a, b) => a.start - b.start);

const ALL_CUES = [];
let cueId = 1;
for (let idx = 0; idx < CLEAN_SEGMENTS.length; idx++) {
  const [segStart, segEnd, segText] = CLEAN_SEGMENTS[idx];
  const chunks = splitToCues(segText);
  let wList = allWords.filter((w) => w.mid >= segStart - 0.05 && w.mid < segEnd + 0.03);
  if (wList.length === 0) wList = [{ text: segText, start: segStart, end: segEnd }];

  const totalW = wList.reduce((a, w) => a + cleanWeight(w.text), 0);
  const wCum = [];
  let accW = 0;
  for (const w of wList) {
    const f0 = accW / totalW;
    accW += cleanWeight(w.text);
    const f1 = accW / totalW;
    wCum.push({ f0, f1, s: Math.max(segStart, w.start), e: Math.min(segEnd, w.end) });
  }
  const timeAt = (f) => {
    if (f <= 0) return Math.max(segStart, wList[0].start);
    if (f >= 1) return Math.min(segEnd, wList[wList.length - 1].end);
    for (const item of wCum) {
      if (f <= item.f1) {
        return item.s + ((f - item.f0) / Math.max(1e-6, item.f1 - item.f0)) * (item.e - item.s);
      }
    }
    return segEnd;
  };
  const totalC = chunks.reduce((a, c) => a + cleanWeight(c), 0);
  let accC = 0;
  for (let ci = 0; ci < chunks.length; ci++) {
    const f0 = accC / totalC;
    accC += cleanWeight(chunks[ci]);
    const f1 = accC / totalC;
    let s = Number((ci === 0 ? Math.max(segStart, wList[0].start - 0.04) : timeAt(f0)).toFixed(2));
    let e = Number((ci === chunks.length - 1 ? Math.min(segEnd + 0.04, Math.max(s + 0.4, wList[wList.length - 1].end + 0.06)) : timeAt(f1)).toFixed(2));
    if (ALL_CUES.length > 0 && s < ALL_CUES[ALL_CUES.length - 1].e) {
      s = ALL_CUES[ALL_CUES.length - 1].e;
    }
    if (e > tl.total_dur) e = tl.total_dur;
    if (e <= s) e = Number(Math.min(tl.total_dur, s + 0.45).toFixed(2));
    ALL_CUES.push({ id: cueId++, s, e, text: chunks[ci] });
  }
}

const BAD_WORDS = ["Omnia", "Ombdia", "Numbia", "kinh sop", "2 PoS", "EU7", "15F Pro", "Surrey", "YouTube Shopping", "Shopee", "đăng ký kênh"];
const cuesJsonStr = JSON.stringify(ALL_CUES);
for (const bw of BAD_WORDS) {
  if (cuesJsonStr.toLowerCase().includes(bw.toLowerCase())) {
    throw new Error(`Forbidden word still present in 9:16 subtitles: ${bw}`);
  }
}
for (let i = 0; i < ALL_CUES.length; i++) {
  const c = ALL_CUES[i];
  if (i > 0 && c.s < ALL_CUES[i - 1].e) throw new Error(`Overlap at cue ${c.id}`);
  if (c.e <= c.s) throw new Error(`Zero/negative duration at cue ${c.id}`);
}

fs.writeFileSync(OUT_JSON, JSON.stringify(ALL_CUES, null, 2), "utf8");
fs.writeFileSync(
  OUT_PREVIEW,
  ALL_CUES.map((c) => `#${String(c.id).padStart(3, "0")} [${c.s.toFixed(2)} -> ${c.e.toFixed(2)}] (${c.text.length}c) ${c.text}`).join("\n"),
  "utf8"
);

const maxLen = Math.max(...ALL_CUES.map((c) => c.text.length));
console.log(JSON.stringify({
  totalCues: ALL_CUES.length,
  spanStart: ALL_CUES[0].s,
  spanEnd: ALL_CUES[ALL_CUES.length - 1].e,
  maxLen,
  over56: ALL_CUES.filter((c) => c.text.length > HARD_MAX).length,
  outJson: OUT_JSON,
  outPreview: OUT_PREVIEW,
}, null, 2));
