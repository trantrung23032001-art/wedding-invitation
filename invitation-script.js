// Wedding Invitation Detail Page - JavaScript
// Each template has unique RSVP form data

const templatesData = {
  "templates": [
    {"id":"mau-001","name":"Mẫu Đỏ Truyền Thống","category":"Truyền Thống","color":"red-gold","groom":"Nguyễn Văn A","bride":"Trần Thị B","date":"15.01.2026","venue":"Trung Tâm Tiệc Cưới Kim Ngọc","phone":"0901.111.222","email":"nguyenvana@email.com","bank":"Vietcombank - 0123456789"},
    {"id":"mau-002","name":"Mẫu Trắng Tinh Khôi","category":"Hiện Đại","color":"white-silver","groom":"Lê Minh C","bride":"Phạm Thị D","date":"20.02.2026","venue":"Nhà Hàng White Palace","phone":"0902.222.333","email":"leminhc@email.com","bank":"Techcombank - 1234567890"},
    {"id":"mau-003","name":"Mẫu Hồng Ngọt Ngào","category":"Lãng Mạn","color":"pink-rose","groom":"Hoàng Văn E","bride":"Đỗ Thị F","date":"14.03.2026","venue":"Vườn Hoa Hồng","phone":"0903.333.444","email":"hoangvane@email.com","bank":"BIDV - 2345678901"},
    {"id":"mau-004","name":"Mẫu Xanh Biển","category":"Thiên Nhiên","color":"blue-ocean","groom":"Võ Văn G","bride":"Bùi Thị H","date":"25.04.2026","venue":"Resort Biển Xanh","phone":"0904.444.555","email":"vovang@email.com","bank":"Agribank - 3456789012"},
    {"id":"mau-005","name":"Mẫu Vintage Cổ Điển","category":"Cổ Điển","color":"vintage-brown","groom":"Đặng Văn I","bride":"Lý Thị K","date":"10.05.2026","venue":"Biệt Thự Cổ","phone":"0905.555.666","email":"dangvani@email.com","bank":"ACB - 4567890123"},
    {"id":"mau-006","name":"Mẫu Rustic Mộc Mạc","category":"Rustic","color":"rustic-green","groom":"Phạm Văn L","bride":"Nguyễn Thị M","date":"05.06.2026","venue":"Vườn Quê Yên Bình","phone":"0906.666.777","email":"phamvanl@email.com","bank":"VietinBank - 5678901234"},
    {"id":"mau-007","name":"Mẫu Bohemian Tự Do","category":"Bohemian","color":"boho-earth","groom":"Trần Văn N","bride":"Lê Thị O","date":"18.07.2026","venue":"Rừng Thông Đà Lạt","phone":"0907.777.888","email":"tranvann@email.com","bank":"Sacombank - 6789012345"},
    {"id":"mau-008","name":"Mẫu Minimalist Tối Giản","category":"Tối Giản","color":"minimal-gray","groom":"Hoàng Minh P","bride":"Phạm Thu Q","date":"22.08.2026","venue":"Gallery Nghệ Thuật","phone":"0908.888.999","email":"hoangminhp@email.com","bank":"MB Bank - 7890123456"},
    {"id":"mau-009","name":"Mẫu Luxury Sang Trọng","category":"Sang Trọng","color":"gold-black","groom":"Võ Đình R","bride":"Bùi Ngọc S","date":"30.09.2026","venue":"Khách Sạn 5 Sao","phone":"0909.999.000","email":"vodinhr@email.com","bank":"VPBank - 8901234567"},
    {"id":"mau-010","name":"Mẫu Garden Vườn Hoa","category":"Thiên Nhiên","color":"garden-floral","groom":"Đặng Quốc T","bride":"Lý Hồng U","date":"12.10.2026","venue":"Vườn Hoa Thành Phố","phone":"0910.000.111","email":"dangquoct@email.com","bank":"HDBank - 9012345678"},
    {"id":"mau-011","name":"Mẫu Beach Biển","category":"Biển","color":"beach-sand","groom":"Phạm Văn V","bride":"Nguyễn Thị W","date":"25.11.2026","venue":"Bãi Biển Nha Trang","phone":"0911.111.222","email":"phamvanv@email.com","bank":"BaoViet Bank - 0123456780"},
    {"id":"mau-012","name":"Mẫu Forest Rừng Cây","category":"Thiên Nhiên","color":"forest-green","groom":"Trần Văn X","bride":"Lê Thị Y","date":"08.12.2026","venue":"Rừng Quốc Gia","phone":"0912.222.333","email":"tranvanx@email.com","bank":"OceanBank - 1234567801"},
    {"id":"mau-013","name":"Mẫu Royal Hoàng Gia","category":"Sang Trọng","color":"royal-purple","groom":"Hoàng Văn Z","bride":"Phạm Thị AA","date":"15.01.2027","venue":"Lâu Đài Cổ","phone":"0913.333.444","email":"hoangvanz@email.com","bank":"PVcomBank - 2345678012"},
    {"id":"mau-014","name":"Mẫu Pastel Dịu Dàng","category":"Lãng Mạn","color":"pastel-rainbow","groom":"Võ Minh AB","bride":"Bùi Thị AC","date":"20.02.2027","venue":"Tiệm Cà Phê Pastel","phone":"0914.444.555","email":"vominhab@email.com","bank":"SHB - 3456789023"},
    {"id":"mau-015","name":"Mẫu Classic Kinh Điển","category":"Cổ Điển","color":"classic-ivory","groom":"Đặng Văn AD","bride":"Lý Thị AE","date":"14.03.2027","venue":"Nhà Thờ Lớn","phone":"0915.555.666","email":"dangvanad@email.com","bank":"VIB - 4567890134"},
    {"id":"mau-016","name":"Mẫu Modern Hiện Đại","category":"Hiện Đại","color":"modern-white","groom":"Phạm Thanh AF","bride":"Nguyễn Thị AG","date":"25.04.2027","venue":"Trung Tâm Hội Nghị","phone":"0916.666.777","email":"phamthanha@email.com","bank":"TPBank - 5678901245"},
    {"id":"mau-017","name":"Mẫu Country Đồng Quê","category":"Rustic","color":"country-wheat","groom":"Trần Văn AH","bride":"Lê Thị AI","date":"10.05.2027","venue":"Nông Trại Hạnh Phúc","phone":"0917.777.888","email":"tranvanah@email.com","bank":"Eximbank - 6789012356"},
    {"id":"mau-018","name":"Mẫu Glamour Lộng Lẫy","category":"Sang Trọng","color":"glamour-gold","groom":"Hoàng Đình AJ","bride":"Phạm Ngọc AK","date":"05.06.2027","venue":"Ballroom Sang Trọng","phone":"0918.888.999","email":"hoangdinaj@email.com","bank":"SCB - 7890123467"},
    {"id":"mau-019","name":"Mẫu Tropical Nhiệt Đới","category":"Thiên Nhiên","color":"tropical-green","groom":"Võ Văn AL","bride":"Bùi Thị AM","date":"18.07.2027","venue":"Resort Nhiệt Đới","phone":"0919.999.000","email":"vovanal@email.com","bank":"Nam A Bank - 8901234578"},
    {"id":"mau-020","name":"Mẫu Fairy Tale Cổ Tích","category":"Lãng Mạn","color":"fairytale-pink","groom":"Đặng Văn AN","bride":"Lý Thị AO","date":"22.08.2027","venue":"Lâu Đài Cổ Tích","phone":"0920.000.111","email":"dangvanan@email.com","bank":"Saigon Bank - 9012345689"},
    {"id":"mau-021","name":"Mẫu Industrial Công Nghiệp","category":"Hiện Đại","color":"industrial-gray","groom":"Phạm Văn AP","bride":"Nguyễn Thị AQ","date":"30.09.2027","venue":"Nhà Máy Cũ Cải Tạo","phone":"0921.111.222","email":"phamvanap@email.com","bank":"Public Bank - 0123456790"},
    {"id":"mau-022","name":"Mẫu Art Deco Nghệ Thuật","category":"Cổ Điển","color":"artdeco-gold","groom":"Trần Minh AR","bride":"Lê Thị AS","date":"12.10.2027","venue":"Rạp Hát Cổ","phone":"0922.222.333","email":"tranminhar@email.com","bank":"UOB - 1234567802"},
    {"id":"mau-023","name":"Mẫu Enchanted Forest","category":"Thiên Nhiên","color":"enchanted-moss","groom":"Hoàng Văn AT","bride":"Phạm Thị AU","date":"25.11.2027","venue":"Rừng Huyền Bí","phone":"0923.333.444","email":"hoangvanat@email.com","bank":"CIMB - 2345678013"},
    {"id":"mau-024","name":"Mẫu Celestial Bầu Trời","category":"Lãng Mạn","color":"celestial-navy","groom":"Võ Đình AV","bride":"Bùi Thị AW","date":"08.12.2027","venue":"Sân Thượng Panorama","phone":"0924.444.555","email":"vodinrav@email.com","bank":"HSBC - 3456789024"},
    {"id":"mau-025","name":"Mẫu Sunset Hoàng Hôn","category":"Thiên Nhiên","color":"sunset-orange","groom":"Đặng Quốc AX","bride":"Lý Hồng AY","date":"15.01.2028","venue":"Bãi Biển Hoàng Hôn","phone":"0925.555.666","email":"dangquocax@email.com","bank":"Standard Chartered - 4567890135"},
    {"id":"mau-026","name":"Mẫu Champagne Thanh Lịch","category":"Sang Trọng","color":"champagne-gold","groom":"Phạm Văn AZ","bride":"Nguyễn Thị BA","date":"20.02.2028","venue":"Rượu Vang Club","phone":"0926.666.777","email":"phamvanaz@email.com","bank":"DBS - 5678901246"},
    {"id":"mau-027","name":"Mẫu Lavender Oải Hương","category":"Lãng Mạn","color":"lavender-purple","groom":"Trần Văn BB","bride":"Lê Thị BC","date":"14.03.2028","venue":"Vườn Oải Hương","phone":"0927.777.888","email":"tranvanbb@email.com","bank":"Hong Leong - 6789012357"},
    {"id":"mau-028","name":"Mẫu Sakura Anh Đào","category":"Thiên Nhiên","color":"sakura-pink","groom":"Hoàng Minh BD","bride":"Phạm Thu BE","date":"25.04.2028","venue":"Công Viên Hoa Đào","phone":"0928.888.999","email":"hoangminhbd@email.com","bank":"Shinhan Bank - 7890123468"},
    {"id":"mau-029","name":"Mẫu Midnight Đêm Đen","category":"Sang Trọng","color":"midnight-black","groom":"Võ Minh BF","bride":"Bùi Ngọc BG","date":"10.05.2028","venue":"Club Đêm Sang","phone":"0929.999.000","email":"vominhbf@email.com","bank":"Woori Bank - 8901234579"},
    {"id":"mau-030","name":"Mẫu Autumn Mùa Thu","category":"Thiên Nhiên","color":"autumn-burgundy","groom":"Đặng Văn BH","bride":"Lý Thị BI","date":"05.06.2028","venue":"Rừng Phong Lá Đỏ","phone":"0930.000.111","email":"dangvanbh@email.com","bank":"Kookmin Bank - 9012345690"},
    {"id":"mau-031","name":"Mẫu Spring Mùa Xuân","category":"Thiên Nhiên","color":"spring-green","groom":"Phạm Thanh BJ","bride":"Nguyễn Thị BK","date":"18.07.2028","venue":"Vườn Xuân Xanh","phone":"0931.111.222","email":"phamthanbj@email.com","bank":"Hana Bank - 0123456701"},
    {"id":"mau-032","name":"Mẫu Winter Mùa Đông","category":"Lãng Mạn","color":"winter-ice","groom":"Trần Văn BL","bride":"Lê Thị BM","date":"22.08.2028","venue":"Lâu Đài Băng","phone":"0932.222.333","email":"tranvanbl@email.com","bank":"KEB Hana - 1234567812"},
    {"id":"mau-033","name":"Mẫu Summer Mùa Hè","category":"Thiên Nhiên","color":"summer-yellow","groom":"Hoàng Văn BN","bride":"Phạm Thị BO","date":"30.09.2028","venue":"Bãi Biển Mùa Hè","phone":"0933.333.444","email":"hoangvanbn@email.com","bank":"IBK - 2345678923"},
    {"id":"mau-034","name":"Mẫu Rose Hồng Đỏ","category":"Lãng Mạn","color":"rose-red","groom":"Võ Văn BP","bride":"Bùi Thị BQ","date":"12.10.2028","venue":"Vườn Hồng Romantic","phone":"0934.444.555","email":"vovanbp@email.com","bank":"Nonghyup - 3456789034"},
    {"id":"mau-035","name":"Mẫu Peony Mẫu Đơn","category":"Cổ Điển","color":"peony-blush","groom":"Đặng Đình BR","bride":"Lý Thị BS","date":"25.11.2028","venue":"Vườn Mẫu Đơn","phone":"0935.555.666","email":"dangdinbr@email.com","bank":"Citibank - 4567890145"},
    {"id":"mau-036","name":"Mẫu Lotus Sen","category":"Truyền Thống","color":"lotus-pink","groom":"Phạm Văn BT","bride":"Nguyễn Thị BU","date":"08.12.2028","venue":"Đầm Sen Hữu Nghị","phone":"0936.666.777","email":"phamvanbt@email.com","bank":"Indovina Bank - 5678901256"},
    {"id":"mau-037","name":"Mẫu Bamboo Trúc","category":"Truyền Thống","color":"bamboo-green","groom":"Trần Văn BV","bride":"Lê Thị BW","date":"15.01.2029","venue":"Làng Quê Yên Bình","phone":"0937.777.888","email":"tranvanbv@email.com","bank":"VRB - 6789012367"},
    {"id":"mau-038","name":"Mẫu Ao Dài Truyền Thống","category":"Truyền Thống","color":"aodai-red","groom":"Hoàng Minh BX","bride":"Phạm Thu BY","date":"20.02.2029","venue":"Nhà Văn Hóa Truyền Thống","phone":"0938.888.999","email":"hoangminhbx@email.com","bank":"GPBank - 7890123478"},
    {"id":"mau-039","name":"Mẫu Dragon Rồng","category":"Truyền Thống","color":"dragon-gold","groom":"Võ Đình BZ","bride":"Bùi Ngọc CA","date":"14.03.2029","venue":"Đền Rồng Thiêng","phone":"0939.999.000","email":"vodinhbz@email.com","bank":"NCB - 8901234589"},
    {"id":"mau-040","name":"Mẫu Phoenix Phụng","category":"Truyền Thống","color":"phoenix-crimson","groom":"Đặng Quốc CB","bride":"Lý Hồng CC","date":"25.04.2029","venue":"Lâu Đài Phụng Hoàng","phone":"0940.000.111","email":"dangquocc@email.com","bank":"BaoViet - 9012345690"},
    {"id":"mau-041","name":"Mẫu Koi Cá Chép","category":"Á Đông","color":"koi-orange","groom":"Phạm Văn CD","bride":"Nguyễn Thị CE","date":"10.05.2029","venue":"Hồ Cá Koi","phone":"0941.111.222","email":"phamvancd@email.com","bank":"VietCapital - 0123456702"},
    {"id":"mau-042","name":"Mẫu Zen Thiền","category":"Á Đông","color":"zen-stone","groom":"Trần Minh CF","bride":"Lê Thị CG","date":"05.06.2029","venue":"Vườn Thiền Zen","phone":"0942.222.333","email":"tranminhcf@email.com","bank":"Bac A Bank - 1234567813"},
    {"id":"mau-043","name":"Mẫu Hanbok Hàn Quốc","category":"Á Đông","color":"hanbok-pink","groom":"Hoàng Văn CH","bride":"Phạm Thị CI","date":"18.07.2029","venue":"Trung Tâm Văn Hóa Hàn","phone":"0943.333.444","email":"hoangvanch@email.com","bank":"Kienlong Bank - 2345678924"},
    {"id":"mau-044","name":"Mẫu Kimono Nhật Bản","category":"Á Đông","color":"kimono-red","groom":"Võ Văn CJ","bride":"Bùi Thị CK","date":"22.08.2029","venue":"Vườn Nhật Tokyo","phone":"0944.444.555","email":"vovancj@email.com","bank":"VietABank - 3456789035"},
    {"id":"mau-045","name":"Mẫu Cheongsam Trung Hoa","category":"Á Đông","color":"cheongsam-red","groom":"Đặng Văn CL","bride":"Lý Thị CM","date":"30.09.2029","venue":"Phố Cổ Trung Hoa","phone":"0945.555.666","email":"dangvancl@email.com","bank":"ABBank - 4567890146"},
    {"id":"mau-046","name":"Mẫu Bollywood Ấn Độ","category":"Quốc Tế","color":"bollywood-gold","groom":"Phạm Thanh CN","bride":"Nguyễn Thị CO","date":"12.10.2029","venue":"Cung Điện Bollywood","phone":"0946.666.777","email":"phamthancn@email.com","bank":"MSB - 5678901257"},
    {"id":"mau-047","name":"Mẫu European Châu Âu","category":"Quốc Tế","color":"european-cream","groom":"Trần Văn CP","bride":"Lê Thị CQ","date":"25.11.2029","venue":"Lâu Đài Pháp","phone":"0947.777.888","email":"tranvancp@email.com","bank":"BVBank - 6789012368"},
    {"id":"mau-048","name":"Mẫu Greek Hy Lạp","category":"Quốc Tế","color":"greek-blue","groom":"Hoàng Minh CR","bride":"Phạm Thu CS","date":"08.12.2029","venue":"Đảo Santorini","phone":"0948.888.999","email":"hoangminhcr@email.com","bank":"SeABank - 7890123479"},
    {"id":"mau-049","name":"Mẫu Tropical Bali","category":"Quốc Tế","color":"bali-wood","groom":"Võ Minh CT","bride":"Bùi Ngọc CU","date":"15.01.2030","venue":"Resort Bali","phone":"0949.999.000","email":"vominhct@email.com","bank":"LienVietPostBank - 8901234590"},
    {"id":"mau-050","name":"Mẫu Disney Công Chúa","category":"Fantasy","color":"disney-magic","groom":"Đặng Đình CV","bride":"Lý Thị CW","date":"20.02.2030","venue":"Lâu Đài Disney","phone":"0950.000.111","email":"dangdinhcv@email.com","bank":"Dai A Bank - 9012345601"}
  ]
};

let WEDDING_DATE = new Date('2026-01-15T10:30:00');
let currentTemplate = null;

// Music Control
let isMusicPlaying = false;
const audio = document.getElementById('weddingMusic');

function toggleMusic() {
    const musicBtn = document.getElementById('musicToggle');
    if (isMusicPlaying) {
        audio.pause();
        musicBtn.classList.remove('playing');
        musicBtn.innerHTML = '<i class="fas fa-music"></i>';
    } else {
        audio.play().catch(e => console.log('Audio play failed:', e));
        musicBtn.classList.add('playing');
        musicBtn.innerHTML = '<i class="fas fa-pause"></i>';
    }
    isMusicPlaying = !isMusicPlaying;
}

// Load template data dynamically
function loadTemplateData() {
    const urlParams = new URLSearchParams(window.location.search);
    const templateId = urlParams.get('template');
    
    let template = null;
    if (templateId) {
        template = templatesData.templates.find(t => t.id === templateId);
    }
    if (!template) {
        template = templatesData.templates[0];
    }
    currentTemplate = template;
    
    // Update page title
    document.title = `Thiệp Cưới - ${template.groom} & ${template.bride}`;
    
    // Update header info
    document.getElementById('groomName').textContent = template.groom;
    document.getElementById('brideName').textContent = template.bride;
    document.getElementById('weddingDate').textContent = template.date;
    
    // Update couple full names
    document.getElementById('groomFullName').textContent = template.groom.toUpperCase();
    document.getElementById('brideFullName').textContent = template.bride.toUpperCase();
    
    // Update event dates
    const dateParts = template.date.split('.');
    const weddingDateObj = new Date(`${dateParts[2]}-${dateParts[1]}-${dateParts[0]}T10:30:00`);
    WEDDING_DATE = weddingDateObj;
    
    const daysOfWeek = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    const dayOfWeek = daysOfWeek[weddingDateObj.getDay()];
    
    document.getElementById('engagementDate').innerHTML = `<i class="far fa-calendar-alt"></i> ${dayOfWeek}, ${template.date}`;
    document.getElementById('weddingDateDetail').innerHTML = `<i class="far fa-calendar-alt"></i> ${dayOfWeek}, ${template.date}`;
    document.getElementById('venueName').textContent = template.venue || 'Trung Tâm Tiệc Cưới';
    
    // Update footer couple signature
    const groomInitial = template.groom.split(' ').pop();
    const brideInitial = template.bride.split(' ').pop();
    document.getElementById('footerCouple').textContent = `${groomInitial} & ${brideInitial}`;
    
    // Update bank account name
    document.getElementById('bankAccount').textContent = template.groom;
    
    // Update header background based on template color
    const header = document.getElementById('invitationHeader');
    const colorGradients = {
        'red-gold': 'linear-gradient(rgba(139, 21, 56, 0.7), rgba(139, 21, 56, 0.7))',
        'white-silver': 'linear-gradient(rgba(200, 200, 200, 0.7), rgba(150, 150, 150, 0.7))',
        'pink-rose': 'linear-gradient(rgba(255, 105, 180, 0.7), rgba(255, 182, 193, 0.7))',
        'blue-ocean': 'linear-gradient(rgba(0, 119, 190, 0.7), rgba(0, 191, 255, 0.7))',
        'vintage-brown': 'linear-gradient(rgba(139, 69, 19, 0.7), rgba(210, 105, 30, 0.7))',
        'rustic-green': 'linear-gradient(rgba(85, 107, 47, 0.7), rgba(143, 188, 143, 0.7))',
        'gold-black': 'linear-gradient(rgba(255, 215, 0, 0.7), rgba(0, 0, 0, 0.7))',
        'dragon-gold': 'linear-gradient(rgba(220, 20, 60, 0.7), rgba(255, 215, 0, 0.7))',
        'lotus-pink': 'linear-gradient(rgba(255, 105, 180, 0.7), rgba(255, 20, 147, 0.7))',
        'sakura-pink': 'linear-gradient(rgba(255, 183, 197, 0.7), rgba(255, 105, 180, 0.7))'
    };
    const gradient = colorGradients[template.color] || colorGradients['red-gold'];
    header.style.background = `${gradient}, url('https://images.unsplash.com/photo-1519741497674-611481863552?w=1200') center/cover`;
    
    updateCountdown();
    console.log('Loaded template:', template.name);
}

// Countdown Timer
function updateCountdown() {
    const now = new Date();
    const diff = WEDDING_DATE - now;
    if (diff <= 0) {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

setInterval(updateCountdown, 1000);

// RSVP Form Handler - sends data specific to current template
document.getElementById('rsvpForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = {
        templateId: currentTemplate.id,
        templateName: currentTemplate.name,
        groom: currentTemplate.groom,
        bride: currentTemplate.bride,
        weddingDate: currentTemplate.date,
        venue: currentTemplate.venue,
        contactPhone: currentTemplate.phone,
        contactEmail: currentTemplate.email,
        guestName: document.getElementById('guestName').value,
        guestPhone: document.getElementById('guestPhone').value,
        guestCount: document.getElementById('guestCount').value,
        attendance: document.getElementById('attendance').value,
        message: document.getElementById('message').value
    };
    console.log('RSVP Form Data for template', currentTemplate.id, ':', formData);
    showNotification('✓ Đã gửi xác nhận tham dự ' + currentTemplate.groom + ' & ' + currentTemplate.bride + '!');
    this.reset();
});

// Share Functions
function shareToZalo() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`Mời bạn tham dự lễ cưới của ${currentTemplate.groom} & ${currentTemplate.bride}!`);
    window.open(`https://zalo.me/share?url=${url}&text=${text}`, '_blank');
}

function shareToFacebook() {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
}

function copyLink() {
    navigator.clipboard.writeText(window.location.href).then(() => {
        showNotification('✓ Đã copy link thiệp!');
    }).catch(() => {
        const input = document.createElement('input');
        input.value = window.location.href;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        showNotification('✓ Đã copy link thiệp!');
    });
}

// Notification Function
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,#8B1538,#6B0F2A);color:white;padding:15px 30px;border-radius:30px;box-shadow:0 5px 25px rgba(0,0,0,0.3);z-index:2000;animation:slideInUp 0.3s ease;font-size:16px;font-weight:500;`;
    notification.innerHTML = message;
    document.body.appendChild(notification);
    setTimeout(() => { notification.style.animation = 'slideOutDown 0.3s ease'; setTimeout(() => notification.remove(), 300); }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `@keyframes slideInUp{from{transform:translateX(-50%) translateY(50px);opacity:0}to{transform:translateX(-50%) translateY(0);opacity:1}}@keyframes slideOutDown{from{transform:translateX(-50%) translateY(0);opacity:1}to{transform:translateX(-50%) translateY(50px);opacity:0}}`;
document.head.appendChild(style);

// Scroll Animation
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
}, observerOptions);
document.querySelectorAll('.section').forEach(section => {
    section.classList.add('fade-in-up');
    observer.observe(section);
});

// Auto-play music on first interaction
let musicInitialized = false;
function initializeMusic() { if (!musicInitialized) { audio.volume = 0.5; musicInitialized = true; } }
document.body.addEventListener('click', initializeMusic, { once: true });

// Loading Animation
window.addEventListener('load', () => {
    loadTemplateData();
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => { document.body.style.opacity = '1'; }, 100);
    console.log('%c💌 WEDDING INVITATION 💌', 'color: #8B1538; font-size: 24px; font-weight: bold;');
});

// Parallax effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.invitation-header');
    const scrolled = window.pageYOffset;
    if (header) header.style.transform = `translateY(${scrolled * 0.3}px)`;
});

// Form validation
const formInputs = document.querySelectorAll('.rsvp-form input, .rsvp-form select, .rsvp-form textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', function() { this.parentElement.classList.add('focused'); });
    input.addEventListener('blur', function() { this.parentElement.classList.remove('focused'); if (this.value) this.parentElement.classList.add('filled'); }
    );
});

console.log('Wedding Invitation loaded successfully!');
