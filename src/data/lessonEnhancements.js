// Nội dung mở rộng và câu hỏi ôn tập được viết theo từng bài, không sinh tự động.
export const lessonEnhancements = {
  'csf-01-bits': {
    sections: [
      { title: 'Đọc một số nhị phân', body: 'Trong hệ cơ số 2, mỗi vị trí có trọng số là một lũy thừa của 2. Đọc từ phải sang trái bắt đầu ở 2⁰. Với 10110₂, ta cộng 1×2⁴ + 0×2³ + 1×2² + 1×2¹ + 0×2⁰ = 16 + 4 + 2 = 22. Khi đổi ngược, liên tục chia cho 2 và đọc các số dư từ dưới lên; hoặc phân tích số thành tổng các lũy thừa của 2.' },
      { title: 'Độ rộng và ý nghĩa', body: 'Độ rộng bit đặt giới hạn biểu diễn. Với n bit không dấu có 2ⁿ mẫu, từ 0 đến 2ⁿ−1; nếu cần số âm, định dạng như bù hai dành một phần mẫu cho số âm. Nhưng giải mã vẫn cần biết schema: cùng 01000001 có thể là số 65 hoặc ký tự “A” theo ASCII. Trong dữ liệu thật, cần biết độ dài, thứ tự byte, kiểu số và đơn vị trước khi diễn giải.' },
    ],
    quiz: [
      { prompt: 'Giá trị thập phân của 10110₂ là bao nhiêu?', options: ['20', '22', '26', '110'], answer: 1, explanation: 'Các bit 1 nằm ở vị trí 2⁴, 2² và 2¹: 16 + 4 + 2 = 22.' },
      { prompt: 'Một số không dấu 5 bit biểu diễn được miền nào?', options: ['0 đến 5', '1 đến 32', '0 đến 31', '−16 đến 15'], answer: 2, explanation: 'Có 2⁵ = 32 mẫu, bắt đầu từ 0 nên giá trị lớn nhất là 31.' },
      { prompt: 'Vì sao cần schema khi nhận chuỗi bit?', options: ['Vì CPU không xử lý bit', 'Để biết cách diễn giải bit thành kiểu dữ liệu và đơn vị', 'Để tăng số bit', 'Để mọi chuỗi bit thành số nguyên'], answer: 1, explanation: 'Bit chỉ là mẫu trạng thái; schema quy định kiểu, thứ tự và ý nghĩa của mẫu đó.' },
    ],
  },
  'csf-02-computer': {
    sections: [
      { title: 'Từ tệp đến chương trình đang chạy', body: 'Tệp chương trình được lưu bền trên SSD/HDD. Khi khởi chạy, hệ điều hành tạo tiến trình, ánh xạ mã và dữ liệu vào không gian địa chỉ, nạp những phần cần thiết vào bộ nhớ, rồi lập lịch cho các luồng thực thi trên CPU. CPU thực hiện lệnh; RAM giữ dữ liệu làm việc có thể truy cập nhanh nhưng mất nội dung khi mất điện. Ứng dụng có thể đọc/ghi thêm tệp và giao tiếp với thiết bị qua hệ điều hành.' },
      { title: 'Chẩn đoán bằng quan sát', body: '“Máy chậm” là triệu chứng, chưa phải nguyên nhân. CPU dùng cao kéo dài có thể gợi ý công việc tính toán; bộ nhớ gần đầy và page fault có thể làm hệ thống phải chuyển dữ liệu giữa RAM và lưu trữ; disk latency cao có thể khiến đọc/ghi chờ lâu. Quan sát nhiều chỉ số cùng thời điểm, tái hiện cùng thao tác và thay đổi từng yếu tố giúp phân biệt giả thuyết. Không nên kết luận chỉ từ một con số hoặc một lần đo.' },
    ],
    quiz: [
      { prompt: 'Thành phần nào giữ dữ liệu làm việc của ứng dụng khi đang chạy?', options: ['RAM', 'SSD', 'Bàn phím', 'Bộ nguồn'], answer: 0, explanation: 'RAM giữ mã và dữ liệu đang được tiến trình sử dụng; ứng dụng vẫn có thể đọc/ghi dữ liệu bền trên ổ.' },
      { prompt: 'Cách nào hợp lý nhất để tìm nguyên nhân máy chậm?', options: ['Thay CPU ngay', 'Đo CPU, bộ nhớ và disk trong lúc tái hiện vấn đề', 'Xóa mọi tệp tạm', 'Chỉ nhìn dung lượng ổ còn trống'], answer: 1, explanation: 'Đo đồng thời các tài nguyên khi vấn đề xảy ra giúp đối chiếu giả thuyết thay vì đoán.' },
      { prompt: 'Tiến trình là gì?', options: ['Một tệp bất kỳ trên ổ', 'Chương trình đang chạy cùng trạng thái và tài nguyên được hệ điều hành quản lý', 'Một loại RAM', 'Tên khác của thư mục hiện hành'], answer: 1, explanation: 'Tiến trình là thực thể đang thực thi của chương trình, có trạng thái và tài nguyên riêng do OS quản lý.' },
    ],
  },
  'csf-03-os': {
    sections: [
      { title: 'Chương trình, tiến trình và quyền', body: 'Chương trình là nội dung tĩnh được lưu dưới dạng tệp; tiến trình là một lần chạy với trạng thái, bộ nhớ và tài nguyên riêng. Hệ điều hành phân phối CPU, bộ nhớ, thiết bị và quyền truy cập tệp. Vì vậy “file tồn tại” không đảm bảo “đọc được”: tài khoản chạy có thể thiếu quyền, đường dẫn có thể sai hoặc chương trình có thể dùng thư mục làm việc khác với dự kiến.' },
      { title: 'Đường dẫn tương đối phụ thuộc đâu?', body: 'Đường dẫn tuyệt đối mô tả vị trí từ gốc của hệ thống tệp; đường dẫn tương đối được giải quyết từ working directory tại thời điểm chạy. Nếu cấu trúc là project/src và project/data/raw.csv, từ thư mục project/src có thể đi lên một cấp rồi vào data bằng ../data/raw.csv. Nhưng nếu chạy lệnh từ thư mục khác, cùng chuỗi tương đối sẽ trỏ nơi khác. Hãy in working directory và đường dẫn đã resolve khi gỡ lỗi.' },
    ],
    quiz: [
      { prompt: 'Đường dẫn tương đối được tính từ đâu?', options: ['Luôn từ thư mục chứa mã nguồn', 'Từ working directory của tiến trình', 'Từ thư mục gốc bất kể hệ điều hành', 'Từ thư mục Downloads'], answer: 1, explanation: 'Đường dẫn tương đối được phân giải từ thư mục làm việc hiện tại của tiến trình.' },
      { prompt: 'File tồn tại nhưng chương trình không đọc được. Giả thuyết nào cần kiểm tra?', options: ['Quyền của tài khoản chạy', 'Độ phân giải màn hình', 'Số lượng CPU', 'Tên nhánh Git'], answer: 0, explanation: 'Quyền truy cập có thể ngăn đọc một file dù file và đường dẫn đều tồn tại.' },
      { prompt: 'Điểm khác nhau đúng giữa chương trình và tiến trình là gì?', options: ['Chúng luôn là một', 'Chương trình là tệp/lệnh; tiến trình là một lần thực thi đang chạy', 'Tiến trình là thư mục', 'Chương trình chỉ tồn tại trong RAM'], answer: 1, explanation: 'Một chương trình có thể được chạy nhiều lần, tạo nhiều tiến trình với trạng thái riêng.' },
    ],
  },
  'csf-04-terminal': {
    sections: [
      { title: 'Shell diễn giải lệnh thế nào?', body: 'Terminal là giao diện nhập/xuất văn bản; shell là chương trình đọc lệnh và điều phối thực thi. Một lệnh thường gồm tên chương trình, tùy chọn và đối số, nhưng cách trích dẫn chuỗi, biến môi trường và pipeline khác nhau giữa PowerShell và Bash. Vì vậy cần biết shell đang dùng trước khi sao chép lệnh từ tài liệu.' },
      { title: 'Thao tác theo mức rủi ro', body: 'Lệnh đọc như pwd/Get-Location và ls/Get-ChildItem giúp xác nhận vị trí, tên tệp trước khi thay đổi dữ liệu. Lệnh tạo thư mục có thể chạy lại an toàn hơn lệnh xóa, nhưng vẫn cần kiểm tra đúng project. Trước thao tác phá hủy: xem đường dẫn tuyệt đối, liệt kê đối tượng đích, thu hẹp phạm vi, có bản sao lưu và tránh wildcard hoặc tùy chọn đệ quy khi chưa hiểu tác động.' },
    ],
    quiz: [
      { prompt: 'Trước khi chạy lệnh xóa đệ quy, bước nào quan trọng nhất?', options: ['Chạy nhanh để xem sao', 'Xác nhận shell, đường dẫn tuyệt đối và danh sách đối tượng đích', 'Đổi màu terminal', 'Mở thêm terminal khác'], answer: 1, explanation: 'Xác nhận đúng target và phạm vi giúp tránh xóa nhầm; nên có bản sao lưu khi dữ liệu quan trọng.' },
      { prompt: 'Terminal và shell khác nhau thế nào?', options: ['Terminal là giao diện; shell phân tích và thực thi lệnh', 'Terminal là hệ điều hành; shell là CPU', 'Không có khác biệt', 'Shell chỉ hiển thị hình ảnh'], answer: 0, explanation: 'Terminal cung cấp phiên giao tiếp, còn shell xử lý cú pháp lệnh và khởi chạy chương trình.' },
      { prompt: 'Vì sao lệnh từ hướng dẫn Bash có thể không chạy nguyên xi trong PowerShell?', options: ['PowerShell không có tệp', 'Cú pháp và cách xử lý pipeline/đối số của shell khác nhau', 'Bash chỉ chạy trên máy chủ', 'Terminal không hỗ trợ lệnh'], answer: 1, explanation: 'Các shell có cú pháp, quoting và mô hình pipeline khác nhau; hãy dùng hướng dẫn đúng shell.' },
    ],
  },
  'csf-05-cli-streams': {
    sections: [
      { title: 'Ba luồng chuẩn và trạng thái tiến trình', body: 'stdin là nguồn đầu vào của tiến trình, stdout là đầu ra thông thường và stderr dành cho thông tin chẩn đoán. Redirect cho phép lưu riêng kết quả và lỗi; pipe thường nối stdout của lệnh trước vào stdin lệnh sau. Exit code là tín hiệu kết thúc của tiến trình, trong đó 0 thường biểu thị thành công theo quy ước. Một thông báo “không có kết quả” không chứng minh lệnh chạy đúng.' },
      { title: 'Pipeline có thể che lỗi', body: 'Trong một pipeline nhiều bước, shell có thể chỉ trả exit code của bước cuối theo mặc định. Khi bước đầu lỗi nhưng bước cuối vẫn chạy, script CI có thể hiểu nhầm là thành công. Bash có pipefail; PowerShell có quy tắc pipeline và biến trạng thái riêng cần kiểm tra theo phiên bản/cấu hình. Hãy thử chủ động tạo lỗi ở từng bước và xác nhận mã thoát cuối đúng với mục tiêu.' },
    ],
    quiz: [
      { prompt: 'Pipe trong shell thường chuyển luồng nào của lệnh trước?', options: ['stderr sang màn hình', 'stdout vào stdin của lệnh sau', 'Exit code thành tệp', 'stdin của lệnh sau thành file'], answer: 1, explanation: 'Pipe nối đầu ra chuẩn của tiến trình trước với đầu vào chuẩn của tiến trình tiếp theo.' },
      { prompt: 'Exit code 0 thường có nghĩa gì?', options: ['Chương trình luôn không có lỗi logic', 'Tiến trình báo thành công theo quy ước của công cụ', 'stdout rỗng', 'Máy đã khởi động lại'], answer: 1, explanation: 'Mã 0 là tín hiệu thành công phổ biến, nhưng không tự chứng minh kết quả đúng về nghiệp vụ.' },
      { prompt: 'Muốn xem riêng thông báo lỗi của một lệnh, nên quan tâm luồng nào?', options: ['stdin', 'stdout', 'stderr', 'RAM'], answer: 2, explanation: 'stderr dành cho chẩn đoán và có thể được redirect tách khỏi stdout.' },
    ],
  },
  'csf-06-git': {
    sections: [
      { title: 'Ba vùng Git và snapshot', body: 'Working tree là các tệp hiện tại; staging area là vùng chọn chính xác thay đổi sẽ đưa vào commit; commit lưu một snapshot cùng thông tin tác giả, thời gian và commit cha. git diff xem phần chưa stage, còn git diff --staged xem phần đã chọn. Commit nhỏ với thông điệp mô tả mục đích giúp xem lại thay đổi và tìm lỗi dễ hơn.' },
      { title: 'Commit không phải là backup bí mật', body: 'Commit chỉ lưu trong repository local cho đến khi được push. .gitignore ngăn theo dõi tệp mới phù hợp quy tắc, nhưng không tự bỏ theo dõi tệp đã được commit. Nếu API key đã vào lịch sử, cần thu hồi/đổi key ngay; xóa file trong commit sau không làm bí mật cũ biến mất khỏi các commit trước hoặc bản clone.' },
    ],
    quiz: [
      { prompt: 'git add có tác dụng chính nào?', options: ['Đẩy commit lên máy chủ', 'Chọn thay đổi vào staging area', 'Xóa lịch sử commit', 'Tạo nhánh từ xa'], answer: 1, explanation: 'git add cập nhật staging area để chọn nội dung cho commit kế tiếp.' },
      { prompt: 'Một file đã được Git theo dõi nhưng nay cần bỏ theo dõi, .gitignore có đủ không?', options: ['Có, ngay lập tức', 'Không; cần bỏ tracking riêng và giữ file local nếu muốn', 'Có nhưng chỉ trên GitHub', 'Không thể bỏ theo dõi file'], answer: 1, explanation: '.gitignore thường áp dụng cho file chưa được track; file đã track cần thao tác bỏ khỏi index.' },
      { prompt: 'API key đã commit rồi bị xóa ở commit sau. Cần làm gì trước tiên?', options: ['Chỉ thêm tên vào .gitignore', 'Thu hồi hoặc xoay key; xóa ở commit sau không xóa lịch sử cũ', 'Đổi tên branch', 'Không cần làm gì nếu repo private'], answer: 1, explanation: 'Giả định bí mật đã lộ: thu hồi/đổi credential trước, sau đó xử lý lịch sử và nơi lưu trữ.' },
    ],
  },
  'csf-07-branch': {
    sections: [
      { title: 'Branch là con trỏ, không phải bản sao dự án', body: 'Branch trong Git là một tên trỏ tới commit. Tạo nhánh mới giúp ghi nhận chuỗi commit cho một công việc trong khi nhánh khác tiếp tục tiến triển. Khi merge, Git kết hợp lịch sử; nếu các thay đổi chạm vùng không xung đột, Git thường tự hợp nhất. Conflict nghĩa là công cụ cần người quyết định nội dung cuối, không có nghĩa repository bị hỏng.' },
      { title: 'Giải quyết conflict có kiểm chứng', body: 'Đọc cả hai phiên bản và mục tiêu của thay đổi; sửa marker conflict để tạo nội dung mong muốn; chạy test liên quan rồi kiểm tra git diff trước khi commit. Không chọn “ours” hoặc “theirs” một cách máy móc vì có thể làm mất logic cần giữ. Pull request/review hữu ích ngay cả khi làm một mình: nó tạo điểm kiểm tra trước khi tích hợp.' },
    ],
    quiz: [
      { prompt: 'Branch Git về bản chất là gì?', options: ['Bản sao toàn bộ repository ở ổ khác', 'Một tên trỏ tới commit', 'Một file cấu hình của IDE', 'Một staging area'], answer: 1, explanation: 'Branch là tham chiếu nhẹ tới commit; nội dung được lưu trong lịch sử đối tượng Git.' },
      { prompt: 'Sau khi sửa conflict, bước nào nên làm trước khi commit?', options: ['Xóa test để merge qua', 'Kiểm tra diff và chạy test liên quan', 'Đổi tên tất cả file', 'Reset toàn bộ branch'], answer: 1, explanation: 'Diff xác nhận phần hợp nhất; test giúp phát hiện việc ghép logic sai.' },
      { prompt: 'Conflict khi merge nói lên điều gì?', options: ['Git repository chắc chắn hỏng', 'Git cần người quyết định cách kết hợp nội dung', 'Một trong hai branch phải xóa', 'Commit cũ đã mất'], answer: 1, explanation: 'Conflict là điểm mơ hồ Git không thể tự chọn an toàn; lịch sử vẫn còn.' },
    ],
  },
  'csf-08-debugging': {
    sections: [
      { title: 'Gỡ lỗi như một phép kiểm chứng', body: 'Bắt đầu bằng cách tái hiện lỗi với input và bước thực hiện cụ thể. Ghi nhận kết quả thực tế so với mong đợi, thu hẹp phạm vi bằng log hoặc breakpoint, rồi đặt giả thuyết có thể kiểm tra. Thay một yếu tố mỗi lần để biết thay đổi nào tạo khác biệt. Tránh sửa nhiều chỗ cùng lúc vì khi lỗi biến mất bạn sẽ không biết nguyên nhân.' },
      { title: 'Regression test giữ lỗi không quay lại', body: 'Sau khi tìm ra nguyên nhân, viết test nhỏ thể hiện trường hợp từng thất bại. Test nên kiểm tra hành vi quan sát được, gồm cả biên và lỗi, thay vì chỉ lặp lại cấu trúc code hiện tại. Chạy test mới trước khi sửa để xác nhận nó bắt được lỗi, sau đó chạy lại để chứng minh bản sửa đáp ứng mong đợi.' },
    ],
    quiz: [
      { prompt: 'Trình tự nào giúp điều tra lỗi có căn cứ nhất?', options: ['Sửa ngẫu nhiên → deploy → xem', 'Tái hiện → quan sát → giả thuyết → kiểm tra → sửa → regression test', 'Xóa log → đổi máy', 'Tăng timeout mọi nơi'], answer: 1, explanation: 'Quy trình này gắn từng thay đổi với bằng chứng và ngăn lỗi tái xuất.' },
      { prompt: 'Vì sao nên thay một yếu tố mỗi lần khi debug?', options: ['Để giảm số file', 'Để biết thay đổi nào tác động đến lỗi', 'Để tránh viết test', 'Vì debugger không hỗ trợ nhiều biến'], answer: 1, explanation: 'Cô lập biến đổi giúp suy luận quan hệ nguyên nhân-kết quả rõ hơn.' },
      { prompt: 'Regression test có mục tiêu gì?', options: ['Đảm bảo mọi bug trên đời hết', 'Khóa hành vi từng lỗi để bản sửa sau không làm lỗi quay lại', 'Thay thế review', 'Chỉ đo tốc độ CPU'], answer: 1, explanation: 'Test tái hiện lỗi trước đây và cảnh báo nếu hành vi đó xuất hiện lại.' },
    ],
  },
  'csf-09-python-basics': {
    sections: [
      { title: 'Giá trị, kiểu và biểu thức', body: 'Biến trong Python gắn tên với đối tượng; kiểu của giá trị quyết định phép toán hợp lệ và cách biểu diễn. int dùng cho số nguyên, float cho số dấu phẩy động, str cho văn bản và bool cho đúng/sai. Chuyển kiểu là thao tác có thể thất bại, ví dụ int("abc") phát sinh ValueError; không nên giả định mọi input đều hợp lệ.' },
      { title: 'Điều kiện và vòng lặp', body: 'if/elif/else chọn một nhánh dựa trên điều kiện. for duyệt qua phần tử của iterable; while lặp khi điều kiện còn đúng và cần có tiến triển để tránh vòng lặp vô hạn. Hãy thử giá trị biên như danh sách rỗng, 0, số âm và chuỗi trống; chúng thường làm lộ giả định chưa nêu.' },
    ],
    quiz: [
      { prompt: 'Điều gì có thể xảy ra khi gọi int("abc")?', options: ['Luôn trả 0', 'Phát sinh ValueError', 'Tạo số nguyên 123', 'Tự đổi thành None'], answer: 1, explanation: 'Chuỗi không biểu diễn được số nguyên nên phép chuyển kiểu phát sinh ValueError.' },
      { prompt: 'Điều kiện nào có thể làm vòng while chạy mãi nếu không đổi?', options: ['Điều kiện luôn False', 'Điều kiện luôn True và thân vòng lặp không làm nó thay đổi', 'Danh sách rỗng trong for', 'Hàm return'], answer: 1, explanation: 'Vòng while cần điều kiện trở nên sai hoặc có lối thoát; nếu không có tiến triển, nó không dừng.' },
      { prompt: 'Muốn duyệt từng phần tử trong list items, cấu trúc phù hợp là gì?', options: ['for item in items', 'if item == items', 'while items == 0', 'def items'], answer: 0, explanation: 'for duyệt các phần tử iterable theo thứ tự của nó.' },
    ],
  },
  'csf-10-python-functions': {
    sections: [
      { title: 'Hàm là một hợp đồng', body: 'Hàm đóng gói một phép biến đổi: đầu vào nào được chấp nhận, đầu ra có dạng gì và khi nào báo lỗi. Viết hợp đồng trước giúp chọn test: giá trị bình thường, biên, sai kiểu và sai miền. Hàm thuần ít phụ thuộc trạng thái ngoài nên dễ kiểm thử; hàm có tác dụng phụ cần làm rõ file, mạng hoặc trạng thái nào sẽ bị thay đổi.' },
      { title: 'Kiểm tra số thực và ngoại lệ', body: 'Float có NaN và vô cực. So sánh NaN với các giới hạn thông thường không phát hiện lỗi vì các phép so sánh đều False; cần kiểm tra math.isfinite trước khi áp dụng miền. Dùng ValueError khi kiểu chấp nhận được nhưng giá trị vi phạm miền, và TypeError khi kiểu không được chấp nhận theo hợp đồng. Không bắt mọi exception rồi âm thầm trả kết quả mặc định.' },
    ],
    quiz: [
      { prompt: 'Vì sao rate < 0 hoặc rate > 1 không đủ để loại NaN?', options: ['NaN tự biến thành 0', 'Các phép so sánh với NaN đều False', 'NaN là chuỗi', 'Python không có phép so sánh'], answer: 1, explanation: 'NaN có hành vi so sánh đặc biệt; dùng math.isfinite để từ chối NaN và vô cực.' },
      { prompt: 'Giá trị có kiểu đúng nhưng nằm ngoài miền hợp lệ thường nên báo lỗi nào?', options: ['ValueError', 'SyntaxError', 'ImportError', 'KeyboardInterrupt'], answer: 0, explanation: 'ValueError phù hợp khi kiểu hợp lệ nhưng giá trị không đáp ứng miền/điều kiện của hàm.' },
      { prompt: 'Một hợp đồng hàm nên mô tả điều gì?', options: ['Chỉ tên biến nội bộ', 'Input hợp lệ, output và cách báo trường hợp lỗi', 'Màu giao diện', 'Tên máy người dùng'], answer: 1, explanation: 'Hợp đồng làm rõ hành vi bên ngoài để người gọi và test dựa vào.' },
    ],
  },
  'csf-11-python-data': {
    sections: [
      { title: 'Chọn cấu trúc theo thao tác', body: 'List giữ thứ tự và cho phép phần tử trùng; phù hợp với chuỗi bản ghi cần duyệt. Dict ánh xạ khóa duy nhất tới giá trị; phù hợp tra cứu hoặc gom nhóm theo category. Khi tổng hợp, mẫu thường là đọc khóa hiện tại, lấy tổng cũ mặc định 0 rồi cộng. Cấu trúc dữ liệu giúp tổ chức phép tính nhưng không tự xác thực dữ liệu đầu vào.' },
      { title: 'Validation và thống kê bản ghi lỗi', body: 'Định nghĩa chính sách trước: category có được để trống không, amount có được âm không, bool có được chấp nhận như số không? Validate theo thứ tự, mỗi hàng sai chỉ tăng bộ đếm một lần, và không cộng một phần hàng lỗi. Giữ số bị loại giúp người dùng biết kết quả tổng hợp có thiếu dữ liệu; trong ứng dụng thật thường lưu cả vị trí và lý do để sửa nguồn.' },
    ],
    quiz: [
      { prompt: 'Cấu trúc nào phù hợp để ánh xạ tên category tới tổng tiền?', options: ['dict', 'str', 'bool', 'Một biến duy nhất'], answer: 0, explanation: 'dict ánh xạ khóa category tới giá trị tổng đã tích lũy.' },
      { prompt: 'Khi một hàng không hợp lệ, lựa chọn nào tránh làm sai lệch tổng?', options: ['Âm thầm đổi amount thành 0', 'Bỏ qua hàng theo chính sách và ghi nhận hàng bị loại', 'Cộng phần dữ liệu đọc được', 'Dừng mà không báo lý do'], answer: 1, explanation: 'Báo số lượng/lý do bị loại giúp kết quả có thể kiểm tra và tránh che lỗi dữ liệu.' },
      { prompt: 'Vì sao cần định nghĩa rõ chính sách cho amount âm?', options: ['Vì dict không lưu số âm', 'Vì ý nghĩa âm phụ thuộc nghiệp vụ và có thể là hoàn tiền hoặc dữ liệu sai', 'Vì Python cấm số âm', 'Vì list tự xóa số âm'], answer: 1, explanation: 'Quy tắc nghiệp vụ quyết định khoản âm hợp lệ hay cần từ chối; code không nên tự đoán.' },
    ],
  },
  'csf-12-python-csv': {
    sections: [
      { title: 'CSV là định dạng có quy tắc', body: 'Một dấu phẩy trong dấu ngoặc kép thuộc nội dung của field, nên split(",") không đủ để phân tích mọi CSV. Dùng module csv để xử lý delimiter, quoting và newline theo định dạng. DictReader ánh xạ cột theo header, nhưng chương trình vẫn phải kiểm tra header thiếu/trùng, field rỗng và dữ liệu có kiểu không hợp lệ.' },
      { title: 'Parser, validation và lỗi theo dòng', body: 'Tách quy trình thành ba bước: parser biến văn bản thành các field; validator kiểm tra cấu trúc và quy tắc nghiệp vụ; aggregator cộng dữ liệu hợp lệ. Khi một dòng lỗi, giữ tổng hợp phần còn dùng được theo chính sách và trả lỗi gồm số dòng cùng nguyên nhân. Không đổi dữ liệu lỗi thành 0 vì điều đó biến lỗi nhập liệu thành giao dịch hợp lệ.' },
    ],
    quiz: [
      { prompt: 'Category là "đồ uống, nóng" trong CSV. Cách nào xử lý dấu phẩy đúng?', options: ['Tách mọi dòng bằng split(",")', 'Dùng csv.reader hoặc csv.DictReader để đọc quoting', 'Xóa mọi dấu phẩy', 'Đổi file thành JSON bằng cách thay ký tự'], answer: 1, explanation: 'Module csv hiểu dấu phẩy nằm trong field được quote và giữ nó như một giá trị.' },
      { prompt: 'Một amount không parse được nên được xử lý thế nào?', options: ['Âm thầm đổi thành 0', 'Ghi lỗi có vị trí/lý do và áp dụng chính sách đã định', 'Bỏ toàn bộ log', 'Coi chuỗi đó là số 0'], answer: 1, explanation: 'Giữ lỗi rõ ràng giúp không làm sai tổng và cho phép sửa nguồn dữ liệu.' },
      { prompt: 'Ba bước tách biệt hữu ích khi nhập dữ liệu là gì?', options: ['Parse → validate → aggregate', 'Aggregate → xóa → parse', 'Render → animate → upload', 'Commit → push → merge'], answer: 0, explanation: 'Tách ba trách nhiệm giúp kiểm tra parser, quy tắc dữ liệu và phép tổng hợp độc lập.' },
    ],
  },
  'js-web': {
    sections: [
      { title: 'Xác định quy tắc trước công thức', body: 'subtotal nên nhận danh sách mặt hàng và tỷ lệ giảm hợp lệ, rồi trả kết quả theo một hợp đồng rõ ràng. Cần biết giá là số tiền theo đơn vị nhỏ hay số thập phân, số lượng có thể bằng 0 không, discountRate biểu diễn 0.1 hay 10, và làm tròn ở mỗi dòng hay trên tổng. Những lựa chọn này ảnh hưởng kết quả; không thể suy ra chỉ từ tên hàm.' },
      { title: 'Thiết kế test phân biệt cách hiểu', body: 'Giỏ rỗng, giảm 0% và 100% là các trường hợp biên dễ tính nhẩm. Để phân biệt giảm theo từng dòng với giảm trên tổng, chọn giá và tỷ lệ tạo ra phần lẻ khác nhau sau làm tròn. Dùng tên test mô tả quy tắc mong đợi; kiểm tra cả input không hợp lệ để tránh trả NaN hoặc tổng âm.' },
    ],
    quiz: [
      { prompt: 'Trước khi cài subtotal, quy tắc nào cần được xác định?', options: ['Màu nút mua hàng', 'Đơn vị tiền, miền discountRate và quy tắc làm tròn', 'Tên branch', 'Kích thước màn hình'], answer: 1, explanation: 'Nếu chưa rõ đơn vị, miền và làm tròn thì cùng dữ liệu có thể cho nhiều đáp án đúng khác nhau.' },
      { prompt: 'Test nào là trường hợp biên hữu ích?', options: ['Chỉ giỏ có đúng 10 món', 'Giỏ rỗng và discountRate bằng 0 hoặc 1', 'Chỉ tên sản phẩm dài', 'Màu nền trang'], answer: 1, explanation: 'Các giá trị biên kiểm tra hành vi ở những trường hợp dễ sai hoặc khác thường.' },
      { prompt: 'Test nên kiểm tra điều gì?', options: ['Tên biến nội bộ của implementation', 'Hành vi/kết quả theo hợp đồng hàm', 'Số dòng code', 'Màu editor'], answer: 1, explanation: 'Test dựa vào hành vi giúp đổi cách triển khai mà không làm test mất ý nghĩa.' },
    ],
  },
  'python-auto': {
    sections: [
      { title: 'Đọc CSV không làm mất cấu trúc', body: 'CSV có header, dấu quote, dấu phẩy trong nội dung và quy tắc newline; tự tách bằng split dễ làm lệch cột. Python csv.DictReader tạo từng hàng theo tên cột, nhưng file vẫn cần kiểm tra encoding, header và field bắt buộc. Nên tách việc đọc file khỏi xử lý nghiệp vụ để có thể kiểm thử bằng dữ liệu văn bản nhỏ.' },
      { title: 'Lỗi dữ liệu phải nhìn thấy được', body: 'Sau khi parse, validation chuyển amount thành kiểu số và kiểm tra miền; aggregation chỉ nhận hàng hợp lệ. Khi amount là abc, không thay bằng 0 vì tổng khi đó trông hợp lý nhưng sai. Có thể từ chối cả file hoặc tiếp tục kèm danh sách lỗi theo dòng; quyết định phụ thuộc yêu cầu, nhưng phải báo rõ số hàng được chấp nhận và loại bỏ.' },
    ],
    quiz: [
      { prompt: 'Vì sao không nên parse CSV bằng split(",")?', options: ['CSV không có dấu phẩy', 'Dấu phẩy trong quoted field có thể là dữ liệu chứ không phải dấu phân cột', 'Python không hỗ trợ split', 'CSV chỉ chứa số'], answer: 1, explanation: 'Parser CSV hiểu quoting và dấu phân cách theo cấu trúc; split đơn giản thì không.' },
      { prompt: 'amount là "abc"; chính sách an toàn hơn là gì?', options: ['Tự đổi về 0', 'Báo lỗi rõ ràng và áp dụng chính sách loại/dừng đã định', 'Cộng 100', 'Bỏ qua nhưng không ghi nhận'], answer: 1, explanation: 'Không âm thầm biến dữ liệu sai thành số hợp lệ; cần nêu lỗi và khả năng kiểm tra.' },
      { prompt: 'Tách parsing, validation và aggregation giúp gì?', options: ['Tạo nhiều file hơn', 'Kiểm thử và chẩn đoán từng trách nhiệm riêng', 'Không cần test', 'Làm CSV tự sạch'], answer: 1, explanation: 'Mỗi bước có hợp đồng riêng nên dễ xác định lỗi đến từ cấu trúc, quy tắc hay phép tính.' },
    ],
  },
  'sql-data': {
    sections: [
      { title: 'Từ dòng giao dịch tới dòng tổng hợp', body: 'orders thường có một dòng cho mỗi đơn, trong khi báo cáo cần một dòng cho mỗi khách hàng. WHERE lọc các dòng trước khi GROUP BY gom các dòng còn lại theo customer_id; SUM(amount) cộng trong từng nhóm. Nếu SELECT thêm cột không được gom nhóm hoặc tổng hợp, cú pháp và hành vi phụ thuộc hệ quản trị, nên đối chiếu dialect cụ thể.' },
      { title: 'Ngày, NULL và trạng thái đơn', body: 'Khoảng thời gian nên được định nghĩa rõ timezone và biên bao gồm/exclusive. Dùng khoảng [start, next_day) thường tránh lỗi phần giờ cuối ngày. NULL không giống 0; SUM thường bỏ qua giá trị NULL, điều này có thể che dữ liệu thiếu. Đơn hủy cũng cần quy tắc rõ ràng. Hãy tạo dữ liệu nhỏ có nhiều đơn của một khách, một đơn hủy và mốc đúng biên để kiểm tra.' },
    ],
    quiz: [
      { prompt: 'Trong truy vấn tổng doanh thu theo khách, GROUP BY customer_id dùng để làm gì?', options: ['Sắp xếp khách theo tên', 'Gom các dòng thành nhóm theo khách hàng', 'Xóa giao dịch trùng', 'Tạo bảng mới'], answer: 1, explanation: 'GROUP BY tạo các nhóm, sau đó hàm tổng hợp tính SUM trong từng nhóm.' },
      { prompt: 'Vì sao cần quy định timezone cho bộ lọc ngày?', options: ['SQL không lưu ngày', 'Mốc ngày có thể lệch khi timestamp và timezone khác nhau', 'GROUP BY không hỗ trợ số', 'NULL chỉ xuất hiện ở UTC'], answer: 1, explanation: 'Mốc ngày theo múi giờ quyết định giao dịch nào thuộc khoảng cần báo cáo.' },
      { prompt: 'NULL trong amount có nên tự coi là 0 không?', options: ['Luôn luôn', 'Không; phải quyết định rõ vì NULL biểu thị thiếu/không biết, khác số 0', 'Có nếu dùng GROUP BY', 'SQL tự xóa dòng'], answer: 1, explanation: 'NULL và 0 khác ý nghĩa; chính sách phải theo nghiệp vụ và được kiểm thử.' },
    ],
  },
  'typescript-product': {
    sections: [
      { title: 'Kiểu compile time không xác thực phản hồi mạng', body: 'Khai báo interface cho biết chương trình TypeScript mong đợi hình dạng dữ liệu lúc biên dịch. JSON nhận từ mạng vẫn là dữ liệu runtime không đáng tin: server có thể thiếu field, đổi kiểu hoặc trả null. Ép kiểu bằng as chỉ yêu cầu compiler tin người viết, không kiểm tra payload thật. Vì vậy hãy bắt đầu từ unknown và kiểm tra từng điều kiện cần thiết.' },
      { title: 'Narrowing bằng kiểm tra', body: 'Trước khi đọc property, xác nhận giá trị không null, typeof là object và property có kiểu mong đợi; đồng thời cân nhắc array vì typeof [] cũng là object. Validator nên trả kết quả thành công có kiểu rõ hoặc lỗi mô tả field sai. Kiểm thử object hợp lệ, thiếu field, sai kiểu, null và giá trị phụ để bảo đảm validator không bỏ qua trường hợp nguy hiểm.' },
    ],
    quiz: [
      { prompt: 'Type assertion `payload as User` có xác minh dữ liệu JSON runtime không?', options: ['Có, nó kiểm tra toàn bộ field', 'Không, nó chỉ ảnh hưởng cách compiler nhìn giá trị', 'Có nếu interface có id', 'Nó gửi request lại'], answer: 1, explanation: 'Assertion không tạo kiểm tra runtime; cần validator hoặc guard kiểm tra dữ liệu thực.' },
      { prompt: 'Vì sao dữ liệu từ API nên bắt đầu ở kiểu unknown?', options: ['Để không bao giờ đọc được', 'Buộc code kiểm tra trước khi sử dụng như một kiểu cụ thể', 'Để tự chuyển thành string', 'Để compiler bỏ qua mọi lỗi'], answer: 1, explanation: 'unknown yêu cầu narrowing/validation trước khi sử dụng, giúp tránh tin mù quáng vào dữ liệu mạng.' },
      { prompt: 'Bộ test validator nào đầy đủ hơn?', options: ['Chỉ một object đúng', 'Object đúng, thiếu field, sai kiểu và null', 'Chỉ một chuỗi', 'Không cần test nếu có interface'], answer: 1, explanation: 'Payload lỗi và null là các trường hợp thực tế cần bảo đảm validator từ chối đúng.' },
    ],
  },
  'kotlin-mobile': {
    sections: [
      { title: 'Trạng thái loại trừ lẫn nhau', body: 'Nếu UI dùng các cờ isLoading, hasError, hasData độc lập, có thể xuất hiện tổ hợp vô nghĩa như vừa loading vừa error và success. Mô hình trạng thái đóng như Loading, Success(data) và Error(message) diễn tả các trường hợp hợp lệ rõ ràng hơn. Success với danh sách rỗng vẫn là tải thành công; màn hình có thể hiển thị empty state riêng thay vì xem đó là lỗi.' },
      { title: 'Chuyển tiếp theo hành động người dùng', body: 'Một chu trình điển hình: bắt đầu tải → Loading; request thành công → Success; thất bại → Error; người dùng retry → Loading rồi Success hoặc Error. Mỗi trạng thái nên có UI tương ứng và hành động hợp lệ. Khi có request cũ hoàn tất sau request mới, cần chính sách để tránh dữ liệu cũ ghi đè trạng thái mới; chi tiết triển khai tùy kiến trúc ứng dụng.' },
    ],
    quiz: [
      { prompt: 'Vì sao một kiểu trạng thái đóng thường tốt hơn nhiều boolean độc lập?', options: ['Giảm số màu', 'Ngăn hoặc hạn chế biểu diễn tổ hợp trạng thái mâu thuẫn', 'Không cần xử lý lỗi', 'Tự retry request'], answer: 1, explanation: 'Sealed class/interface biểu diễn tập trạng thái hợp lệ và buộc code xử lý các trường hợp.' },
      { prompt: 'Request thành công với danh sách rỗng nên được xem là gì?', options: ['Luôn là lỗi mạng', 'Success với dữ liệu rỗng, UI có thể hiện empty state', 'Loading vô hạn', 'Không có trạng thái'], answer: 1, explanation: 'Không có kết quả là một kết quả hợp lệ nếu request thành công; cần phân biệt với lỗi.' },
      { prompt: 'Người dùng retry sau trạng thái Error thì chuyển tiếp hợp lý là gì?', options: ['Error → Loading → Success hoặc Error', 'Error → Success trước khi gọi mạng', 'Error → xóa ứng dụng', 'Error → không đổi nhưng báo thành công'], answer: 0, explanation: 'Retry khởi động lại request, vì vậy trạng thái trở về Loading rồi cập nhật theo kết quả.' },
    ],
  },
  'go-backend': {
    sections: [
      { title: 'Lỗi đi qua các tầng', body: 'Repository biết thao tác lưu trữ và lỗi hạ tầng; service áp dụng quy tắc nghiệp vụ; HTTP handler chuyển kết quả thành status và response phù hợp. Không phải tầng nào cũng nên quyết định mã HTTP. Có thể bọc lỗi để bổ sung ngữ cảnh nhưng giữ nguyên nguyên nhân bằng cơ chế hỗ trợ errors.Is/errors.As khi cần phân loại.' },
      { title: 'Thông tin nội bộ và phản hồi bên ngoài', body: 'Log nội bộ cần đủ ngữ cảnh để điều tra như request ID và thao tác thất bại, nhưng không ghi token, mật khẩu hoặc dữ liệu nhạy cảm. Client nên nhận thông báo ổn định và có thể hành động; không gửi stack trace, chuỗi kết nối hay SQL. Test cả response lẫn log ở mức phù hợp để chắc chắn lỗi được quan sát nội bộ mà không làm lộ chi tiết.' },
    ],
    quiz: [
      { prompt: 'Tầng nào thường có ngữ cảnh để quyết định biểu diễn lỗi thành HTTP response?', options: ['HTTP handler', 'Ổ cứng', 'Trình duyệt người dùng', 'Compiler'], answer: 0, explanation: 'Handler là ranh giới HTTP nên có thể ánh xạ lỗi nội bộ sang status/response theo hợp đồng API.' },
      { prompt: 'Thông tin nào không nên gửi trong response lỗi cho client?', options: ['Mã lỗi ổn định', 'Stack trace hoặc chuỗi kết nối database', 'Request ID', 'Thông báo có thể hành động'], answer: 1, explanation: 'Stack trace/credentials có thể tiết lộ cấu trúc và bí mật nội bộ.' },
      { prompt: 'Log lỗi nên tránh điều gì?', options: ['Ghi request correlation ID', 'Ghi token hoặc mật khẩu', 'Ghi thao tác thất bại', 'Ghi lớp lỗi'], answer: 1, explanation: 'Log có thể được lưu/chia sẻ rộng; bí mật cần loại trừ hoặc che trước khi ghi.' },
    ],
  },
};
