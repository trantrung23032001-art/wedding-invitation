// Templates Page - JavaScript

// Embed templates data directly (fix CORS issue)
const templatesData = {
  "templates": [
    {"id":"truyen-thong_001","name":"Mẫu Đỏ Truyền Thống","category":"Truyền Thống","color":"red-gold","description":"Màu đỏ và vàng sang trọng, phong cách truyền thống Việt Nam","groom":"Nguyễn Văn A","bride":"Trần Thị B","date":"15.01.2026"},
    {"id":"truyen-thong_002","name":"Mẫu Lotus Sen","category":"Truyền Thống","color":"lotus-pink","description":"Hoa sen Việt Nam thanh cao","groom":"Phạm Văn BT","bride":"Nguyễn Thị BU","date":"08.12.2028"},
    {"id":"truyen-thong_003","name":"Mẫu Bamboo Trúc","category":"Truyền Thống","color":"bamboo-green","description":"Làng quê Việt với lũy tre","groom":"Trần Văn BV","bride":"Lê Thị BW","date":"15.01.2029"},
    {"id":"truyen-thong_004","name":"Mẫu Ao Dài Truyền Thống","category":"Truyền Thống","color":"aodai-red","description":"Tôn vinh áo dài Việt Nam","groom":"Hoàng Minh BX","bride":"Phạm Thu BY","date":"20.02.2029"},
    {"id":"truyen-thong_005","name":"Mẫu Dragon Rồng","category":"Truyền Thống","color":"dragon-gold","description":"Rồng phụng sum vầy","groom":"Võ Đình BZ","bride":"Bùi Ngọc CA","date":"14.03.2029"},
    {"id":"truyen-thong_006","name":"Mẫu Phoenix Phụng","category":"Truyền Thống","color":"phoenix-crimson","description":"Phụng hoàng múa rồng","groom":"Đặng Quốc CB","bride":"Lý Hồng CC","date":"25.04.2029"},
    {"id":"hien-dai_001","name":"Mẫu Trắng Tinh Khôi","category":"Hiện Đại","color":"white-silver","description":"Màu trắng tinh khôi với điểm nhấn bạc","groom":"Lê Minh C","bride":"Phạm Thị D","date":"20.02.2026"},
    {"id":"hien-dai_002","name":"Mẫu Minimalist Tối Giản","category":"Tối Giản","color":"minimal-gray","description":"Thiết kế tối giản, thanh lịch","groom":"Hoàng Minh P","bride":"Phạm Thu Q","date":"22.08.2026"},
    {"id":"hien-dai_003","name":"Mẫu Modern Hiện Đại","category":"Hiện Đại","color":"modern-white","description":"Thiết kế hiện đại, cá tính","groom":"Phạm Thanh AF","bride":"Nguyễn Thị AG","date":"25.04.2027"},
    {"id":"hien-dai_004","name":"Mẫu Industrial Công Nghiệp","category":"Hiện Đại","color":"industrial-gray","description":"Phong cách công nghiệp cá tính","groom":"Phạm Văn AP","bride":"Nguyễn Thị AQ","date":"30.09.2027"},
    {"id":"lang-man_001","name":"Mẫu Hồng Ngọt Ngào","category":"Lãng Mạn","color":"pink-rose","description":"Sắc hồng ngọt ngào cho tình yêu lãng mạn","groom":"Hoàng Văn E","bride":"Đỗ Thị F","date":"14.03.2026"},
    {"id":"lang-man_002","name":"Mẫu Pastel Dịu Dàng","category":"Lãng Mạn","color":"pastel-rainbow","description":"Màu pastel ngọt ngào, nữ tính","groom":"Võ Minh AB","bride":"Bùi Thị AC","date":"20.02.2027"},
    {"id":"lang-man_003","name":"Mẫu Fairy Tale Cổ Tích","category":"Lãng Mạn","color":"fairytale-pink","description":"Như trong truyện cổ tích","groom":"Đặng Văn AN","bride":"Lý Thị AO","date":"22.08.2027"},
    {"id":"lang-man_004","name":"Mẫu Celestial Bầu Trời","category":"Lãng Mạn","color":"celestial-navy","description":"Chủ đề bầu trời đêm với sao","groom":"Võ Đình AV","bride":"Bùi Thị AW","date":"08.12.2027"},
    {"id":"lang-man_005","name":"Mẫu Lavender Oải Hương","category":"Lãng Mạn","color":"lavender-purple","description":"Cánh đồng oải hương tím ngát","groom":"Trần Văn BB","bride":"Lê Thị BC","date":"14.03.2028"},
    {"id":"lang-man_006","name":"Mẫu Winter Mùa Đông","category":"Lãng Mạn","color":"winter-ice","description":"Mùa đông trắng tinh khôi","groom":"Trần Văn BL","bride":"Lê Thị BM","date":"22.08.2028"},
    {"id":"lang-man_007","name":"Mẫu Rose Hồng Đỏ","category":"Lãng Mạn","color":"rose-red","description":"Biển hoa hồng đỏ thắm","groom":"Võ Văn BP","bride":"Bùi Thị BQ","date":"12.10.2028"},
    {"id":"thien-nhien_001","name":"Mẫu Xanh Biển","category":"Thiên Nhiên","color":"blue-ocean","description":"Màu xanh của biển cả, tươi mát và dịu dàng","groom":"Võ Văn G","bride":"Bùi Thị H","date":"25.04.2026"},
    {"id":"thien-nhien_002","name":"Mẫu Garden Vườn Hoa","category":"Thiên Nhiên","color":"garden-floral","description":"Vườn hoa rực rỡ sắc màu","groom":"Đặng Quốc T","bride":"Lý Hồng U","date":"12.10.2026"},
    {"id":"thien-nhien_003","name":"Mẫu Forest Rừng Cây","category":"Thiên Nhiên","color":"forest-green","description":"Lễ cưới trong rừng xanh huyền bí","groom":"Trần Văn X","bride":"Lê Thị Y","date":"08.12.2026"},
    {"id":"thien-nhien_004","name":"Mẫu Tropical Nhiệt Đới","category":"Thiên Nhiên","color":"tropical-green","description":"Không gian nhiệt đới xanh mát","groom":"Võ Văn AL","bride":"Bùi Thị AM","date":"18.07.2027"},
    {"id":"thien-nhien_005","name":"Mẫu Enchanted Forest","category":"Thiên Nhiên","color":"enchanted-moss","description":"Khu rừng phép thuật huyền bí","groom":"Hoàng Văn AT","bride":"Phạm Thị AU","date":"25.11.2027"},
    {"id":"thien-nhien_006","name":"Mẫu Sunset Hoàng Hôn","category":"Thiên Nhiên","color":"sunset-orange","description":"Sắc màu hoàng hôn rực rỡ","groom":"Đặng Quốc AX","bride":"Lý Hồng AY","date":"15.01.2028"},
    {"id":"thien-nhien_007","name":"Mẫu Sakura Anh Đào","category":"Thiên Nhiên","color":"sakura-pink","description":"Mùa hoa anh đào Nhật Bản","groom":"Hoàng Minh BD","bride":"Phạm Thu BE","date":"25.04.2028"},
    {"id":"thien-nhien_008","name":"Mẫu Autumn Mùa Thu","category":"Thiên Nhiên","color":"autumn-burgundy","description":"Sắc màu mùa thu lãng mạn","groom":"Đặng Văn BH","bride":"Lý Thị BI","date":"05.06.2028"},
    {"id":"thien-nhien_009","name":"Mẫu Spring Mùa Xuân","category":"Thiên Nhiên","color":"spring-green","description":"Tươi mới như mùa xuân","groom":"Phạm Thanh BJ","bride":"Nguyễn Thị BK","date":"18.07.2028"},
    {"id":"thien-nhien_010","name":"Mẫu Summer Mùa Hè","category":"Thiên Nhiên","color":"summer-yellow","description":"Nắng hè rực rỡ","groom":"Hoàng Văn BN","bride":"Phạm Thị BO","date":"30.09.2028"},
    {"id":"co-dien_001","name":"Mẫu Vintage Cổ Điển","category":"Cổ Điển","color":"vintage-brown","description":"Phong cách vintage với tông màu nâu ấm","groom":"Đặng Văn I","bride":"Lý Thị K","date":"10.05.2026"},
    {"id":"co-dien_002","name":"Mẫu Classic Kinh Điển","category":"Cổ Điển","color":"classic-ivory","description":"Thiết kế kinh điển vượt thời gian","groom":"Đặng Văn AD","bride":"Lý Thị AE","date":"14.03.2027"},
    {"id":"co-dien_003","name":"Mẫu Art Deco Nghệ Thuật","category":"Cổ Điển","color":"artdeco-gold","description":"Phong cách Art Deco thập niên 20","groom":"Trần Minh AR","bride":"Lê Thị AS","date":"12.10.2027"},
    {"id":"co-dien_004","name":"Mẫu Peony Mẫu Đơn","category":"Cổ Điển","color":"peony-blush","description":"Hoa mẫu đơn quý phái","groom":"Đặng Đình BR","bride":"Lý Thị BS","date":"25.11.2028"},
    {"id":"rustic_001","name":"Mẫu Rustic Mộc Mạc","category":"Rustic","color":"rustic-green","description":"Phong cách rustic gần gũi thiên nhiên","groom":"Phạm Văn L","bride":"Nguyễn Thị M","date":"05.06.2026"},
    {"id":"rustic_002","name":"Mẫu Country Đồng Quê","category":"Rustic","color":"country-wheat","description":"Phong cách đồng quê mộc mạc","groom":"Trần Văn AH","bride":"Lê Thị AI","date":"10.05.2027"},
    {"id":"bohemian_001","name":"Mẫu Bohemian Tự Do","category":"Bohemian","color":"boho-earth","description":"Phong cách boho tự do, phóng khoáng","groom":"Trần Văn N","bride":"Lê Thị O","date":"18.07.2026"},
    {"id":"toi-gian_001","name":"Mẫu Minimalist Tối Giản","category":"Tối Giản","color":"minimal-gray","description":"Thiết kế tối giản, thanh lịch","groom":"Hoàng Minh P","bride":"Phạm Thu Q","date":"22.08.2026"},
    {"id":"sang-trong_001","name":"Mẫu Luxury Sang Trọng","category":"Sang Trọng","color":"gold-black","description":"Sang trọng với vàng và đen","groom":"Võ Đình R","bride":"Bùi Ngọc S","date":"30.09.2026"},
    {"id":"sang-trong_002","name":"Mẫu Royal Hoàng Gia","category":"Sang Trọng","color":"royal-purple","description":"Phong cách hoàng gia quý phái","groom":"Hoàng Văn Z","bride":"Phạm Thị AA","date":"15.01.2027"},
    {"id":"sang-trong_003","name":"Mẫu Glamour Lộng Lẫy","category":"Sang Trọng","color":"glamour-gold","description":"Lộng lẫy với ánh kim lấp lánh","groom":"Hoàng Đình AJ","bride":"Phạm Ngọc AK","date":"05.06.2027"},
    {"id":"sang-trong_004","name":"Mẫu Champagne Thanh Lịch","category":"Sang Trọng","color":"champagne-gold","description":"Thanh lịch như rượu champagne","groom":"Phạm Văn AZ","bride":"Nguyễn Thị BA","date":"20.02.2028"},
    {"id":"sang-trong_005","name":"Mẫu Midnight Đêm Đen","category":"Sang Trọng","color":"midnight-black","description":"Bí ẩn và sang trọng","groom":"Võ Minh BF","bride":"Bùi Ngọc BG","date":"10.05.2028"},
    {"id":"bien_001","name":"Mẫu Beach Biển","category":"Biển","color":"beach-sand","description":"Tiệc cưới trên bãi biển lãng mạn","groom":"Phạm Văn V","bride":"Nguyễn Thị W","date":"25.11.2026"},
    {"id":"a-dong_001","name":"Mẫu Koi Cá Chép","category":"Á Đông","color":"koi-orange","description":"Cá chép hoa Nhật Bản","groom":"Phạm Văn CD","bride":"Nguyễn Thị CE","date":"10.05.2029"},
    {"id":"a-dong_002","name":"Mẫu Zen Thiền","category":"Á Đông","color":"zen-stone","description":"Tĩnh lặng như vườn thiền","groom":"Trần Minh CF","bride":"Lê Thị CG","date":"05.06.2029"},
    {"id":"a-dong_003","name":"Mẫu Hanbok Hàn Quốc","category":"Á Đông","color":"hanbok-pink","description":"Phong cách Hàn Quốc","groom":"Hoàng Văn CH","bride":"Phạm Thị CI","date":"18.07.2029"},
    {"id":"a-dong_004","name":"Mẫu Kimono Nhật Bản","category":"Á Đông","color":"kimono-red","description":"Đậm chất Nhật Bản","groom":"Võ Văn CJ","bride":"Bùi Thị CK","date":"22.08.2029"},
    {"id":"a-dong_005","name":"Mẫu Cheongsam Trung Hoa","category":"Á Đông","color":"cheongsam-red","description":"Váy sườn xám Trung Hoa","groom":"Đặng Văn CL","bride":"Lý Thị CM","date":"30.09.2029"},
    {"id":"quoc-te_001","name":"Mẫu Bollywood Ấn Độ","category":"Quốc Tế","color":"bollywood-gold","description":"Sặc sỡ phong cách Ấn Độ","groom":"Phạm Thanh CN","bride":"Nguyễn Thị CO","date":"12.10.2029"},
    {"id":"quoc-te_002","name":"Mẫu European Châu Âu","category":"Quốc Tế","color":"european-cream","description":"Như đám cưới châu Âu","groom":"Trần Văn CP","bride":"Lê Thị CQ","date":"25.11.2029"},
    {"id":"quoc-te_003","name":"Mẫu Greek Hy Lạp","category":"Quốc Tế","color":"greek-blue","description":"Santorini Hy Lạp","groom":"Hoàng Minh CR","bride":"Phạm Thu CS","date":"08.12.2029"},
    {"id":"quoc-te_004","name":"Mẫu Tropical Bali","category":"Quốc Tế","color":"bali-wood","description":"Đám cưới ở Bali","groom":"Võ Minh CT","bride":"Bùi Ngọc CU","date":"15.01.2030"},
    {"id":"fantasy_001","name":"Mẫu Disney Công Chúa","category":"Fantasy","color":"disney-magic","description":"Như trong phim Disney","groom":"Đặng Đình CV","bride":"Lý Thị CW","date":"20.02.2030"},
    {"id":"hot-001","name":"Mẫu Premium Red Gold","category":"HOT","color":"red-gold","description":"Mẫu HOT cao cấp - Sang trọng với đỏ và vàng","groom":"Nguyễn Văn A","bride":"Trần Thị B","date":"15.01.2026"},
    {"id":"hot-002","name":"Mẫu Premium Vàng Đen","category":"HOT","color":"gold-black","description":"Sang trọng với vàng và đen","groom":"Nguyễn Văn A","bride":"Trần Thị B","date":"01.01.2027"}
  ]
}

let allTemplates = [];
let filteredTemplates = [];

// Icon mapping for categories
const categoryIcons = {
    'Truyền Thống': '🏮',
    'Hiện Đại': '🏙️',
    'Lãng Mạn': '💕',
    'Thiên Nhiên': '🌿',
    'Sang Trọng': '👑',
    'Cổ Điển': '🏛️',
    'Rustic': '🌾',
    'Bohemian': '🌻',
    'Tối Giản': '⚪',
    'Biển': '🏖️',
    'Á Đông': '🏯',
    'Quốc Tế': '🌍',
    'Fantasy': '🏰',
    'HOT': '🔥'
};

// Color mapping for template previews
const colorGradients = {
    'red-gold': 'linear-gradient(135deg, #8B1538, #D4AF37)',
    'white-silver': 'linear-gradient(135deg, #FFFFFF, #C0C0C0)',
    'pink-rose': 'linear-gradient(135deg, #FFB6C1, #FF69B4)',
    'blue-ocean': 'linear-gradient(135deg, #0077BE, #00BFFF)',
    'vintage-brown': 'linear-gradient(135deg, #8B4513, #D2691E)',
    'rustic-green': 'linear-gradient(135deg, #556B2F, #8FBC8F)',
    'boho-earth': 'linear-gradient(135deg, #D2691E, #DEB887)',
    'minimal-gray': 'linear-gradient(135deg, #808080, #D3D3D3)',
    'gold-black': 'linear-gradient(135deg, #FFD700, #000000)',
    'garden-floral': 'linear-gradient(135deg, #FF69B4, #FFB6C1)',
    'beach-sand': 'linear-gradient(135deg, #F4A460, #DEB887)',
    'forest-green': 'linear-gradient(135deg, #228B22, #32CD32)',
    'royal-purple': 'linear-gradient(135deg, #800080, #9370DB)',
    'pastel-rainbow': 'linear-gradient(135deg, #FFB6C1, #B0E0E6)',
    'classic-ivory': 'linear-gradient(135deg, #FFFFF0, #F5F5DC)',
    'modern-white': 'linear-gradient(135deg, #F8F8FF, #FFFFFF)',
    'country-wheat': 'linear-gradient(135deg, #F5DEB3, #DEB887)',
    'glamour-gold': 'linear-gradient(135deg, #FFD700, #FFA500)',
    'tropical-green': 'linear-gradient(135deg, #008080, #20B2AA)',
    'fairytale-pink': 'linear-gradient(135deg, #FFC0CB, #FF69B4)',
    'industrial-gray': 'linear-gradient(135deg, #696969, #A9A9A9)',
    'artdeco-gold': 'linear-gradient(135deg, #B8860B, #FFD700)',
    'enchanted-moss': 'linear-gradient(135deg, #4B5320, #6B8E23)',
    'celestial-navy': 'linear-gradient(135deg, #000080, #4169E1)',
    'sunset-orange': 'linear-gradient(135deg, #FF4500, #FFA500)',
    'champagne-gold': 'linear-gradient(135deg, #F7E7CE, #D4AF37)',
    'lavender-purple': 'linear-gradient(135deg, #E6E6FA, #9370DB)',
    'sakura-pink': 'linear-gradient(135deg, #FFB7C5, #FF69B4)',
    'midnight-black': 'linear-gradient(135deg, #191970, #000000)',
    'autumn-burgundy': 'linear-gradient(135deg, #800020, #A52A2A)',
    'spring-green': 'linear-gradient(135deg, #00FF7F, #90EE90)',
    'winter-ice': 'linear-gradient(135deg, #F0F8FF, #B0E0E6)',
    'summer-yellow': 'linear-gradient(135deg, #FFD700, #FFFF00)',
    'rose-red': 'linear-gradient(135deg, #DC143C, #FF0000)',
    'peony-blush': 'linear-gradient(135deg, #FFC0CB, #FFB6C1)',
    'lotus-pink': 'linear-gradient(135deg, #FF69B4, #FF1493)',
    'bamboo-green': 'linear-gradient(135deg, #006400, #228B22)',
    'aodai-red': 'linear-gradient(135deg, #DC143C, #8B0000)',
    'dragon-gold': 'linear-gradient(135deg, #FFD700, #DC143C)',
    'phoenix-crimson': 'linear-gradient(135deg, #DC143C, #FF4500)',
    'koi-orange': 'linear-gradient(135deg, #FF4500, #FFA500)',
    'zen-stone': 'linear-gradient(135deg, #808080, #696969)',
    'hanbok-pink': 'linear-gradient(135deg, #FFB6C1, #FF69B4)',
    'kimono-red': 'linear-gradient(135deg, #DC143C, #8B0000)',
    'cheongsam-red': 'linear-gradient(135deg, #DC143C, #FF0000)',
    'bollywood-gold': 'linear-gradient(135deg, #FFD700, #FF6347)',
    'european-cream': 'linear-gradient(135deg, #FFFDD0, #F5F5DC)',
    'greek-blue': 'linear-gradient(135deg, #0000CD, #4169E1)',
    'bali-wood': 'linear-gradient(135deg, #8B4513, #A0522D)',
    'disney-magic': 'linear-gradient(135deg, #9370DB, #FF69B4)'
};

// Load templates from embedded data
function loadTemplates() {
    const grid = document.getElementById('templatesGrid');
    grid.innerHTML = '<div class="loading"><i class="fas fa-spinner"></i> Đang tải mẫu thiệp...</div>';
    
    // Use embedded data instead of fetch (fixes CORS issue)
    allTemplates = templatesData.templates;
    filteredTemplates = allTemplates;
    renderTemplates();
}

// Render templates to grid
function renderTemplates() {
    const grid = document.getElementById('templatesGrid');
    const countSpan = document.getElementById('count');
    
    if (filteredTemplates.length === 0) {
        grid.innerHTML = '<div class="no-results"><i class="fas fa-search"></i><p>Không tìm thấy mẫu thiệp nào phù hợp.</p></div>';
        countSpan.textContent = '0';
        return;
    }
    
    countSpan.textContent = filteredTemplates.length;
    
    grid.innerHTML = filteredTemplates.map((template, index) => {
        // Map template ID to image file (first 9 templates have images)
        // New ID format: truyen-thong_001, hien-dai_001, etc.
        const imageMap = {
            'truyen-thong_001': 'Screenshot 2026-07-20 111123.png',
            'hien-dai_001': 'Screenshot 2026-07-20 111243.png',
            'lang-man_001': 'Screenshot 2026-07-20 111252.png',
            'thien-nhien_001': 'Screenshot 2026-07-20 111304.png',
            'co-dien_001': 'Screenshot 2026-07-20 111317.png',
            'rustic_001': 'Screenshot 2026-07-20 111331.png',
            'bohemian_001': 'Screenshot 2026-07-20 111351.png',
            'toi-gian_001': 'Screenshot 2026-07-20 111402.png',
            'sang-trong_001': 'Screenshot 2026-07-20 111454.png'
        };
        const imageName = imageMap[template.id];
        
        // Handle HOT templates link - hot-001 -> HOT/Premium/, hot-002 -> HOT/Premium_1/
        // Handle regular templates link - category/mau-XXX (e.g., truyen-thong/mau-001, hien-dai/mau-002)
        let templateLink;
        if (template.id.startsWith('hot-')) {
            const hotNum = template.id.split('-')[1];  // "001" or "002"
            if (hotNum === '001') {
                templateLink = 'HOT/Premium/index.html';
            } else {
                templateLink = `HOT/Premium_${parseInt(hotNum) - 1}/index.html`;  // hot-002 -> Premium_1
            }
        } else {
            // New ID format: category_XXX (e.g., truyen-thong_001, hien-dai_002)
            // Extract category and number from ID
            const parts = template.id.split('_');  // ["truyen-thong", "001"]
            const category = parts[0];
            const templateNum = parts[1];
            templateLink = `${category}/${category}-${templateNum}/index.html`;
        }
        
        return `
        <div class="template-item">
            <div class="template-item-preview">
                <div class="phone-mockup">
                    ${imageName ? `<img src="img/${imageName}" alt="${template.name}" style="position:absolute;width:100%;height:100%;object-fit:cover;z-index:0;">` : ''}
                    <div class="screen ${template.color}" style="position:relative;z-index:1;">
                        <div class="card-header">
                            <span class="label">THIỆP MỜI</span>
                        </div>
                        <div class="card-content">
                            <div class="names">
                                <span class="groom">${template.groom}</span>
                                <span class="and">&</span>
                                <span class="bride">${template.bride}</span>
                            </div>
                            <div class="date">${template.date}</div>
                        </div>
                    </div>
                </div>
            </div>
            <h3 class="template-item-name">${template.name}</h3>
            <p class="template-item-desc">${template.description}</p>
            <div style="text-align: center; margin-top: 10px;">
                <a href="${templateLink}" class="btn-view-template" style="display: inline-block; padding: 8px 20px; background: #8B1538; color: white; text-decoration: none; border-radius: 20px; font-size: 14px; cursor: pointer;">
                    <i class="fas fa-eye"></i> Xem Mẫu Đầy Đủ
                </a>
            </div>
        </div>
    `;
    }).join('');
}

// Select template and redirect to individual template file
function selectTemplate(templateId) {
    const template = allTemplates.find(t => t.id === templateId);
    if (template) {
        // Handle HOT templates - hot-001 -> HOT/Premium/, hot-002 -> HOT/Premium_1/
        if (template.id.startsWith('hot-')) {
            const hotNum = template.id.split('-')[1];  // "001" or "002"
            if (hotNum === '001') {
                window.location.href = 'HOT/Premium/index.html';
            } else {
                window.location.href = `HOT/Premium_${parseInt(hotNum) - 1}/index.html`;  // hot-002 -> Premium_1
            }
        } else {
            // New ID format: category_XXX (e.g., truyen-thong_001, hien-dai_002)
            // Extract category and number from ID
            const parts = templateId.split('_');  // ["truyen-thong", "001"]
            const category = parts[0];
            const templateNum = parts[1];
            window.location.href = `${category}/${category}-${templateNum}/index.html`;
        }
    }
}

// Filter by category
function filterByCategory(category) {
    if (category === 'all') {
        filteredTemplates = allTemplates;
    } else {
        filteredTemplates = allTemplates.filter(t => t.category === category);
    }
    renderTemplates();
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === category);
    });
}

// Search templates
function searchTemplates(query) {
    const lowerQuery = query.toLowerCase().trim();
    
    if (!lowerQuery) {
        filteredTemplates = allTemplates;
    } else {
        filteredTemplates = allTemplates.filter(t => 
            t.name.toLowerCase().includes(lowerQuery) ||
            t.description.toLowerCase().includes(lowerQuery) ||
            t.category.toLowerCase().includes(lowerQuery) ||
            t.groom.toLowerCase().includes(lowerQuery) ||
            t.bride.toLowerCase().includes(lowerQuery)
        );
    }
    
    renderTemplates();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadTemplates();
    
    // Category filter click handlers
    document.getElementById('categoryFilter').addEventListener('click', (e) => {
        if (e.target.classList.contains('filter-btn')) {
            filterByCategory(e.target.dataset.category);
        }
    });
    
    // Search input handler
    document.getElementById('searchInput').addEventListener('input', (e) => {
        searchTemplates(e.target.value);
    });
    
    // Fix: Ensure scroll starts at beginning on mobile
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter && window.innerWidth <= 480) {
        // Force scroll to start immediately
        categoryFilter.scrollLeft = 0;
        
        setTimeout(() => {
            categoryFilter.scrollLeft = 0;
            categoryFilter.scrollTo({ left: 0, behavior: 'auto' });
        }, 0);
        
        // Also try after images load
        setTimeout(() => {
            categoryFilter.scrollLeft = 0;
        }, 100);
    }
});

// Console info
console.log('%c💌 50 MẪU THIỆP CƯỚI THỊNH HÀNH 💌', 'color: #8B1538; font-size: 24px; font-weight: bold;');
console.log('%cKim Ngọc Wedding Invitation', 'color: #333; font-size: 16px;');