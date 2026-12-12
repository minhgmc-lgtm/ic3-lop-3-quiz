export const QUESTION_PAGES = {
  'p1-01': 'Trang 1 / 35',
  'p1-02': 'Trang 1 / 35',
  'p1-03': 'Trang 2 / 35',
  'p1-04': 'Trang 2 / 35',
  'p1-05': 'Trang 3 / 35',
  'p1-06': 'Trang 3 / 35',
  'p1-07': 'Trang 4 / 35',
  'p1-08': 'Trang 4 / 35',
  'p1-09': 'Trang 4 - 5 / 35',
  'p1-10': 'Trang 5 / 35',
  'p1-11': 'Trang 5 / 35',
  'p1-12': 'Trang 6 / 35',
  'p1-13': 'Trang 6 / 35',
  'p1-14': 'Trang 6 - 7 / 35',
  'p1-15': 'Trang 7 / 35',
  'p1-16': 'Trang 7 - 8 / 35',
  'p1-17': 'Trang 8 / 35',
  'p1-18': 'Trang 8 / 35',
  'p1-19': 'Trang 9 / 35',
  'p1-20': 'Trang 9 / 35',
  'p1-21': 'Trang 10 / 35',
  'p1-22': 'Trang 10 / 35',
  'p1-23': 'Trang 10 / 35',
  'p1-24': 'Trang 11 / 35',
  'p1-25': 'Trang 11 / 35',
  'p1-26': 'Trang 11 - 12 / 35',
  'p1-27': 'Trang 12 / 35',
  'p1-28': 'Trang 12 / 35',
  'p1-29': 'Trang 13 / 35',
  'p1-30': 'Trang 13 / 35',
  'p2-01': 'Trang 14 / 35',
  'p2-02': 'Trang 14 / 35',
  'p2-03': 'Trang 15 / 35',
  'p2-04': 'Trang 15 / 35',
  'p2-05': 'Trang 16 / 35',
  'p2-06': 'Trang 16 / 35',
  'p2-07': 'Trang 17 / 35',
  'p2-08': 'Trang 17 / 35',
  'p2-09': 'Trang 18 / 35',
  'p2-10': 'Trang 18 / 35',
  'p2-11': 'Trang 19 / 35',
  'p2-12': 'Trang 19 / 35',
  'p2-13': 'Trang 19 / 35',
  'p2-14': 'Trang 20 / 35',
  'p2-15': 'Trang 20 / 35',
  'p2-16': 'Trang 21 / 35',
  'p2-17': 'Trang 21 / 35'
};

export const CATEGORIES = [
  {
    id: 'all',
    name: 'Tất cả 47 câu',
    shortName: 'Tất cả',
    color: '#6366F1',
    bg: '#EEF2FF',
    image: '/images/mascot.jpg',
    description: 'Ôn tập trọn bộ Phần 1 & Phần 2'
  },
  {
    id: 'devices',
    name: 'Máy tính & Thiết bị',
    shortName: 'Thiết bị',
    color: '#F59E0B',
    bg: '#FEF3C7',
    image: '/images/cat-devices.jpg',
    description: 'Phần cứng, thiết bị ngoại vi, sạc pin & bảo vệ máy'
  },
  {
    id: 'internet',
    name: 'Internet & Trình duyệt',
    shortName: 'Internet',
    color: '#0EA5E9',
    bg: '#E0F2FE',
    image: '/images/cat-internet.jpg',
    description: 'Trình duyệt, URL, Bookmark, tìm kiếm & ứng dụng web'
  },
  {
    id: 'safety',
    name: 'An toàn & Công dân số',
    shortName: 'An toàn số',
    color: '#10B981',
    bg: '#D1FAE5',
    image: '/images/cat-safety.jpg',
    description: 'Mật khẩu, dấu chân số, chống bắt nạt & lừa đảo'
  },
  {
    id: 'communication',
    name: 'Giao tiếp & Cộng tác',
    shortName: 'Giao tiếp',
    color: '#EC4899',
    bg: '#FCE7F3',
    image: '/images/cat-communication.jpg',
    description: 'Email, tin nhắn, video call, làm việc nhóm & sự thật'
  },
  {
    id: 'office',
    name: 'Tài liệu & Bàn phím',
    shortName: 'Tài liệu',
    color: '#8B5CF6',
    bg: '#EDE9FE',
    image: '/images/cat-office.jpg',
    description: 'Văn bản, trình chiếu, phím chức năng & khởi động app'
  }
];

export const QUESTIONS = [
  // ==================== PHẦN 1 (30 CHỦ ĐỀ) ====================
  {
    id: 'p1-01',
    part: 1,
    topicNum: 1,
    category: 'office',
    type: 'matching',
    illustrationId: 'files-qr-folder',
    question: 'Ghép mỗi thuật ngữ bên trái với định nghĩa đúng bên phải nhé!',
    pairs: [
      {
        id: 'file',
        left: 'Tập tin (Files)',
        right: 'Tài nguyên để lưu trữ thông tin có sẵn cho một chương trình máy tính'
      },
      {
        id: 'qr',
        left: 'Mã QR (QR Code)',
        right: 'Mã có thể đọc được bằng máy, gồm các ô vuông đen trắng thường dùng để lưu URL hoặc thông tin khác'
      },
      {
        id: 'folder',
        left: 'Thư mục (Folders)',
        right: 'Vị trí ảo để lưu trữ và sắp xếp các ứng dụng, tài liệu, dữ liệu'
      }
    ],
    explanation:
      'Bé hãy tưởng tượng Thư mục (Folder) giống như chiếc cặp sách, còn Tập tin (File) là từng quyển vở bên trong! Còn Mã QR là những ô vuông đen trắng kỳ diệu giúp điện thoại quét nhanh đường link hoặc thông tin thanh toán.',
    tip: 'Mã QR thường gặp rất nhiều ở cửa hàng tiện lợi, siêu thị hoặc trên hộp sữa!'
  },
  {
    id: 'p1-02',
    part: 1,
    topicNum: 2,
    category: 'devices',
    type: 'yesno',
    illustrationId: 'desktop-vs-mobile',
    question: 'Với mỗi câu sau, bé hãy chọn Đúng (Yes) hoặc Sai (No) nhé:',
    statements: [
      { id: 's1', text: 'Máy tính để bàn có thể di chuyển được dễ dàng như điện thoại', answer: false },
      { id: 's2', text: 'Điện thoại thông minh, máy tính bảng và máy tính xách tay có thể di động được', answer: true },
      { id: 's3', text: 'Tai nghe (Headsets, headphones), loa đều là thiết bị ngoại vi cho âm thanh (Sound/Audio)', answer: true }
    ],
    explanation:
      'Máy tính để bàn được thiết kế đặt cố định một chỗ với nhiều dây nối. Còn điện thoại, máy tính bảng và laptop nhỏ gọn có pin nên mang đi khắp nơi được! Loa và tai nghe là thiết bị ngoại vi phát ra âm thanh (thiết bị xuất - Output).',
    tip: 'Thiết bị nhập (Input) đưa dữ liệu vào máy (chuột, bàn phím); Thiết bị xuất (Output) đưa thông tin ra cho bé (loa, màn hình, máy in).'
  },
  {
    id: 'p1-03',
    part: 1,
    topicNum: 3,
    category: 'internet',
    type: 'multi',
    illustrationId: 'smartphone-internet',
    question: 'Điện thoại thông minh có thể kết nối với Internet bằng những cách nào? (Chọn tất cả đáp án đúng)',
    options: [
      { id: 'a', text: 'USB', correct: false },
      { id: 'b', text: 'Ethernet (cáp mạng máy tính)', correct: false },
      { id: 'c', text: 'Wi-Fi', correct: true },
      { id: 'd', text: 'Gói dữ liệu từ nhà cung cấp dịch vụ di động (3G/4G/5G)', correct: true }
    ],
    explanation:
      'Điện thoại thông minh dùng sóng không dây! Bé có thể vào mạng bằng Wi-Fi ở nhà hoặc dùng gói dữ liệu di động (4G/5G) khi ra ngoài. USB là thiết bị lưu trữ dữ liệu, còn Ethernet là cổng cắm dây mạng trên máy tính bàn.',
    tip: 'Khi ở nhà hoặc trường học, dùng Wi-Fi sẽ giúp tốc độ ổn định và tiết kiệm gói cước di động hơn!'
  },
  {
    id: 'p1-04',
    part: 1,
    topicNum: 4,
    category: 'safety',
    type: 'multi',
    illustrationId: 'digital-footprint',
    question: 'Điều nào sau đây là một phần của "dấu chân kỹ thuật số" (digital footprint) của bạn? (Chọn tất cả đáp án đúng)',
    options: [
      { id: 'a', text: 'Nhận xét của bạn về bài đăng trên mạng xã hội của một người bạn', correct: true },
      { id: 'b', text: 'Họ và tên của bạn (chỉ ở ngoài đời, chưa đăng lên mạng)', correct: false },
      { id: 'c', text: 'Email bạn đã gửi', correct: true },
      { id: 'd', text: 'Ảnh bạn đã đăng lên mạng xã hội', correct: true }
    ],
    explanation:
      'Mỗi khi bé bình luận, gửi email hay đăng ảnh lên mạng, bé đều để lại "dấu chân kỹ thuật số" giống như bước chân trên cát vậy! Vì thế mình luôn phải lịch sự và cẩn thận khi hoạt động trên Internet nhé.',
    tip: 'Dấu chân kỹ thuật số là dấu vết dữ liệu bạn để lại khi sử dụng Internet.'
  },
  {
    id: 'p1-05',
    part: 1,
    topicNum: 5,
    category: 'safety',
    type: 'single',
    illustrationId: 'positive-citizen',
    question: 'Một công dân kỹ thuật số tích cực (positive digital citizen) nên làm gì?',
    options: [
      { id: 'a', text: 'Chia sẻ tên, địa chỉ của mọi người hoặc dữ liệu cá nhân khác', correct: false },
      { id: 'b', text: 'Viết bình luận trực tuyến tiêu cực, chê bai bạn khác', correct: false },
      { id: 'c', text: 'Báo cáo hành vi bắt nạt trực tuyến (cyberbullying) cho người lớn', correct: true }
    ],
    explanation:
      'Công dân kỹ thuật số tích cực là người văn minh: không nói lời làm tổn thương người khác, biết bảo vệ thông tin cá nhân và dũng cảm báo cho bố mẹ, thầy cô khi thấy bắt nạt trên mạng!',
    tip: 'Không sử dụng các từ ngữ thô lỗ, không phù hợp khi dùng mạng xã hội nhé!'
  },
  {
    id: 'p1-06',
    part: 1,
    topicNum: 6,
    category: 'internet',
    type: 'matching',
    illustrationId: 'browser-website-search',
    question: 'Ghép mỗi thuật ngữ Internet với định nghĩa đúng nhé!',
    pairs: [
      {
        id: 'browser',
        left: 'Trình duyệt web (Web Browser)',
        right: 'Một chương trình phần mềm được sử dụng để điều hướng trên World Wide Web'
      },
      {
        id: 'website',
        left: 'Trang web (Website)',
        right: 'Tập hợp các trang web có thể truy cập công khai và chia sẻ với một tên miền duy nhất'
      },
      {
        id: 'search',
        left: 'Công cụ tìm kiếm (Search Engine)',
        right: 'Một chương trình hoặc phần mềm được sử dụng để tìm kiếm thông tin trên World Wide Web'
      }
    ],
    explanation:
      'Trình duyệt web (như Chrome, Edge, Safari) giống như chiếc xe giúp bé đi dạo trên Internet. Công cụ tìm kiếm (như Google, Bing, DuckDuckGo) là người chỉ đường giúp bé tìm thông tin. Còn Website là ngôi nhà chứa nhiều trang web cùng chung tên miền!',
    tip: 'Ví dụ công cụ tìm kiếm nổi tiếng: Google, Bing, DuckDuckGo.'
  },
  {
    id: 'p1-07',
    part: 1,
    topicNum: 7,
    category: 'internet',
    type: 'yesno',
    illustrationId: 'browser-ui',
    question: 'Những thành phần nào sau đây thuộc giao diện của trình duyệt web? (Chọn Yes hoặc No)',
    statements: [
      { id: 's1', text: 'Thẻ (Tab)', answer: true },
      { id: 's2', text: 'Cửa sổ (Window)', answer: true },
      { id: 's3', text: 'Thanh địa chỉ (Address Bar)', answer: true },
      { id: 's4', text: 'Công cụ tìm kiếm (Search Engine)', answer: false },
      { id: 's5', text: 'Tác giả trang Web (Site Author)', answer: false },
      { id: 's6', text: 'Các ứng dụng (Applications)', answer: false }
    ],
    explanation:
      'Khi mở trình duyệt web (Chrome, Edge...), bé luôn thấy: Cửa sổ trình duyệt, các Thẻ (Tab) ở phía trên để mở nhiều trang cùng lúc, và Thanh địa chỉ (Address Bar) để gõ tên trang web.',
    tip: 'Các trình duyệt web khác nhau đều có các thành phần giao diện cơ bản giống nhau!'
  },
  {
    id: 'p1-08',
    part: 1,
    topicNum: 8,
    category: 'internet',
    type: 'single',
    illustrationId: 'url-signpost',
    question: 'URL là gì?',
    options: [
      { id: 'a', text: 'Một hình thức nhắn tin giữa người này với người khác qua Internet', correct: false },
      { id: 'b', text: 'Một trang web hoặc email giả được thiết kế trông có vẻ đáng tin cậy', correct: false },
      { id: 'c', text: 'Địa chỉ duy nhất của tài nguyên/trang web trên mạng sử dụng tên miền mà mọi người có thể truy cập được', correct: true }
    ],
    explanation:
      'URL (viết tắt của Uniform Resource Locator) chính là "địa chỉ nhà" của một trang web trên Internet! Nhờ có URL (ví dụ: youtube.com) mà trình duyệt biết chính xác nơi cần đưa bé đến.',
    tip: 'Các URL quen thuộc bé hay gặp: youtube.com, google.com...'
  },
  {
    id: 'p1-09',
    part: 1,
    topicNum: 9,
    category: 'internet',
    type: 'single',
    illustrationId: 'bookmark-star',
    question: 'Cách nhanh nhất để lưu một trang web mà sau này bạn có thể dễ dàng quay lại trang web đó là gì?',
    options: [
      { id: 'a', text: 'Viết URL vào một cuốn sổ tay', correct: false },
      { id: 'b', text: 'Tạo dấu trang (Bookmark)', correct: true },
      { id: 'c', text: 'Chụp ảnh màn hình của trang web', correct: false }
    ],
    explanation:
      'Tạo dấu trang (Bookmark - biểu tượng ngôi sao ⭐ trên thanh địa chỉ) giúp bé lưu lại trang web yêu thích chỉ với 1 cú nhấp chuột, lần sau mở lên là vào ngay không cần gõ lại!',
    tip: 'Phím tắt siêu nhanh để tạo Bookmark trên máy tính là nhấn Ctrl + D!'
  },
  {
    id: 'p1-10',
    part: 1,
    topicNum: 10,
    category: 'internet',
    type: 'single',
    illustrationId: 'webpage-school',
    question: 'Tùy chọn nào sau đây là ví dụ về một trang web (Web Page)?',
    options: [
      { id: 'a', text: 'Một email gửi giữa các học sinh ở các trường khác nhau', correct: false },
      { id: 'b', text: 'Trang chủ trên trang web của trường học', correct: true },
      { id: 'c', text: 'Một ứng dụng được tải xuống trên điện thoại thông minh', correct: false }
    ],
    explanation:
      'Một Website giống như một cuốn sách lớn, còn mỗi Trang web (Web Page) giống như một trang giấy bên trong cuốn sách đó. Trang chủ của trường học chính là một Web Page!',
    tip: 'Website có thể dùng cho nhiều mục đích: học tập, đọc tin tức, giải trí, mua sắm...'
  },
  {
    id: 'p1-11',
    part: 1,
    topicNum: 11,
    category: 'office',
    type: 'yesno',
    illustrationId: 'text-document-edit',
    question: 'Những thao tác nào sau đây bạn có thể thực hiện với tài liệu văn bản (Text Document)?',
    statements: [
      { id: 's1', text: 'Tăng kích thước phông chữ (font size)', answer: true },
      { id: 's2', text: 'Làm nổi bật (highlight) văn bản', answer: true },
      { id: 's3', text: 'Thay đổi mật khẩu (password) email của bạn', answer: false }
    ],
    explanation:
      'Trong tài liệu văn bản, bé có thể phóng to chữ, tô màu nổi bật (highlight), căn lề, gạch chân hay in nghiêng cho đẹp. Còn đổi mật khẩu email thì phải vào phần cài đặt tài khoản email nhé!',
    tip: 'Tập tin văn bản thuần túy có phần mở rộng là .txt.'
  },
  {
    id: 'p1-12',
    part: 1,
    topicNum: 12,
    category: 'office',
    type: 'single',
    illustrationId: 'presentation-stage',
    question: 'Trong tình huống nào sau đây phù hợp nhất để sử dụng bài trình chiếu kỹ thuật số (Digital Presentation)?',
    options: [
      { id: 'a', text: 'Phát biểu, thuyết trình trước khán giả', correct: true },
      { id: 'b', text: 'Viết một bài văn luận dài cho trường học', correct: false },
      { id: 'c', text: 'Gửi tin nhắn văn bản nhanh cho một nhóm người', correct: false }
    ],
    explanation:
      'Bài trình chiếu có hình ảnh, chữ to, âm thanh và hiệu ứng sinh động nên cực kỳ phù hợp khi bé đứng trước lớp hoặc khán giả để thuyết trình!',
    tip: 'Phần mềm trình chiếu phổ biến: PowerPoint, Google Slides, Canva.'
  },
  {
    id: 'p1-13',
    part: 1,
    topicNum: 13,
    category: 'office',
    type: 'single',
    illustrationId: 'keyboard-enter',
    question: 'Bạn nên nhấn phím đặc biệt nào trên bàn phím tiêu chuẩn để bắt đầu một đoạn mới (xuống dòng) trong tài liệu văn bản?',
    options: [
      { id: 'a', text: 'Enter / Return', correct: true },
      { id: 'b', text: 'Tab', correct: false },
      { id: 'c', text: 'Caps Lock', correct: false },
      { id: 'd', text: 'Backspace / Delete', correct: false },
      { id: 'e', text: 'Esc', correct: false }
    ],
    explanation:
      'Phím Enter (hoặc Return) dùng để đưa con trỏ xuống đầu dòng tiếp theo để bắt đầu đoạn văn mới! Còn Tab để thụt đầu dòng, Caps Lock để viết chữ HOA, Backspace/Delete để xóa chữ, và Esc để thoát/hủy lệnh.',
    tip: 'Mẹo nhỏ: Trong Zalo khi chat, nhấn Enter là gửi tin nhắn, muốn xuống dòng bé nhấn Shift + Enter nhé!'
  },
  {
    id: 'p1-14',
    part: 1,
    topicNum: 14,
    category: 'communication',
    type: 'single',
    illustrationId: 'email-greeting',
    question: 'Lời chào nào sau đây thích hợp nhất khi học sinh gửi email cho giáo viên?',
    options: [
      { id: 'a', text: 'Chào! Thế nào rồi? (Hey! How\'s it going?)', correct: false },
      { id: 'b', text: 'Thưa thầy/cô hoặc Thưa giáo sư, (Dear Professor,)', correct: true },
      { id: 'c', text: 'Khi nào bài tập hết hạn vậy?', correct: false }
    ],
    explanation:
      'Khi viết email cho thầy cô hoặc người lớn, bé nhớ dùng lời chào lịch sự, tôn trọng và viết hoa chữ cái đầu tiên (ví dụ: "Thưa cô," hoặc "Dear Professor,") nhé!',
    tip: 'Lời chào là ấn tượng đầu tiên rất quan trọng trong giao tiếp!'
  },
  {
    id: 'p1-15',
    part: 1,
    topicNum: 15,
    category: 'communication',
    type: 'matching',
    illustrationId: 'communication-modes',
    question: 'Nối mỗi hình thức giao tiếp bên trái với định nghĩa đúng bên phải nhé!',
    pairs: [
      {
        id: 'inapp',
        left: 'Tin nhắn trong ứng dụng (In-app messaging)',
        right: 'Tin nhắn được gửi đến mọi người khi họ đang trực tiếp hoạt động trong một ứng dụng'
      },
      {
        id: 'email',
        left: 'Thư điện tử (Email)',
        right: 'Một tin nhắn điện tử được gửi qua Internet có thể chứa văn bản, tập tin, hình ảnh đính kèm'
      },
      {
        id: 'video',
        left: 'Trò chuyện video (Video chat)',
        right: 'Giao tiếp trực diện, nhìn thấy mặt nhau với những người dùng Internet khác bằng webcam'
      }
    ],
    explanation:
      'Mỗi cách liên lạc có điểm mạnh riêng: Video chat giúp nhìn thấy mặt nhau qua webcam (như Zoom, Google Meet), Email gửi được thư dài kèm tệp, còn In-app messaging giúp chat ngay trong ứng dụng đang mở!',
    tip: 'Các phần mềm video call quen thuộc: Zoom, Google Meet, Microsoft Teams.'
  },
  {
    id: 'p1-16',
    part: 1,
    topicNum: 16,
    category: 'communication',
    type: 'matching',
    illustrationId: 'communication-scenarios',
    question: 'Ghép mỗi tình huống bên trái với phương pháp giao tiếp thích hợp nhất bên phải!',
    pairs: [
      {
        id: 'support',
        left: 'Liên hệ với bộ phận hỗ trợ trực tuyến ngay trên trang web/app của sản phẩm',
        right: 'Tin nhắn trong ứng dụng (In-app message)'
      },
      {
        id: 'schedule',
        left: 'Gửi lịch tập luyện đã sửa đổi cho tất cả mọi người trong đội thể thao',
        right: 'Thư điện tử (Email)'
      },
      {
        id: 'late',
        left: 'Thông báo nhanh cho bạn bè rằng bạn đang đến muộn',
        right: 'Tin nhắn văn bản (Text message SMS)'
      }
    ],
    explanation:
      'Tin nhắn SMS rất nhanh gọn (tối đa 160 ký tự không dấu hoặc 70 ký tự có dấu tiếng Việt) nên hợp báo tin gấp như đang đến muộn. Gửi lịch cho cả đội cần trang trọng và có thể đính kèm tệp nên dùng Email!',
    tip: 'Zalo hiện nay kết hợp được cả nhắn tin, gửi tệp và gọi video rất tiện lợi.'
  },
  {
    id: 'p1-17',
    part: 1,
    topicNum: 17,
    category: 'communication',
    type: 'yesno',
    illustrationId: 'email-parts',
    question: 'Những mục nào sau đây là thành phần cơ bản của một bức thư điện tử (Email)?',
    statements: [
      { id: 's1', text: 'Chủ đề (Subject)', answer: true },
      { id: 's2', text: 'Nội dung thư (Message Body)', answer: true },
      { id: 's3', text: 'Chữ ký (Signature)', answer: true },
      { id: 's4', text: 'Mật khẩu (Passwords)', answer: false },
      { id: 's5', text: 'Mã QR (QR Codes)', answer: false }
    ],
    explanation:
      'Một bức Email chuẩn luôn có: Địa chỉ người nhận/gửi, Chủ đề (Subject) để biết thư nói về gì, Nội dung thư (Message Body) và Chữ ký (Signature) ở cuối. Tuyệt đối KHÔNG gửi mật khẩu của mình trong email nhé!',
    tip: 'Viết email nên ngắn gọn, tiêu đề rõ ràng và nhớ kiểm tra chính tả trước khi bấm Gửi!'
  },
  {
    id: 'p1-18',
    part: 1,
    topicNum: 18,
    category: 'communication',
    type: 'yesno',
    illustrationId: 'facts-vs-opinions',
    question: 'Đâu là những ví dụ về SỰ THẬT (Facts)? (Chọn Yes nếu là Sự thật, No nếu là Ý kiến)',
    statements: [
      { id: 's1', text: 'Có 24 giờ trong một ngày', answer: true },
      { id: 's2', text: 'Nhảy dù rất nguy hiểm', answer: false },
      { id: 's3', text: 'Thật là một ngày tuyệt vời', answer: false }
    ],
    explanation:
      'Sự thật (Facts) là điều có căn cứ, chứng minh được và luôn đúng với tất cả mọi người (như 1 ngày có 24 giờ). Còn "nguy hiểm" hay "tuyệt vời" là Ý kiến/Cảm nhận riêng của từng người!',
    tip: 'Sự thật không thể thay đổi, còn ý kiến có thể khác nhau ở mỗi người.'
  },
  {
    id: 'p1-19',
    part: 1,
    topicNum: 19,
    category: 'communication',
    type: 'single',
    illustrationId: 'teamwork-puzzle',
    question: 'Cộng tác (Collaboration) là gì?',
    options: [
      { id: 'a', text: 'Cạnh tranh nhau để giành điểm cao nhất trong lớp', correct: false },
      { id: 'b', text: 'Ngồi làm việc một mình trên máy tính hàng tuần', correct: false },
      { id: 'c', text: 'Khi mọi người cùng làm việc với nhau để hoàn thành một nhiệm vụ chung', correct: true }
    ],
    explanation:
      'Cộng tác (Collaboration) là cùng chung sức, giúp đỡ lẫn nhau để hoàn thành một công việc vì mục tiêu chung! Cả nhóm có thể cộng tác trực tiếp trên lớp hoặc cộng tác online qua máy tính.',
    tip: 'Có 2 hình thức cộng tác: Cộng tác trực tiếp (offline) và Cộng tác trực tuyến (online).'
  },
  {
    id: 'p1-20',
    part: 1,
    topicNum: 20,
    category: 'communication',
    type: 'multi',
    illustrationId: 'collaboration-goals',
    question: 'Mục tiêu của sự cộng tác (Collaboration) là gì? (Chọn tất cả đáp án đúng)',
    options: [
      { id: 'a', text: 'Làm việc cùng nhau để đạt được một kết quả chung', correct: true },
      { id: 'b', text: 'Giữ kín ý tưởng và kiến thức cho riêng mình', correct: false },
      { id: 'c', text: 'Ép buộc mọi người phải đồng ý với ý kiến của bạn', correct: false },
      { id: 'd', text: 'Chia sẻ ý tưởng và kiến thức với nhau', correct: true }
    ],
    explanation:
      'Khi làm việc nhóm (cộng tác), mọi người cần chia sẻ ý tưởng hay, biết lắng nghe bạn khác để cùng nhau tạo ra kết quả tốt nhất!',
    tip: 'Biết lắng nghe người khác là chìa khóa giúp làm việc nhóm siêu hiệu quả!'
  },
  {
    id: 'p1-21',
    part: 1,
    topicNum: 21,
    category: 'safety',
    type: 'single',
    illustrationId: 'media-balance',
    question: 'Cân bằng phương tiện truyền thông (Media Balance) là gì?',
    options: [
      { id: 'a', text: 'Dành tất cả thời gian rảnh để chơi điện thoại thông minh', correct: false },
      { id: 'b', text: 'Một bài trình chiếu kết hợp hình ảnh, văn bản và âm thanh', correct: false },
      { id: 'c', text: 'Sử dụng thiết bị công nghệ hợp lý để cảm thấy khỏe mạnh và cân bằng với các hoạt động sống khác', correct: true }
    ],
    explanation:
      'Media Balance nghĩa là bé dùng máy tính, iPad vừa đủ thời gian, sau đó dành thời gian chơi thể thao, đọc sách, giúp bố mẹ và trò chuyện cùng bạn bè để mắt khỏe và người vui!',
    tip: 'Bé hãy đặt giới hạn thời gian dùng màn hình và có khoảng thời gian "không công nghệ" mỗi ngày nhé!'
  },
  {
    id: 'p1-22',
    part: 1,
    topicNum: 22,
    category: 'safety',
    type: 'single',
    illustrationId: 'strong-password',
    question: 'Mật khẩu an toàn là gì?',
    options: [
      { id: 'a', text: 'Mật khẩu chỉ gồm toàn các số đơn giản như 123456', correct: false },
      { id: 'b', text: 'Mật khẩu khó đoán bởi con người hoặc máy tính', correct: true },
      { id: 'c', text: 'Mật khẩu mà một người bạn đã cho bạn biết', correct: false }
    ],
    explanation:
      'Mật khẩu an toàn giống như ổ khóa siêu chắc: dài từ 8–15 ký tự, kết hợp chữ HOA, chữ thường, số và ký tự đặc biệt (như @, #, !), và không dùng chung cho nhiều tài khoản!',
    tip: 'Không đặt mật khẩu là ngày sinh hay "123456", và không chia sẻ mật khẩu cho bạn bè!'
  },
  {
    id: 'p1-23',
    part: 1,
    topicNum: 23,
    category: 'devices',
    type: 'multi',
    illustrationId: 'device-hazards',
    question: 'Những yếu tố nào sau đây có thể làm hỏng thiết bị máy tính / điện thoại? (Chọn tất cả đáp án đúng)',
    options: [
      { id: 'a', text: 'Ngón tay (bẩn, ướt hoặc ấn quá mạnh lên màn hình)', correct: true },
      { id: 'b', text: 'Nước mưa (Rain)', correct: true },
      { id: 'c', text: 'Thực phẩm, đồ ăn thức uống (Food)', correct: true }
    ],
    explanation:
      'Cả 3 yếu tố đều có thể làm hỏng máy! Nước mưa hay đồ uống đổ vào gây chập mạch; vụn thức ăn kẹt vào bàn phím; ngón tay dính dầu mỡ hoặc ấn mạnh có thể làm xước, hỏng màn hình.',
    tip: 'Bảo vệ máy tính bằng túi chống sốc, không ăn uống sát bàn phím và tránh nơi quá nóng hoặc quá lạnh!'
  },
  {
    id: 'p1-24',
    part: 1,
    topicNum: 24,
    category: 'devices',
    type: 'yesno',
    illustrationId: 'ergonomics-posture',
    question: 'Tư thế ngồi nào sau đây phù hợp với công thái học (Ergonomics) giúp bé khỏe mạnh khi dùng máy tính?',
    statements: [
      { id: 's1', text: 'Giữ hai bàn chân đặt phẳng trên sàn nhà', answer: true },
      { id: 's2', text: 'Cúi gập người về phía trước để nhìn sát màn hình', answer: false },
      { id: 's3', text: 'Bắt chéo chân dưới bàn làm việc', answer: false },
      { id: 's4', text: 'Thư giãn hai vai thoải mái', answer: true }
    ],
    explanation:
      'Công thái học (Ergonomics) giúp cơ thể không bị đau lưng, mỏi cổ hay cận thị! Bé hãy ngồi thẳng lưng, vai thả lỏng, mắt nhìn ngang tầm màn hình và hai chân đặt vững trên sàn nhé.',
    tip: 'Có cả bàn phím, chuột và ghế công thái học thiết kế riêng để bảo vệ cột sống cho bé!'
  },
  {
    id: 'p1-25',
    part: 1,
    topicNum: 25,
    category: 'safety',
    type: 'single',
    illustrationId: 'cyberbullying-stop',
    question: 'Bắt nạt trực tuyến (Cyberbullying) là gì?',
    options: [
      { id: 'a', text: 'Sử dụng công nghệ để quấy rối, đe dọa hoặc khiến người khác xấu hổ', correct: true },
      { id: 'b', text: 'Gửi tin nhắn chào hỏi cho những người bạn vừa gặp', correct: false },
      { id: 'c', text: 'Cung cấp thông tin cá nhân của bạn cho một người lạ trực tuyến', correct: false }
    ],
    explanation:
      'Bắt nạt trên mạng là hành vi lặp đi lặp lại dùng tin nhắn, bình luận hay hình ảnh xấu để trêu chọc, đe dọa làm người khác buồn bã, sợ hãi. Nếu gặp chuyện này, bé hãy báo ngay cho bố mẹ hoặc thầy cô!',
    tip: 'Luôn lịch sự, văn minh và nói KHÔNG với bắt nạt trực tuyến!'
  },
  {
    id: 'p1-26',
    part: 1,
    topicNum: 26,
    category: 'safety',
    type: 'multi',
    illustrationId: 'private-info-lock',
    question: 'Những thông tin cá nhân nào sau đây KHÔNG NÊN chia sẻ công khai trực tuyến? (Chọn tất cả đáp án đúng)',
    options: [
      { id: 'a', text: 'Ngày sinh (Birthdate)', correct: true },
      { id: 'b', text: 'Địa chỉ nhà (Home address)', correct: true },
      { id: 'c', text: 'Tuổi (Age)', correct: true }
    ],
    explanation:
      'Họ tên đầy đủ, ngày sinh, tuổi, số điện thoại và địa chỉ nhà là thông tin riêng tư quan trọng. Không đăng lên mạng để giữ an toàn cho bản thân và gia đình khỏi người xấu!',
    tip: 'Hãy đặt mật khẩu mạnh, bật cài đặt quyền riêng tư và luôn cảnh giác với tin nhắn lạ!'
  },
  {
    id: 'p1-27',
    part: 1,
    topicNum: 27,
    category: 'office',
    type: 'yesno',
    illustrationId: 'close-app-x',
    question: 'Cách nào sau đây dùng để thoát khỏi một ứng dụng đang mở trên máy tính để bàn?',
    statements: [
      { id: 's1', text: 'Nhấp vào nút có dấu "X" ở góc phải trên cùng của cửa sổ', answer: true },
      { id: 's2', text: 'Rút phích cắm điện của màn hình', answer: false },
      { id: 's3', text: 'Nhấp chuột phải vào biểu tượng chương trình trên thanh Taskbar và chọn Close / Exit', answer: true }
    ],
    explanation:
      'Để đóng ứng dụng đúng cách, bé nhấn dấu "X" đỏ ở góc trên bên phải cửa sổ hoặc chuột phải ở thanh Taskbar chọn Close. Tuyệt đối không rút phích cắm điện đột ngột vì dễ làm hỏng máy!',
    tip: 'Phím tắt siêu nhanh để thoát ứng dụng trên Windows là nhấn tổ hợp phím Alt + F4.'
  },
  {
    id: 'p1-28',
    part: 1,
    topicNum: 28,
    category: 'devices',
    type: 'single',
    illustrationId: 'safe-charging',
    question: 'Cách nào sau đây là AN TOÀN NHẤT để sạc thiết bị di động?',
    options: [
      { id: 'a', text: 'Đặt thiết bị ngoài trời và sạc dưới ánh nắng trực tiếp', correct: false },
      { id: 'b', text: 'Đặt thiết bị trên sàn nhà và cắm dây sạc của một thiết bị khác', correct: false },
      { id: 'c', text: 'Đặt ở nơi an toàn gần ổ cắm và cắm cáp sạc đi kèm với thiết bị', correct: true }
    ],
    explanation:
      'Bé cần sạc máy ở nơi thoáng mát, khô ráo, trên bề mặt cứng phẳng và dùng bộ sạc chính hãng đi kèm máy. Sạc dưới nắng nóng dễ làm pin quá nhiệt và hư hỏng!',
    tip: 'Luôn kiểm tra dây sạc xem có bị hở, đứt trước khi cắm và không để máy quá nóng!'
  },
  {
    id: 'p1-29',
    part: 1,
    topicNum: 29,
    category: 'safety',
    type: 'single',
    illustrationId: 'safe-online-friend',
    question: 'Ai sau đây là người AN TOÀN NHẤT để kết bạn và chơi cùng trực tuyến?',
    options: [
      { id: 'a', text: 'Một người lạ nhắn tin trực tiếp hỏi xin số điện thoại của bạn', correct: false },
      { id: 'b', text: 'Người gửi email báo bạn trúng thưởng và đòi bạn gửi thông tin cá nhân', correct: false },
      { id: 'c', text: 'Một người bạn học cùng trường với bạn và cùng chơi trò chơi trực tuyến vào cuối tuần', correct: true }
    ],
    explanation:
      'Bé chỉ nên kết bạn và trò chuyện trực tuyến với những người mà bé đã quen biết và gặp mặt trực tiếp ngoài đời (như bạn cùng lớp, người thân). Luôn hỏi người lớn nếu thấy người lạ nhắn tin nhé!',
    tip: 'Kiểm tra kỹ thông tin người muốn kết bạn và không chia sẻ dữ liệu cá nhân với người lạ.'
  },
  {
    id: 'p1-30',
    part: 1,
    topicNum: 30,
    category: 'safety',
    type: 'single',
    illustrationId: 'online-forever',
    question: 'Bạn gửi ảnh gia đình cho một bạn cùng lớp, rồi bạn đó đăng lên mạng xã hội. Bạn có thể làm gì để xóa ảnh đó VĨNH VIỄN khỏi Internet?',
    options: [
      { id: 'a', text: 'Lén truy cập trái phép vào máy tính của bạn cùng lớp để xóa ảnh', correct: false },
      { id: 'b', text: 'Gửi yêu cầu hỗ trợ đến ứng dụng mạng xã hội (nhưng vẫn có thể đã bị lưu lại)', correct: false },
      { id: 'c', text: 'Bạn không thể xóa hoàn toàn khỏi Internet, vì Internet là mạng công cộng và trực tuyến là mãi mãi', correct: true },
      { id: 'd', text: 'Đe dọa nghỉ chơi với bạn nếu không gỡ ảnh xuống', correct: false }
    ],
    explanation:
      'Một khi ảnh hoặc thông tin đã đưa lên mạng, người khác có thể tải về hoặc chụp màn hình lại nên rất khó xóa vĩnh viễn! Vì vậy bé cần suy nghĩ thật kỹ trước khi gửi ảnh cho người khác nhé.',
    tip: 'Không nên đăng hình ảnh hay thông tin của người khác lên mạng khi chưa hỏi ý kiến của họ!'
  },

  // ==================== PHẦN 2 (17 CHỦ ĐỀ) ====================
  {
    id: 'p2-01',
    part: 2,
    topicNum: 1,
    category: 'office',
    type: 'matching',
    illustrationId: 'app-types',
    question: 'Ghép mỗi loại ứng dụng bên trái với mô tả đúng bên phải nhé!',
    pairs: [
      {
        id: 'application',
        left: 'Ứng dụng (Application)',
        right: 'Được thiết kế để thực hiện nhiều chức năng khác nhau'
      },
      {
        id: 'desktop-app',
        left: 'Ứng dụng máy tính để bàn (Desktop Application)',
        right: 'Phải được cài đặt trên máy tính trước khi nó có thể chạy'
      },
      {
        id: 'app',
        left: 'Ứng dụng nhẹ (App)',
        right: 'Thiết kế cho một mục đích duy nhất, phiên bản nhẹ thường chạy trên điện thoại và máy tính bảng'
      }
    ],
    explanation:
      'Phần mềm có nhiều loại: Desktop Application cần cài vào máy tính để chạy (như Word, PowerPoint); còn App là phiên bản gọn nhẹ trên điện thoại/tablet thực hiện một chức năng chính.',
    tip: 'Zalo hay Facebook có thể vừa là App trên điện thoại, vừa có bản cài đặt cho máy tính để bàn!'
  },
  {
    id: 'p2-02',
    part: 2,
    topicNum: 2,
    category: 'devices',
    type: 'yesno',
    illustrationId: 'peripherals-check',
    question: 'Những thiết bị nào sau đây là THIẾT BỊ NGOẠI VI (Peripherals) gắn thêm vào máy tính?',
    statements: [
      { id: 's1', text: 'Chuột (Mouse)', answer: true },
      { id: 's2', text: 'Bàn phím (Keyboard)', answer: true },
      { id: 's3', text: 'Máy ảnh (Camera)', answer: true },
      { id: 's4', text: 'Máy in (Printer)', answer: true },
      { id: 's5', text: 'Màn hình cảm ứng (Touchscreen)', answer: false },
      { id: 's6', text: 'Máy tính bảng (Tablet)', answer: false },
      { id: 's7', text: 'Điện thoại thông minh (Smartphone)', answer: false }
    ],
    explanation:
      'Thiết bị ngoại vi là các thiết bị kết nối thêm vào máy tính để nhập dữ liệu (chuột, bàn phím, camera, micro) hoặc xuất dữ liệu (máy in, loa, màn hình). Còn Tablet và Smartphone là một máy tính hoàn chỉnh, không phải thiết bị ngoại vi!',
    tip: 'Thiết bị ngoại vi giúp bé tương tác với máy tính dễ dàng hơn.'
  },
  {
    id: 'p2-03',
    part: 2,
    topicNum: 3,
    category: 'office',
    type: 'yesno',
    illustrationId: 'launch-app',
    question: 'Phương pháp nào sau đây dùng để khởi động (mở) một ứng dụng đã cài đặt trên máy tính để bàn?',
    statements: [
      { id: 's1', text: 'Nhấp chuột phải vào biểu tượng chương trình trên thanh Taskbar và chọn Open', answer: true },
      { id: 's2', text: 'Nhấp đúp chuột vào biểu tượng lối tắt (Shortcut) trên màn hình nền Desktop', answer: true },
      { id: 's3', text: 'Chọn tất cả biểu tượng trên màn hình rồi nhấn phím Enter', answer: false }
    ],
    explanation:
      'Bé có thể nhấp đúp (bấm 2 lần liên tiếp) chuột trái vào biểu tượng trên Desktop hoặc nhấp chuột phải ở thanh Taskbar rồi chọn Open! Đừng chọn tất cả rồi bấm Enter kẻo máy mở hàng chục app cùng lúc bị đơ đấy nhé!',
    tip: 'Một số ứng dụng có thể tự động khởi động khi bé vừa mở máy tính.'
  },
  {
    id: 'p2-04',
    part: 2,
    topicNum: 4,
    category: 'devices',
    type: 'yesno',
    illustrationId: 'charging-spots',
    question: 'Chọn Yes vào nơi TỐT NHẤT để sạc pin điện thoại thông minh, và No nếu không an toàn:',
    statements: [
      { id: 's1', text: 'Trên bề mặt phẳng, nơi không có thức ăn, chất lỏng hoặc nhiệt độ quá cao', answer: true },
      { id: 's2', text: 'Dưới chăn ấm trên một chiếc giường', answer: false },
      { id: 's3', text: 'Trên sàn nhà bằng cách sử dụng bộ sạc của người lạ', answer: false }
    ],
    explanation:
      'Tuyệt đối không sạc điện thoại dưới chăn gối vì máy không thoát được nhiệt, rất dễ nóng và gây cháy nổ! Hãy đặt máy ở bàn phẳng, khô ráo và thoáng mát.',
    tip: 'Không che phủ thiết bị khi đang sạc và tránh ánh nắng trực tiếp!'
  },
  {
    id: 'p2-05',
    part: 2,
    topicNum: 5,
    category: 'internet',
    type: 'multi',
    illustrationId: 'tablet-internet',
    question: 'Những cách nào có thể dùng trực tiếp để kết nối máy tính bảng (Tablet) với Internet? (Chọn tất cả đáp án đúng)',
    options: [
      { id: 'a', text: 'Sử dụng gói dữ liệu từ nhà cung cấp dịch vụ di động (SIM 4G/5G)', correct: true },
      { id: 'b', text: 'Cắm trực tiếp cáp Ethernet vào thiết bị và tường', correct: false },
      { id: 'c', text: 'Sử dụng kết nối Wi-Fi', correct: true }
    ],
    explanation:
      'Máy tính bảng kết nối Internet bằng Wi-Fi hoặc SIM dữ liệu di động (nếu có khe SIM). Máy tính bảng mỏng nhẹ nên không có cổng cắm cáp mạng Ethernet trực tiếp (muốn dùng phải có đầu chuyển đổi USB sang Ethernet).',
    tip: 'Để dùng cáp mạng trên Tablet cần cáp chuyển đổi USB sang Ethernet.'
  },
  {
    id: 'p2-06',
    part: 2,
    topicNum: 6,
    category: 'safety',
    type: 'matching',
    illustrationId: 'community-privacy-troll',
    question: 'Ghép mỗi thuật ngữ bên trái với định nghĩa đúng bên phải nhé!',
    pairs: [
      {
        id: 'community',
        left: 'Cộng đồng kỹ thuật số (Digital Community)',
        right: 'Một nhóm người giao tiếp bằng cách sử dụng Internet, thường là với mục đích hoặc sở thích chung'
      },
      {
        id: 'privacy',
        left: 'Quyền riêng tư (Privacy)',
        right: 'Mức độ bảo vệ mà người dùng có được khi sử dụng Internet, đặc biệt là về dữ liệu riêng tư hoặc nhạy cảm'
      },
      {
        id: 'trolling',
        left: 'Trò đùa ác ý (Trolling)',
        right: 'Cố ý quấy rối người khác bằng cách đăng trực tuyến bình luận xúc phạm, không liên quan hoặc có hại'
      }
    ],
    explanation:
      'Trong cộng đồng mạng, chúng ta cần tôn trọng Quyền riêng tư của nhau và nói không với hành vi Trolling (cố ý chọc tức, xúc phạm người khác).',
    tip: 'Khi gặp người cố tình "troll" (quấy rối), bé hãy phớt lờ, chặn hoặc báo với người lớn!'
  },
  {
    id: 'p2-07',
    part: 2,
    topicNum: 7,
    category: 'safety',
    type: 'single',
    illustrationId: 'negative-citizen',
    question: 'Một công dân kỹ thuật số TIÊU CỰC (negative digital citizen) thường làm gì?',
    options: [
      { id: 'a', text: 'Báo với người lớn về việc bị bắt nạt trên mạng', correct: false },
      { id: 'b', text: 'Bảo vệ thông tin nhạy cảm hoặc thông tin cá nhân khi dùng Internet', correct: false },
      { id: 'c', text: 'Viết bình luận gây tổn thương về ai đó trực tuyến', correct: true }
    ],
    explanation:
      'Công dân kỹ thuật số tiêu cực là người dùng công nghệ một cách thiếu trách nhiệm, thiếu tôn trọng, viết lời nói xấu làm tổn thương người khác trên mạng.',
    tip: 'Bé hãy luôn làm công dân số TÍCH CỰC nhé!'
  },
  {
    id: 'p2-08',
    part: 2,
    topicNum: 8,
    category: 'safety',
    type: 'single',
    illustrationId: 'phishing-email',
    question: 'Bạn nhận được email từ người lạ nói rằng bạn vừa trúng giải thưởng lớn và yêu cầu trả lời kèm tên, địa chỉ, số điện thoại. Điều AN TOÀN NHẤT cần làm là gì?',
    options: [
      { id: 'a', text: 'Trả lời người gửi với đầy đủ thông tin được yêu cầu', correct: false },
      { id: 'b', text: 'Nói với một người lớn (bố mẹ, thầy cô) rằng bạn vừa nhận được email giống như trò lừa đảo', correct: true },
      { id: 'c', text: 'Trả lời lại người gửi để hỏi thêm chi tiết giải thưởng', correct: false }
    ],
    explanation:
      'Đây chính là chiêu trò lừa đảo (Phishing) để đánh cắp thông tin cá nhân! Bé không bao giờ trả lời email trúng thưởng từ người lạ mà hãy báo ngay cho bố mẹ nhé.',
    tip: 'Luôn cảnh giác với email và đường link lạ gửi tới bất ngờ!'
  },
  {
    id: 'p2-09',
    part: 2,
    topicNum: 9,
    category: 'safety',
    type: 'yesno',
    illustrationId: 'internet-truths',
    question: 'Phát biểu nào sau đây là ĐÚNG? (Chọn Yes nếu đúng, No nếu sai)',
    statements: [
      { id: 's1', text: 'Thông tin đăng trực tuyến có thể tồn tại mãi mãi', answer: true },
      { id: 's2', text: 'Bạn có thể dễ dàng xóa vĩnh viễn mọi tin nhắn độc hại hay bài đăng khỏi toàn bộ Internet', answer: false },
      { id: 's3', text: 'Thông tin cá nhân như địa chỉ nhà và số điện thoại không nên đăng trực tuyến', answer: true },
      { id: 's4', text: 'Bạn nên nhắn tin riêng mật khẩu của mình cho bạn cùng lớp phòng khi bạn quên', answer: false }
    ],
    explanation:
      'Nhớ 2 quy tắc vàng: (1) Mọi thứ trên mạng có thể lưu lại mãi mãi không xóa hết được, và (2) Tuyệt đối giữ bí mật mật khẩu, địa chỉ nhà, số điện thoại!',
    tip: 'Hạn chế cung cấp thông tin cá nhân cho các trang web lạ không đáng tin cậy.'
  },
  {
    id: 'p2-10',
    part: 2,
    topicNum: 10,
    category: 'internet',
    type: 'matching',
    illustrationId: 'research-search-page',
    question: 'Ghép mỗi thuật ngữ tìm kiếm với định nghĩa đúng nhé!',
    pairs: [
      {
        id: 'search-engine',
        left: 'Công cụ tìm kiếm (Search Engine)',
        right: 'Một chương trình hoặc phần mềm dùng để tìm kiếm thông tin trên World Wide Web'
      },
      {
        id: 'web-page',
        left: 'Trang Web (Web Page)',
        right: 'Tài liệu siêu văn bản có thể được hiển thị bằng trình duyệt web'
      },
      {
        id: 'research',
        left: 'Nghiên cứu (Research)',
        right: 'Thu thập và tìm hiểu thông tin về một chủ đề'
      }
    ],
    explanation:
      'Khi bé muốn tìm hiểu (Nghiên cứu) về khủng long, bé mở trình duyệt, dùng Công cụ tìm kiếm (Google) để mở ra các Trang Web chứa thông tin!',
    tip: 'Một trang mạng (Website) có thể gồm một hoặc rất nhiều trang web (Web Page).'
  },
  {
    id: 'p2-11',
    part: 2,
    topicNum: 11,
    category: 'internet',
    type: 'single',
    illustrationId: 'address-bar-copy',
    question: 'Bạn có thể tìm thấy URL (địa chỉ) của một trang web ở đâu để sao chép và dán?',
    options: [
      { id: 'a', text: 'Trong một thẻ (tab) mới trống', correct: false },
      { id: 'b', text: 'Trong thanh địa chỉ (Address Bar) của trình duyệt', correct: true },
      { id: 'c', text: 'Trong một cửa sổ mới', correct: false }
    ],
    explanation:
      'Thanh địa chỉ (Address Bar) nằm ở phía trên cùng của trình duyệt web luôn hiển thị URL của trang web bé đang xem. Bé chỉ cần nhấp vào đó để sao chép!',
    tip: 'Thanh địa chỉ giúp người dùng truy cập nhanh vào trang web mong muốn.'
  },
  {
    id: 'p2-12',
    part: 2,
    topicNum: 12,
    category: 'internet',
    type: 'multi',
    illustrationId: 'website-credibility',
    question: 'Bạn có thể kiểm tra thông tin nào để biết một trang web có ĐÁNG TIN CẬY hay không? (Chọn tất cả đáp án đúng)',
    options: [
      { id: 'a', text: 'Tiêu đề (Title)', correct: true },
      { id: 'b', text: 'Cách trình bày màu mè (Layout)', correct: false },
      { id: 'c', text: 'Ngày đăng / Ngày xuất bản (Date)', correct: true },
      { id: 'd', text: 'Tác giả (Author)', correct: true }
    ],
    explanation:
      'Để biết thông tin trên mạng có đáng tin không, bé cần kiểm tra: Tiêu đề có rõ ràng không, Tác giả là ai (chuyên gia hay không rõ tên), và Ngày xuất bản xem tin có còn mới không! Giao diện đẹp chưa chắc đã là tin thật đâu nhé.',
    tip: 'Nếu gặp trang web lừa đảo, hãy thoát ngay lập tức và báo cho người lớn!'
  },
  {
    id: 'p2-13',
    part: 2,
    topicNum: 13,
    category: 'internet',
    type: 'single',
    illustrationId: 'bookmarks-favorites',
    question: 'Mục đích của việc sử dụng dấu trang / mục yêu thích (Bookmarks / Favorites) là gì?',
    options: [
      { id: 'a', text: 'Đây là cách nhanh chóng để lưu URL và quay lại trang web sau này', correct: true },
      { id: 'b', text: 'Đây là cách tốt nhất để gửi URL cho bạn cùng lớp hoặc giáo viên', correct: false },
      { id: 'c', text: 'Nó giúp việc in địa chỉ trang web ra giấy dễ dàng hơn', correct: false }
    ],
    explanation:
      'Bookmarks (hay Favorites) giúp bé đánh dấu lại những trang web học tập hay dùng để lần sau bấm vào mở ngay lập tức mà không tốn công tìm lại!',
    tip: 'Đánh dấu trang giúp tiết kiệm rất nhiều thời gian khi học tập trên máy tính.'
  },
  {
    id: 'p2-14',
    part: 2,
    topicNum: 14,
    category: 'internet',
    type: 'single',
    illustrationId: 'web-application',
    question: 'Tùy chọn nào sau đây là ví dụ về một Ứng dụng Web (Web Application)?',
    options: [
      { id: 'a', text: 'Một chương trình email chạy trên trình duyệt như Gmail, Yahoo, Hotmail', correct: true },
      { id: 'b', text: 'Một trò chơi được tải xuống và cài đặt trên máy tính để bàn', correct: false },
      { id: 'c', text: 'Trang web giới thiệu thông tin của một trường học', correct: false }
    ],
    explanation:
      'Ứng dụng web (Web App) chạy ngay bên trong trình duyệt web và cho phép bé tương tác, gửi nhận dữ liệu trực tiếp (như Gmail, Google Docs) mà không cần tải về cài đặt!',
    tip: 'Nên dùng các ứng dụng web phổ biến, uy tín để đảm bảo an toàn bảo mật.'
  },
  {
    id: 'p2-15',
    part: 2,
    topicNum: 15,
    category: 'office',
    type: 'matching',
    illustrationId: 'document-formatting',
    question: 'Ghép mỗi thuật ngữ soạn thảo & trình chiếu bên trái với định nghĩa đúng bên phải nhé!',
    pairs: [
      {
        id: 'doc',
        left: 'Tài liệu (Document)',
        right: 'Loại tập tin văn bản được tạo và chỉnh sửa bởi chương trình soạn thảo'
      },
      {
        id: 'format',
        left: 'Định dạng (Formatting)',
        right: 'Cách thông tin sẽ được trình bày trông như thế nào trên bản in hoặc màn hình'
      },
      {
        id: 'font',
        left: 'Phông chữ (Font)',
        right: 'Tập hợp các ký tự kiểu chữ xác định hình dạng, kích thước của chữ cái, số và ký tự đặc biệt'
      },
      {
        id: 'image',
        left: 'Hình ảnh (Image)',
        right: 'Một hình ảnh hoặc đồ họa được lưu trữ dưới dạng điện tử'
      },
      {
        id: 'pres',
        left: 'Trình chiếu (Presentation)',
        right: 'Tập tin/phần mềm được sử dụng để hiển thị thông tin theo từng trang chiếu'
      }
    ],
    explanation:
      'Khi làm bài trên máy tính, bé dùng Tài liệu để viết chữ, chọn Phông chữ đẹp, Định dạng màu sắc và chèn thêm Hình ảnh để bài viết hay bài Trình chiếu trông thật sinh động!',
    tip: 'Sử dụng định dạng, phông chữ và hình ảnh hợp lý sẽ thu hút người đọc hơn!'
  },
  {
    id: 'p2-16',
    part: 2,
    topicNum: 16,
    category: 'office',
    type: 'single',
    illustrationId: 'doc-vs-slides',
    question: 'Trong tình huống nào thì một Tài liệu (Document) sẽ hữu ích hơn một Bản trình chiếu (Presentation)?',
    options: [
      { id: 'a', text: 'Phát biểu trước khán giả', correct: false },
      { id: 'b', text: 'Viết một bài luận hoặc báo cáo cho trường học', correct: true },
      { id: 'c', text: 'Gửi tin nhắn văn bản nhanh cho một nhóm người', correct: false }
    ],
    explanation:
      'Tài liệu (Document) chuyên dùng để viết nhiều chữ như bài luận, báo cáo, hướng dẫn sử dụng. Còn Bản trình chiếu (Presentation) dùng để chiếu lên màn hình lớn khi thuyết trình trước đám đông!',
    tip: 'Tài liệu: bài luận, báo cáo, hợp đồng. Trình chiếu: thuyết trình, hội thảo, bài giảng.'
  },
  {
    id: 'p2-17',
    part: 2,
    topicNum: 17,
    category: 'office',
    type: 'matching',
    illustrationId: 'keyboard-keys-5',
    question: 'Ghép mỗi phím đặc biệt trên bàn phím với công dụng thích hợp nhé!',
    pairs: [
      {
        id: 'capslock',
        left: 'Caps Lock',
        right: 'Phím dùng để máy tính nhập các chữ cái viết HOA liên tục'
      },
      {
        id: 'backspace',
        left: 'Backspace / Delete',
        right: 'Phím dùng để xóa bất kỳ ký tự nào trước / sau vị trí con trỏ'
      },
      {
        id: 'enter',
        left: 'Enter / Return',
        right: 'Phím dùng để đưa con trỏ xuống đầu dòng tiếp theo hoặc thực hiện lệnh'
      },
      {
        id: 'esc',
        left: 'Esc',
        right: 'Phím ở góc trên cùng bên trái dùng để hủy bỏ hoặc đóng một hoạt động'
      },
      {
        id: 'tab',
        left: 'Tab',
        right: 'Phím dùng để di chuyển giữa các mục hoặc thụt đầu dòng về phía trước'
      }
    ],
    explanation:
      '5 phím siêu quyền năng trên bàn phím: Caps Lock (VIẾT HOA), Backspace/Delete (Xóa chữ), Enter (Xuống dòng/Đồng ý), Esc (Thoát/Hủy) và Tab (Thụt lề/Nhảy ô)!',
    tip: 'Bé hãy nhìn lên bàn phím thật để tìm vị trí của cả 5 phím này nhé!'
  }
];
