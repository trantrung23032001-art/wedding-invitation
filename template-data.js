// Template Data for 50 Wedding Invitations
const templateData = {
  "mau-001": {
    groom: "Nguyễn Văn A", bride: "Trần Thị B", date: "15.01.2026",
    venue: "Trung Tâm Tiệc Cưới Kim Ngọc", theme: "traditional-red",
    groomParents: ["Nguyễn Văn C", "Lê Thị D"],
    brideParents: ["Trần Văn E", "Phạm Thị F"]
  },
  "mau-002": {
    groom: "Lê Minh C", bride: "Phạm Thị D", date: "20.02.2026",
    venue: "Nhà Hàng White Palace", theme: "modern-white",
    groomParents: ["Lê Văn X", "Phạm Thị Y"],
    brideParents: ["Phạm Văn A", "Đỗ Thị B"]
  },
  "mau-003": {
    groom: "Hoàng Văn E", bride: "Đỗ Thị F", date: "14.03.2026",
    venue: "Vườn Hoa Hồng", theme: "romantic-pink",
    groomParents: ["Hoàng Văn M", "Lê Thị N"],
    brideParents: ["Đỗ Văn P", "Phạm Thị Q"]
  },
  "mau-004": {
    groom: "Võ Văn G", bride: "Bùi Thị H", date: "25.04.2026",
    venue: "Resort Biển Xanh", theme: "beach-blue",
    groomParents: ["Võ Văn R", "Bùi Thị S"],
    brideParents: ["Bùi Văn T", "Nguyễn Thị U"]
  },
  "mau-005": {
    groom: "Đặng Văn I", bride: "Lý Thị K", date: "10.05.2026",
    venue: "Biệt Thự Cổ", theme: "vintage-brown",
    groomParents: ["Đặng Văn V", "Lý Thị W"],
    brideParents: ["Lý Văn X", "Đặng Thị Y"]
  },
  "mau-006": {
    groom: "Phạm Văn L", bride: "Nguyễn Thị M", date: "05.06.2026",
    venue: "Vườn Quê Yên Bình", theme: "rustic-green",
    groomParents: ["Phạm Văn Z", "Nguyễn Thị AA"],
    brideParents: ["Nguyễn Văn AB", "Phạm Thị AC"]
  },
  "mau-007": {
    groom: "Trần Văn N", bride: "Lê Thị O", date: "18.07.2026",
    venue: "Rừng Thông Đà Lạt", theme: "bohemian",
    groomParents: ["Trần Văn AD", "Lê Thị AE"],
    brideParents: ["Lê Văn AF", "Trần Thị AG"]
  },
  "mau-008": {
    groom: "Hoàng Minh P", bride: "Phạm Thu Q", date: "22.08.2026",
    venue: "Gallery Nghệ Thuật", theme: "minimalist",
    groomParents: ["Hoàng Minh AH", "Phạm Thị AI"],
    brideParents: ["Phạm Văn AJ", "Lê Thị AK"]
  },
  "mau-009": {
    groom: "Võ Đình R", bride: "Bùi Ngọc S", date: "30.09.2026",
    venue: "Khách Sạn 5 Sao", theme: "luxury-gold",
    groomParents: ["Võ Đình AL", "Bùi Thị AM"],
    brideParents: ["Bùi Đình AN", "Nguyễn Thị AO"]
  },
  "mau-010": {
    groom: "Đặng Quốc T", bride: "Lý Hồng U", date: "12.10.2026",
    venue: "Vườn Hoa Thành Phố", theme: "garden",
    groomParents: ["Đặng Quốc AP", "Lý Thị AQ"],
    brideParents: ["Lý Văn AR", "Đặng Thị AS"]
  },
  "mau-011": {groom:"Phạm Văn V",bride:"Nguyễn Thị W",date:"25.11.2026",venue:"Bãi Biển Nha Trang",theme:"beach-sand",groomParents:["Phạm Văn AT","Nguyễn Thị AU"],brideParents:["Nguyễn Văn AV","Phạm Thị AW"]},
  "mau-012": {groom:"Trần Văn X",bride:"Lê Thị Y",date:"08.12.2026",venue:"Rừng Quốc Gia",theme:"forest",groomParents:["Trần Văn AX","Lê Thị AY"],brideParents:["Lê Văn AZ","Trần Thị BA"]},
  "mau-013": {groom:"Hoàng Văn Z",bride:"Phạm Thị AA",date:"15.01.2027",venue:"Lâu Đài Cổ",theme:"royal",groomParents:["Hoàng Văn BB","Phạm Thị BC"],brideParents:["Phạm Văn BD","Lê Thị BE"]},
  "mau-014": {groom:"Võ Minh AB",bride:"Bùi Thị AC",date:"20.02.2027",venue:"Tiệm Cà Phê Pastel",theme:"pastel",groomParents:["Võ Minh BF","Bùi Thị BG"],brideParents:["Bùi Văn BH","Nguyễn Thị BI"]},
  "mau-015": {groom:"Đặng Văn AD",bride:"Lý Thị AE",date:"14.03.2027",venue:"Nhà Thờ Lớn",theme:"classic",groomParents:["Đặng Văn BJ","Lý Thị BK"],brideParents:["Lý Văn BL","Đặng Thị BM"]},
  "mau-016": {groom:"Phạm Thanh AF",bride:"Nguyễn Thị AG",date:"25.04.2027",venue:"Trung Tâm Hội Nghị",theme:"modern",groomParents:["Phạm Thanh BN","Nguyễn Thị BO"],brideParents:["Nguyễn Văn BP","Phạm Thị BQ"]},
  "mau-017": {groom:"Trần Văn AH",bride:"Lê Thị AI",date:"10.05.2027",venue:"Nông Trại Hạnh Phúc",theme:"country",groomParents:["Trần Văn BR","Lê Thị BS"],brideParents:["Lê Văn BT","Trần Thị BU"]},
  "mau-018": {groom:"Hoàng Đình AJ",bride:"Phạm Ngọc AK",date:"05.06.2027",venue:"Ballroom Sang Trọng",theme:"glamour",groomParents:["Hoàng Đình BV","Phạm Thị BW"],brideParents:["Phạm Đình BX","Lê Thị BY"]},
  "mau-019": {groom:"Võ Văn AL",bride:"Bùi Thị AM",date:"18.07.2027",venue:"Resort Nhiệt Đới",theme:"tropical",groomParents:["Võ Văn BZ","Bùi Thị CA"],brideParents:["Bùi Văn CB","Nguyễn Thị CC"]},
  "mau-020": {groom:"Đặng Văn AN",bride:"Lý Thị AO",date:"22.08.2027",venue:"Lâu Đài Cổ Tích",theme:"fairytale",groomParents:["Đặng Văn CD","Lý Thị CE"],brideParents:["Lý Văn CF","Đặng Thị CG"]},
  "mau-021": {groom:"Phạm Văn AP",bride:"Nguyễn Thị AQ",date:"30.09.2027",venue:"Nhà Máy Cũ",theme:"industrial",groomParents:["Phạm Văn CH","Nguyễn Thị CI"],brideParents:["Nguyễn Văn CJ","Phạm Thị CK"]},
  "mau-022": {groom:"Trần Minh AR",bride:"Lê Thị AS",date:"12.10.2027",venue:"Rạp Hát Cổ",theme:"artdeco",groomParents:["Trần Minh CL","Lê Thị CM"],brideParents:["Lê Văn CN","Trần Thị CO"]},
  "mau-023": {groom:"Hoàng Văn AT",bride:"Phạm Thị AU",date:"25.11.2027",venue:"Rừng Huyền Bí",theme:"enchanted",groomParents:["Hoàng Văn CP","Phạm Thị CQ"],brideParents:["Phạm Văn CR","Lê Thị CS"]},
  "mau-024": {groom:"Võ Đình AV",bride:"Bùi Thị AW",date:"08.12.2027",venue:"Sân Thượng Panorama",theme:"celestial",groomParents:["Võ Đình CT","Bùi Thị CU"],brideParents:["Bùi Đình CV","Nguyễn Thị CW"]},
  "mau-025": {groom:"Đặng Quốc AX",bride:"Lý Hồng AY",date:"15.01.2028",venue:"Bãi Biển Hoàng Hôn",theme:"sunset",groomParents:["Đặng Quốc CX","Lý Thị CY"],brideParents:["Lý Văn CZ","Đặng Thị DA"]},
  "mau-026": {groom:"Phạm Văn AZ",bride:"Nguyễn Thị BA",date:"20.02.2028",venue:"Rượu Vang Club",theme:"champagne",groomParents:["Phạm Văn DB","Nguyễn Thị DC"],brideParents:["Nguyễn Văn DD","Phạm Thị DE"]},
  "mau-027": {groom:"Trần Văn BB",bride:"Lê Thị BC",date:"14.03.2028",venue:"Vườn Oải Hương",theme:"lavender",groomParents:["Trần Văn DF","Lê Thị DG"],brideParents:["Lê Văn DH","Trần Thị DI"]},
  "mau-028": {groom:"Hoàng Minh BD",bride:"Phạm Thu BE",date:"25.04.2028",venue:"Công Viên Hoa Đào",theme:"sakura",groomParents:["Hoàng Minh DJ","Phạm Thị DK"],brideParents:["Phạm Văn DL","Lê Thị DM"]},
  "mau-029": {groom:"Võ Minh BF",bride:"Bùi Ngọc BG",date:"10.05.2028",venue:"Club Đêm Sang",theme:"midnight",groomParents:["Võ Minh DN","Bùi Thị DO"],brideParents:["Bùi Đình DP","Nguyễn Thị DQ"]},
  "mau-030": {groom:"Đặng Văn BH",bride:"Lý Thị BI",date:"05.06.2028",venue:"Rừng Phong Lá Đỏ",theme:"autumn",groomParents:["Đặng Văn DR","Lý Thị DS"],brideParents:["Lý Văn DT","Đặng Thị DU"]},
  "mau-031": {groom:"Phạm Thanh BJ",bride:"Nguyễn Thị BK",date:"18.07.2028",venue:"Vườn Xuân Xanh",theme:"spring",groomParents:["Phạm Thanh DV","Nguyễn Thị DW"],brideParents:["Nguyễn Văn DX","Phạm Thị DY"]},
  "mau-032": {groom:"Trần Văn BL",bride:"Lê Thị BM",date:"22.08.2028",venue:"Lâu Đài Băng",theme:"winter",groomParents:["Trần Văn DZ","Lê Thị EA"],brideParents:["Lê Văn EB","Trần Thị EC"]},
  "mau-033": {groom:"Hoàng Văn BN",bride:"Phạm Thị BO",date:"30.09.2028",venue:"Bãi Biển Mùa Hè",theme:"summer",groomParents:["Hoàng Văn ED","Phạm Thị EE"],brideParents:["Phạm Văn EF","Lê Thị EG"]},
  "mau-034": {groom:"Võ Văn BP",bride:"Bùi Thị BQ",date:"12.10.2028",venue:"Vườn Hồng Romantic",theme:"rose",groomParents:["Võ Văn EH","Bùi Thị EI"],brideParents:["Bùi Văn EJ","Nguyễn Thị EK"]},
  "mau-035": {groom:"Đặng Đình BR",bride:"Lý Thị BS",date:"25.11.2028",venue:"Vườn Mẫu Đơn",theme:"peony",groomParents:["Đặng Đình EL","Lý Thị EM"],brideParents:["Lý Văn EN","Đặng Thị EO"]},
  "mau-036": {groom:"Phạm Văn BT",bride:"Nguyễn Thị BU",date:"08.12.2028",venue:"Đầm Sen Hữu Nghị",theme:"lotus",groomParents:["Phạm Văn EP","Nguyễn Thị EQ"],brideParents:["Nguyễn Văn ER","Phạm Thị ES"]},
  "mau-037": {groom:"Trần Văn BV",bride:"Lê Thị BW",date:"15.01.2029",venue:"Làng Quê Yên Bình",theme:"bamboo",groomParents:["Trần Văn ET","Lê Thị EU"],brideParents:["Lê Văn EV","Trần Thị EW"]},
  "mau-038": {groom:"Hoàng Minh BX",bride:"Phạm Thu BY",date:"20.02.2029",venue:"Nhà Văn Hóa Truyền Thống",theme:"aodai",groomParents:["Hoàng Minh EX","Phạm Thị EY"],brideParents:["Phạm Văn EZ","Lê Thị FA"]},
  "mau-039": {groom:"Võ Đình BZ",bride:"Bùi Ngọc CA",date:"14.03.2029",venue:"Đền Rồng Thiêng",theme:"dragon",groomParents:["Võ Đình FB","Bùi Thị FC"],brideParents:["Bùi Đình FD","Nguyễn Thị FE"]},
  "mau-040": {groom:"Đặng Quốc CB",bride:"Lý Hồng CC",date:"25.04.2029",venue:"Lâu Đài Phụng Hoàng",theme:"phoenix",groomParents:["Đặng Quốc FF","Lý Thị FG"],brideParents:["Lý Văn FH","Đặng Thị FI"]},
  "mau-041": {groom:"Phạm Văn CD",bride:"Nguyễn Thị CE",date:"10.05.2029",venue:"Hồ Cá Koi",theme:"koi",groomParents:["Phạm Văn FJ","Nguyễn Thị FK"],brideParents:["Nguyễn Văn FL","Phạm Thị FM"]},
  "mau-042": {groom:"Trần Minh CF",bride:"Lê Thị CG",date:"05.06.2029",venue:"Vườn Thiền Zen",theme:"zen",groomParents:["Trần Minh FN","Lê Thị FO"],brideParents:["Lê Văn FP","Trần Thị FQ"]},
  "mau-043": {groom:"Hoàng Văn CH",bride:"Phạm Thị CI",date:"18.07.2029",venue:"Trung Tâm Văn Hóa Hàn",theme:"hanbok",groomParents:["Hoàng Văn FR","Phạm Thị FS"],brideParents:["Phạm Văn FT","Lê Thị FU"]},
  "mau-044": {groom:"Võ Văn CJ",bride:"Bùi Thị CK",date:"22.08.2029",venue:"Vườn Nhật Tokyo",theme:"kimono",groomParents:["Võ Văn FV","Bùi Thị FW"],brideParents:["Bùi Văn FX","Nguyễn Thị FY"]},
  "mau-045": {groom:"Đặng Văn CL",bride:"Lý Thị CM",date:"30.09.2029",venue:"Phố Cổ Trung Hoa",theme:"cheongsam",groomParents:["Đặng Văn FZ","Lý Thị GA"],brideParents:["Lý Văn GB","Đặng Thị GC"]},
  "mau-046": {groom:"Phạm Thanh CN",bride:"Nguyễn Thị CO",date:"12.10.2029",venue:"Cung Điện Bollywood",theme:"bollywood",groomParents:["Phạm Thanh GD","Nguyễn Thị GE"],brideParents:["Nguyễn Văn GF","Phạm Thị GG"]},
  "mau-047": {groom:"Trần Văn CP",bride:"Lê Thị CQ",date:"25.11.2029",venue:"Lâu Đài Pháp",theme:"european",groomParents:["Trần Văn GH","Lê Thị GI"],brideParents:["Lê Văn GJ","Trần Thị GK"]},
  "mau-048": {groom:"Hoàng Minh CR",bride:"Phạm Thu CS",date:"08.12.2029",venue:"Đảo Santorini",theme:"greek",groomParents:["Hoàng Minh GL","Phạm Thị GM"],brideParents:["Phạm Văn GN","Lê Thị GO"]},
  "mau-049": {groom:"Võ Minh CT",bride:"Bùi Ngọc CU",date:"15.01.2030",venue:"Resort Bali",theme:"bali",groomParents:["Võ Minh GP","Bùi Thị GQ"],brideParents:["Bùi Đình GR","Nguyễn Thị GS"]},
  "mau-050": {groom:"Đặng Đình CV",bride:"Lý Thị CW",date:"20.02.2030",venue:"Lâu Đài Disney",theme:"disney",groomParents:["Đặng Đình GT","Lý Thị GU"],brideParents:["Lý Văn GV","Đặng Thị GW"]}
};
