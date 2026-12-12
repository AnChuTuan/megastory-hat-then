/**
 * CẤU HÌNH CHUNG CHO MEGA STORY & TRANG QUẢN TRỊ (ADMIN CMS) — V4
 * ===============================================================
 * Tích hợp đầy đủ bộ Asset thiết kế (Tít phụ đàn tính, Ngôi sao ngăn cách,
 * Đàn tính 5 điểm chạm, Collage nghi lễ, Concert Hoàng Dũng, Toggle Lướt qua/Hiểu sâu).
 */

window.APP_CONFIG = {
  SUPABASE_URL: "https://vxiwdlxxfhqiqrhmpcnr.supabase.co",       // Điền Project URL từ Supabase (Region: Singapore)
  SUPABASE_ANON_KEY: "sb_publishable_-WZFLm0CbKZhx--p41ysJQ_srE8MeGI",  // Điền anon/public key từ Supabase
  SITE_SLUG: "hat-then-mega-story",
  STORAGE_BUCKET: "media",
  DEFAULT_ADMIN_PASS: "chutuanan"
};

window.DEFAULT_DATA = {
  meta: {
    status: "published", // 'published' | 'draft'
    brand: "Mega Story",
    category: "Văn hóa & Di sản",
    title: "Từ bản làng đến nhịp sống trẻ: khi thanh âm hát then tiếp tục ngân vang",
    shortTitle: "Từ bản làng đến nhịp sống trẻ: Khi thanh âm hát Then tiếp tục ngân vang",
    seoDescription: "Hành trình của di sản Thực hành Then và tiếng đàn tính từ không gian thiêng bản làng đến những điểm chạm mới mẻ cùng thế hệ trẻ hôm nay.",
    ogImage: "./assets/hero-pc.webp",
    adminPassword: "chutuanan",
    publishDate: "Tháng 12, 2026"
  },
  theme: {
    bgStyle: "indigo-starry", // 'indigo-starry' (Chàm lam đêm sao hòa quyện) | 'white-indigo' (Trắng đan xanh bản cũ)
    bg: "#F6F8FD",            // Màu nền sáng (dùng khi chọn chế độ Trắng đan xanh)
    primary: "#0F218D",       // Chàm lam đậm
    secondary: "#2337A8",     // Lam cobalt
    lightBlue: "#4155CE",     // Lam sáng
    accent: "#F8DEB5",        // Vàng kem ánh đàn tính
    link: "#7DD3FC"           // Xanh sáng cho Hyperlink (tự chuyển #0066CC ở chế độ nền trắng)
  },
  hero: {
    pcBanner: "./assets/hero-pc.webp",
    mobileBanner: "./assets/hero-pc.webp",
    useImageBannerOnly: true,
    videoUrl: "",
    videoPoster: "./assets/hero-pc.webp",
    videoCaption: "Video: Thanh âm đàn tính và làn điệu hát Then ngân vang giữa không gian sinh hoạt văn hóa cộng đồng."
  },
  designAssets: {
    dividerStar: "./assets/divider-star.webp",
    sub1Img: "./assets/title-part1.webp",
    sub2Img: "./assets/title-part2.webp",
    sub3Img: "./assets/title-part3.webp"
  },
  paragraphs: {
    p1: "Đi qua chiều sâu thiêng liêng của <a class=\"journal-link\" href=\"https://vi.wikipedia.org/wiki/H%C3%A1t_then\" target=\"_blank\" rel=\"noopener\">Thực hành Then</a> và tiếng <a class=\"journal-link\" href=\"https://vi.wikipedia.org/wiki/%C4%90%C3%A0n_t%C3%ADnh\" target=\"_blank\" rel=\"noopener\">đàn tính</a>, bài viết nhìn vào cách dòng chảy di sản ấy đang chuyển động hôm nay — từ những nếp nhà sàn bản làng đến những không gian trải nghiệm đang nỗ lực đưa di sản đến gần hơn với công chúng trẻ.",
    p2: "Giữa nhịp sống đô thị hối hả đầy ắp những thanh âm điện tử mới mẻ, một câu hỏi tự nhiên được đặt ra: điều gì khiến những giai điệu cổ truyền đã đi qua hàng trăm năm lịch sử vẫn đủ sức ngân rung, chạm vào cảm xúc và tìm được con đường riêng để đến với người trẻ?",
    sub1: "Khi tiếng đàn tính kể chuyện cội nguồn",
    p4: "Trong tiếng của đồng bào <a class=\"journal-link\" href=\"https://vi.wikipedia.org/wiki/Ng%C6%B0%E1%BB%9Di_T%C3%A0y\" target=\"_blank\" rel=\"noopener\">Tày</a>, Nùng, Thái, chữ <strong>“Then”</strong> bắt nguồn từ chữ <strong>“Thiên”</strong> — nghĩa là Trời. Không chỉ đơn thuần là một thể loại ca hát dân gian, Then là một hình thức sinh hoạt văn hóa – tâm linh tổng hợp gắn bó trọn vẹn với vòng đời con người: từ lễ cầu an, cấp sắc, mừng nhà mới cho đến ước vọng mưa thuận gió hòa. Năm 2019, Thực hành Then của người Tày, Nùng, Thái ở Việt Nam đã được <a class=\"journal-link\" href=\"https://ich.unesco.org/\" target=\"_blank\" rel=\"noopener\">UNESCO</a> ghi danh là Di sản văn hóa phi vật thể đại diện của nhân loại.",
    p5: "Trong đời sống truyền thống xưa, hát Then giữ vị trí trung tâm trong các nghi lễ quan trọng và lễ hội bản làng. Tiếng chùm xóc nhạc rộn ràng hòa cùng tiếng đàn tính trầm ấm không chỉ là lời khấn nguyện gửi lên đấng siêu nhiên, mà còn chứa đựng những lời răn dạy về đạo lý làm người, tình yêu quê hương và sợi dây gắn kết bền chặt giữa xóm giềng qua bao thế hệ.",
    p6: "Bước sang nhịp sống hôm nay, trong chính cộng đồng gốc của đồng bào Tày, Nùng, Thái, hát Then vẫn bền bỉ hiện diện theo một cách gần gũi hơn. Từ những buổi sinh hoạt câu lạc bộ đàn tính hát Then cuối tuần tại nhà văn hóa thôn, các liên hoan nghệ thuật quần chúng cho tới hình ảnh các nghệ nhân lớn tuổi miệt mài truyền dạy từng nhịp phách cho con cháu, di sản ấy vẫn giữ nguyên hơi thở ấm áp của nếp nhà, nếp bản.",
    p7: "Với những người nghệ nhân đã dành cả đời gắn bó với cây đàn tính, nỗi trăn trở lớn nhất không phải là sự đổi thay của thời cuộc, mà là làm sao để thanh âm cội nguồn không bị đứt quãng khi thế hệ trẻ ngày càng rời bản đi học tập và lập nghiệp nơi phố thị.",
    p8: "Dù thời gian có phủ lớp bụi lên nhiều nếp sinh hoạt cũ, sức bền của Then vẫn được nuôi dưỡng bởi những con người gắn bó máu thịt với nó. Và chính từ nền tảng vững chãi ấy, một hành trình mới bắt đầu mở ra: khi di sản bước ra khỏi không gian bản làng quen thuộc để đối thoại trực tiếp với thế hệ trẻ giữa nhịp sống hiện đại.",
    sub2: "Dòng chảy mới giữa nhịp sống trẻ",
    p9: "Rời khỏi không gian nghi lễ trang nghiêm nơi miền sơn cước, hát Then và đàn tính hôm nay không còn nằm yên trong ký ức hay những trang tư liệu bảo tàng. Âm sắc mộc mạc của cây đàn bầu khô đang dần xuất hiện tự nhiên hơn trong tầm nhìn và thói quen thưởng thức của giới trẻ đô thị.",
    p10: "Trên các nền tảng mạng xã hội như TikTok, YouTube hay các sân khấu âm nhạc đương đại, không khó để bắt gặp những tín hiệu đáng mừng: người trẻ nghe và chia sẻ các đoạn trích hát Then, thử nghiệm phối khí đàn tính cùng âm nhạc hiện đại, sáng tạo nội dung kể chuyện văn hóa bản địa hay hào hứng check-in tại các không gian trải nghiệm di sản.",
    p11: "Lý giải cho sức hút bất ngờ này, nhiều bạn trẻ thừa nhận rằng giữa một “thế giới phẳng” nơi mọi xu hướng giải trí đều trôi qua chóng vánh, chất mộc mạc, lạ tai và chiều sâu văn hóa của hát Then lại mang đến cảm giác neo đậu bản sắc rất riêng.",
    p12: "<strong>Song</strong>, nhìn một cách tỉnh táo, phía sau sự hào hứng bước đầu ấy vẫn tồn tại không ít khoảng cách. Rào cản về ngôn ngữ dân tộc, sự thiếu hụt ngữ cảnh văn hóa cùng thói quen tiêu thụ nội dung nhanh trong 15–30 giây trên mạng xã hội khiến nhiều người trẻ dễ rơi vào trạng thái “nghe cho lạ tai” mà chưa thực sự hiểu sâu chiều sâu của lời ca, tiếng đàn.",
    p13: "Để sự tò mò ban đầu không dừng lại ở một cú “lướt qua cho biết”, di sản cần những cây cầu nối đủ gần gũi, chân thực và sống động — nơi người trẻ không chỉ đứng ngoài quan sát qua màn hình điện thoại, mà có thể tự tay chạm vào thanh âm của truyền thống.",
    sub3: "Chạm vào di sản cùng Then Mạch Lưu Thanh",
    p14: "Ra đời từ chính trăn trở muốn thu hẹp khoảng cách giữa di sản và thế hệ Gen Z, dự án <strong>Then Mạch Lưu Thanh</strong> mang tinh thần nối dài dòng chảy âm thanh của người Tày, Nùng, Thái bằng ngôn ngữ truyền thông trẻ trung nhưng vẫn tôn trọng tuyệt đối giá trị nguyên bản.",
    p15: "Thay vì chỉ kể chuyện qua những bài đăng trực tuyến, dự án đưa người tham gia bước vào một hành trình “nhìn tận mắt, nghe tận tai”. Tại đây, công chúng trẻ được trực tiếp lắng nghe nghệ nhân trình diễn, quan sát cấu tạo cây đàn tính ở cự ly gần, đặt câu hỏi giao lưu và cảm nhận trọn vẹn bầu không khí văn hóa thực tế.",
    p16: "Khoảnh khắc đáng nhớ nhất tại sự kiện không chỉ nằm ở những tràng pháo tay vang dội, mà ở ánh mắt chăm chú khi một bạn sinh viên lần đầu tự tay gảy lên nốt nhạc đầu tiên trên dây tơ đàn tính, hay sự vỡ òa khi hiểu ra ý nghĩa nhân văn đằng sau một làn điệu Then cổ.",
    p17: "Giá trị lớn nhất mà Then Mạch Lưu Thanh hướng tới sau mỗi điểm dừng chân không phải là những con số lượt xem nhất thời, mà là một “điểm chạm” văn hóa đủ sâu — giúp mỗi người tham gia hiểu đúng hơn, yêu hơn và đủ tự tin để trở thành người tiếp theo kể lại câu chuyện di sản.",
    p18: "Khi buổi giao lưu khép lại, tiếng đàn tính vẫn còn ngân rung trong tâm trí những người ở lại. Đúng như hai chữ “Lưu Thanh” — thanh âm của bản làng chưa bao giờ mất đi, mà đang tiếp tục vang vọng, chuyển mình và lan tỏa trong nhịp đập của một thế hệ mới.",
    p19: "Hành trình đưa hát Then từ bản làng đến nhịp sống trẻ vẫn còn dài phía trước, đòi hỏi sự bền bỉ của cả những người giữ lửa đi trước lẫn sự sáng tạo có trách nhiệm của người trẻ hôm nay. Chỉ cần vẫn còn những đôi tai biết lắng nghe và những trái tim biết rung động, mạch nguồn di sản ấy sẽ còn chảy mãi."
  },
  modules: {
    hotspot: {
      title: "Hát Then — Đàn Tính: Âm vang cội nguồn",
      hint: "Chạm vào 5 điểm (+) trên cây đàn tính để khám phá cấu tạo",
      image: "./assets/dan-tinh-hotspot.webp",
      caption: "Ảnh: Cây đàn tính truyền thống — nhạc cụ linh hồn không thể thiếu trong Thực hành Then của người Tày, Nùng, Thái.",
      points: [
        {
          id: "dau-dan",
          x: 8.6,
          y: 22.8,
          title: "Đầu đàn & Trục lên dây",
          desc: "Chạm khắc tinh tế ở đầu cần, gắn 2 hoặc 3 trục gỗ (tính tẩu) để căng chỉnh cao độ của dây đàn sao cho hòa quyện với giọng hát Then.",
          audioUrl: ""
        },
        {
          id: "can-dan",
          x: 42.5,
          y: 42.6,
          title: "Cần đàn (Gỗ dâu / thừng mực)",
          desc: "Thon dài, nhẵn bóng và không chia phím cứng, giúp nghệ nhân tự do vuốt, nhấn và luyến láy mềm mại theo từng làn điệu cổ.",
          audioUrl: ""
        },
        {
          id: "mat-dan",
          x: 89.2,
          y: 54.0,
          title: "Mặt đàn (Gỗ vông)",
          desc: "Làm từ gỗ vông nhẹ bào mỏng, dán kín miệng bầu đàn, có độ đàn hồi âm học cao giúp khuếch đại tiếng dây tơ thanh thoát.",
          audioUrl: ""
        },
        {
          id: "chot-day",
          x: 94.8,
          y: 74.5,
          title: "Chốt giữ dây & Đuôi đàn",
          desc: "Điểm neo cố định các dây đàn chạy dọc từ đầu cần qua ngựa đàn, giữ độ căng ổn định trong suốt quá trình trình diễn.",
          audioUrl: ""
        },
        {
          id: "bau-dan",
          x: 78.7,
          y: 79.2,
          title: "Bầu đàn tính",
          desc: "Làm từ quả bầu khô tự nhiên được chọn kỹ, khoét rỗng và phơi khô tạo hộp cộng hưởng cho âm sắc trầm ấm, mộc mạc đặc trưng.",
          audioUrl: ""
        }
      ]
    },
    collage: {
      useDesignedImage: true,
      designedImage: "./assets/collage-nghi-le.webp",
      designedCaption: "Ảnh tư liệu: Hát Then trong các nghi lễ truyền thống của đồng bào Tày, Nùng, Thái.",
      title: "HÁT THEN TRONG CÁC NGHI LỄ",
      subtitle: "DI SẢN VĂN HÓA PHI VẬT THỂ ĐẠI DIỆN CỦA NHÂN LOẠI",
      leadNote: "Từ lễ cầu an, mừng nhà mới đến hội Lồng Tồng đầu xuân, tiếng đàn tính và câu hát Then luôn giữ vai trò kết nối cộng đồng.",
      images: [
        {
          url: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=900&q=80",
          caption: "Không gian lễ hội bản làng rộn ràng sắc áo chàm truyền thống."
        },
        {
          url: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=900&q=80",
          caption: "Các nghệ nhân thực hành nghi lễ hát Then với đàn tính."
        }
      ]
    },
    beforeAfter: {
      beforeImg: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
      beforeLabel: "Then trong nếp xưa",
      beforeCaption: "Hát Then gắn liền với không gian nghi lễ thiêng liêng và nếp nhà sàn truyền thống.",
      afterImg: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
      afterLabel: "Then trong đời sống hôm nay",
      afterCaption: "Câu lạc bộ hát Then – đàn tính sinh hoạt sôi nổi, cởi mở tại nhà văn hóa và sân khấu cộng đồng."
    },
    artisanQuote: {
      tag: "PHỎNG VẤN NGHỆ NHÂN",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
      imageCaption: "Nghệ nhân ưu tú bên cây đàn tính gắn bó hơn 40 năm giữ lửa di sản.",
      quote: "“Tiếng Then không nằm yên trong bảo tàng. Nó sống tiếp khi được người ta búng lên, cất lời và lắng nghe bằng cả tấm lòng.”",
      author: "Nghệ nhân Ưu tú Hoàng Đức",
      audioLabel: "NGHE ÂM THANH PHỎNG VẤN & THEN CỔ TRỰC TIẾP",
      audioUrl: "",
      audioDuration: "02:45",
      sourceNote: "Thu âm thực tế tại bản người Tày — Tư liệu nhóm tác giả thực hiện."
    },
    concertOverlay: {
      image: "./assets/concert-hoang-dung.webp",
      overlayImage: "./assets/concert-text-box.webp",
      useOverlayImage: true,
      text: "Hoàng Dũng cùng mẹ - nghệ nhân Hoàng Thị Chiên - và Tốp Then Suối Ngàn biểu diễn “Tích tịch tình tang” tại Anh trai vượt ngàn chông gai, đưa đàn tính và lời Then lên sân khấu giải trí đương đại.",
      caption: "Hoàng Dũng cùng mẹ — nghệ nhân Hoàng Thị Chiên — và Tốp Then Suối Ngàn trên sân khấu Anh trai vượt ngàn chông gai."
    },
    btcQuote: {
      tag: "GÓC NHÌN NGƯỜI TRẺ / PHỎNG VẤN BTC",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
      imageCaption: "Đại diện Ban Tổ chức chia sẻ về hành trình tìm kiếm điểm chạm giữa người trẻ và hát Then.",
      quote: "“Khi lần đầu nghe tiếng đàn tính mộc ngoài đời thật, mình bất ngờ vì nó rất gần, rất êm chứ không hề xa cách như những gì trước đây mình từng nghĩ về nghệ thuật cổ truyền.”",
      author: "Đại diện Ban Tổ chức dự án Then Mạch Lưu Thanh",
      audioLabel: "NGHE CHIA SẺ TRỰC TIẾP TỪ BAN TỔ CHỨC",
      audioUrl: "",
      audioDuration: "01:58",
      sourceNote: "Ghi âm phỏng vấn trực tiếp tại Hà Nội — Nhóm tác giả thực hiện."
    },
    toggleGap: {
      useDesignedCards: true,
      skimCardImg: "./assets/toggle-skim-card.webp",
      deepCardImg: "./assets/toggle-deep-card.webp",
      heading: "KHOẢNG CÁCH TIẾP CẬN",
      subheading: "Trải nghiệm nhanh trên mạng xã hội vs. Chiều sâu di sản",
      skimTabLabel: "Lướt qua",
      deepTabLabel: "Hiểu sâu",
      skim: {
        title: "Biết đến nhưng chưa thực sự thấu hiểu",
        image: "./assets/concert-hoang-dung.webp",
        p1: "Hát Then ngày nay có thể dễ dàng tiếp cận người trẻ thông qua những video ngắn, trích đoạn biểu diễn trên mạng xã hội.",
        p2: "Người xem có thể bị thu hút bởi tiếng đàn tính, giai điệu và trang phục truyền thống, nhưng những nội dung ngắn đôi khi chỉ mang đến cái nhìn bề nổi.",
        caption: "Tiếp cận nhanh qua mạng xã hội."
      },
      deep: {
        title: "Hiểu tới nơi",
        image: "./assets/toggle-deep-card.webp",
        caption: "Nghệ nhân gảy đàn tính trong không gian trải nghiệm Then truyền thống.",
        points: [
          {
            title: "Từ tiếp xúc đến thấu hiểu",
            desc: "Khi chủ động tìm hiểu sâu hơn về Hát Then, người xem có cơ hội khám phá nguồn gốc, quá trình hình thành và ý nghĩa lời ca."
          },
          {
            title: "Trải nghiệm trực tiếp",
            desc: "Trực tiếp lắng nghe nghệ nhân biểu diễn, quan sát và trải nghiệm di sản giúp cảm nhận rõ những giá trị văn hóa trọn vẹn."
          }
        ]
      }
    },
    projectZoom: {
      image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1400&q=80",
      caption: "Ảnh đại diện dự án Then Mạch Lưu Thanh — Chạm hoặc di chuột vào ảnh để phóng lớn không gian dự án."
    },
    timeline: [
      {
        step: "1",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1100&q=80",
        caption: "Không gian trưng bày tư liệu về nguồn gốc Thực hành Then và các hiện vật đàn tính truyền thống thu hút đông đảo sinh viên."
      },
      {
        step: "2",
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1100&q=80",
        caption: "Hoạt động lắng nghe trực tiếp nghệ nhân trình diễn và giải mã ý nghĩa từng làn điệu Then cổ."
      },
      {
        step: "3",
        image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=1100&q=80",
        caption: "Khu vực trải nghiệm thực tế: các bạn trẻ tự tay cầm đàn tính, học nhịp gảy cơ bản và giao lưu cùng nghệ nhân."
      }
    ],
    eventQuote: {
      tag: "CẢM XÚC TẠI SỰ KIỆN",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
      imageCaption: "Bạn trẻ tham gia sự kiện trải nghiệm cầm đàn tính lần đầu tiên.",
      quote: "“Lần đầu tiên mình được chạm tay vào bầu đàn khô và nghe tiếng dây rung ngay trước mặt. Cảm giác di sản không còn nằm trên sách vở nữa mà đang thực sự thở cùng mình.”",
      author: "Minh Anh — Sinh viên tham dự sự kiện Then Mạch Lưu Thanh",
      audioLabel: "NGHE GHI ÂM CẢM NHẬN TẠI SỰ KIỆN",
      audioUrl: "",
      audioDuration: "01:12",
      sourceNote: "Ghi âm trực tiếp tại không gian sự kiện Then Mạch Lưu Thanh."
    },
    carousel: [
      {
        url: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1100&q=80",
        caption: "Ánh mắt chăm chú của khán giả trẻ dõi theo từng nhịp đàn tính trên sân khấu."
      },
      {
        url: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1100&q=80",
        caption: "Khoảnh khắc giao lưu gần gũi giữa nghệ nhân và sinh viên sau tiết mục biểu diễn."
      },
      {
        url: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1100&q=80",
        caption: "Những nụ cười rạng rỡ khi cùng hòa nhịp vào điệu hát Then tập thể."
      }
    ]
  },
  credits: [
    { role: "Nội dung", names: "Nhóm sinh viên Học viện Báo chí và Tuyên truyền" },
    { role: "Ảnh & Video", names: "Ban Media — Dự án Then Mạch Lưu Thanh" },
    { role: "Thiết kế đồ họa", names: "Nhóm Thiết kế E-Magazine" },
    { role: "Kỹ thuật & Triển khai", names: "Chu Tuấn An" }
  ]
};
