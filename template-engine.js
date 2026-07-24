// Template Engine - Renders 50 unique wedding invitation themes
const urlParams = new URLSearchParams(window.location.search);
const templateId = urlParams.get('template') || 'mau-001';
const data = templateData[templateId];

if (!data) {
    document.body.innerHTML = '<h1>Template not found!</h1>';
    throw new Error('Template not found: ' + templateId);
}

// Theme configurations with unique styles for each
const themes = {
  'traditional-red': {
    primary: '#8B1538', secondary: '#D4AF37', bg: '#FFF5F8',
    font: "'Playfair Display', 'Great Vibes'", layout: 'traditional',
    headerBg: 'linear-gradient(135deg, #8B1538, #6B0F2A)',
    cardBg: '#fff', radius: '20px', shadow: '0 10px 40px rgba(139,21,56,0.2)'
  },
  'modern-white': {
    primary: '#333333', secondary: '#C0C0C0', bg: '#f8f9fa',
    font: "'Montserrat', 'Cinzel'", layout: 'modern',
    headerBg: 'linear-gradient(135deg, #fff, #e8e8e8)',
    cardBg: '#fff', radius: '10px', shadow: '0 5px 30px rgba(0,0,0,0.08)'
  },
  'romantic-pink': {
    primary: '#FF69B4', secondary: '#FFB6C1', bg: 'linear-gradient(180deg, #FFF5F8, #FFE4E9)',
    font: "'Dancing Script', 'Nunito'", layout: 'romantic',
    headerBg: 'linear-gradient(135deg, #FFB6C1, #FF69B4)',
    cardBg: '#fff', radius: '30px', shadow: '0 10px 40px rgba(255,105,180,0.2)'
  },
  'beach-blue': {
    primary: '#0077BE', secondary: '#00BFFF', bg: 'linear-gradient(180deg, #E0F7FA, #B2EBF2)',
    font: "'Pacifico', 'Quicksand'", layout: 'beach',
    headerBg: 'linear-gradient(135deg, #0077BE, #00BFFF)',
    cardBg: '#fff', radius: '25px', shadow: '0 10px 40px rgba(0,119,190,0.2)'
  },
  'vintage-brown': {
    primary: '#8B4513', secondary: '#D2691E', bg: '#FDF5E6',
    font: "'Georgia', 'Times New Roman'", layout: 'vintage',
    headerBg: 'linear-gradient(135deg, #8B4513, #D2691E)',
    cardBg: '#FFF8DC', radius: '5px', shadow: '0 5px 20px rgba(139,69,19,0.2)'
  },
  'rustic-green': {
    primary: '#556B2F', secondary: '#8FBC8F', bg: '#F5F5DC',
    font: "'Courier New', 'Georgia'", layout: 'rustic',
    headerBg: 'linear-gradient(135deg, #556B2F, #8FBC8F)',
    cardBg: '#FAFAD2', radius: '15px', shadow: '0 5px 25px rgba(85,107,47,0.2)'
  },
  'bohemian': {
    primary: '#D2691E', secondary: '#DEB887', bg: 'linear-gradient(180deg, #FFF8DC, #FFEBCD)',
    font: "'Brush Script MT', 'Arial'", layout: 'bohemian',
    headerBg: 'linear-gradient(135deg, #D2691E, #DEB887)',
    cardBg: '#fff', radius: '50% 50% 0 0', shadow: '0 10px 30px rgba(210,105,30,0.2)'
  },
  'minimalist': {
    primary: '#000', secondary: '#808080', bg: '#fff',
    font: "'Helvetica Neue', 'Arial'", layout: 'minimal',
    headerBg: '#fff',
    cardBg: '#f8f8f8', radius: '0', shadow: 'none'
  },
  'luxury-gold': {
    primary: '#FFD700', secondary: '#000', bg: '#0a0a0a',
    font: "'Times New Roman', 'Georgia'", layout: 'luxury',
    headerBg: 'linear-gradient(135deg, #FFD700, #B8860B)',
    cardBg: '#1a1a1a', radius: '10px', shadow: '0 10px 40px rgba(255,215,0,0.2)'
  },
  'garden': {
    primary: '#FF69B4', secondary: '#32CD32', bg: 'linear-gradient(180deg, #FFB6C1, #98FB98)',
    font: "'Comic Sans MS', 'Arial'", layout: 'garden',
    headerBg: 'linear-gradient(135deg, #FF69B4, #32CD32)',
    cardBg: '#fff', radius: '25px', shadow: '0 10px 30px rgba(255,105,180,0.3)'
  },
  'beach-sand':{primary:'#F4A460',secondary:'#DEB887',bg:'#FFF8DC',font:"'Verdana', 'Arial'",layout:'beach',headerBg:'linear-gradient(135deg, #F4A460, #DEB887)',cardBg:'#fff',radius:'20px',shadow:'0 5px 25px rgba(244,164,96,0.2)'},
  'forest':{primary:'#228B22',secondary:'#32CD32',bg:'#F0FFF0',font:"'Georgia', 'Times'",layout:'forest',headerBg:'linear-gradient(135deg, #228B22, #32CD32)',cardBg:'#fff',radius:'15px',shadow:'0 10px 30px rgba(34,139,34,0.2)'},
  'royal':{primary:'#800080',secondary:'#9370DB',bg:'#F8F0FF',font:"'Times New Roman', 'Georgia'",layout:'royal',headerBg:'linear-gradient(135deg, #800080, #9370DB)',cardBg:'#fff',radius:'10px',shadow:'0 10px 40px rgba(128,0,128,0.2)'},
  'pastel':{primary:'#FFB6C1',secondary:'#B0E0E6',bg:'#FFF5EE',font:"'Arial Rounded MT Bold', 'Arial'",layout:'pastel',headerBg:'linear-gradient(135deg, #FFB6C1, #B0E0E6)',cardBg:'#fff',radius:'30px',shadow:'0 5px 20px rgba(255,182,193,0.3)'},
  'classic':{primary:'#4B0082',secondary:'#483D8B',bg:'#F5F5F5',font:"'Georgia', 'Times'",layout:'classic',headerBg:'linear-gradient(135deg, #4B0082, #483D8B)',cardBg:'#fff',radius:'5px',shadow:'0 5px 25px rgba(75,0,132,0.2)'},
  'modern':{primary:'#2C3E50',secondary:'#3498DB',bg:'#ECF0F1',font:"'Roboto', 'Open Sans'",layout:'modern',headerBg:'linear-gradient(135deg, #2C3E50, #3498DB)',cardBg:'#fff',radius:'15px',shadow:'0 5px 20px rgba(44,62,80,0.2)'},
  'country':{primary:'#8B7355',secondary:'#DEB887',bg:'#FAF0E6',font:"'Courier New', 'Georgia'",layout:'country',headerBg:'linear-gradient(135deg, #8B7355, #DEB887)',cardBg:'#fff',radius:'10px',shadow:'0 5px 25px rgba(139,115,85,0.2)'},
  'glamour':{primary:'#FFD700',secondary:'#FFA500',bg:'#1a1a1a',font:"'Arial Black', 'Arial'",layout:'glamour',headerBg:'linear-gradient(135deg, #FFD700, #FFA500)',cardBg:'#2a2a2a',radius:'20px',shadow:'0 10px 40px rgba(255,215,0,0.3)'},
  'tropical':{primary:'#008080',secondary:'#20B2AA',bg:'#E0FFFF',font:"'Trebuchet MS', 'Arial'",layout:'tropical',headerBg:'linear-gradient(135deg, #008080, #20B2AA)',cardBg:'#fff',radius:'25px',shadow:'0 10px 30px rgba(0,128,128,0.2)'},
  'fairytale':{primary:'#FFC0CB',secondary:'#FF69B4',bg:'#FFF0F5',font:"'Comic Sans MS', 'Arial'",layout:'fairytale',headerBg:'linear-gradient(135deg, #FFC0CB, #FF69B4)',cardBg:'#fff',radius:'30px',shadow:'0 10px 40px rgba(255,192,203,0.3)'},
  'industrial':{primary:'#696969',secondary:'#A9A9A9',bg:'#2F4F4F',font:"'Impact', 'Arial'",layout:'industrial',headerBg:'linear-gradient(135deg, #696969, #A9A9A9)',cardBg:'#3a3a3a',radius:'5px',shadow:'0 5px 20px rgba(105,105,105,0.3)'},
  'artdeco':{primary:'#B8860B',secondary:'#FFD700',bg:'#FFFACD',font:"'Times New Roman', 'Georgia'",layout:'artdeco',headerBg:'linear-gradient(135deg, #B8860B, #FFD700)',cardBg:'#fff',radius:'10px',shadow:'0 5px 25px rgba(184,134,11,0.2)'},
  'enchanted':{primary:'#4B5320',secondary:'#6B8E23',bg:'#F0FFF0',font:"'Georgia', 'Times'",layout:'enchanted',headerBg:'linear-gradient(135deg, #4B5320, #6B8E23)',cardBg:'#fff',radius:'25px',shadow:'0 10px 30px rgba(75,83,32,0.2)'},
  'celestial':{primary:'#000080',secondary:'#4169E1',bg:'#F0F8FF',font:"'Verdana', 'Arial'",layout:'celestial',headerBg:'linear-gradient(135deg, #000080, #4169E1)',cardBg:'#fff',radius:'20px',shadow:'0 10px 40px rgba(0,0,128,0.2)'},
  'sunset':{primary:'#FF4500',secondary:'#FFA500',bg:'#FFF5EE',font:"'Arial Black', 'Arial'",layout:'sunset',headerBg:'linear-gradient(135deg, #FF4500, #FFA500)',cardBg:'#fff',radius:'25px',shadow:'0 10px 30px rgba(255,69,0,0.2)'},
  'champagne':{primary:'#F7E7CE',secondary:'#D4AF37',bg:'#FFF8DC',font:"'Georgia', 'Times'",layout:'champagne',headerBg:'linear-gradient(135deg, #F7E7CE, #D4AF37)',cardBg:'#fff',radius:'15px',shadow:'0 5px 25px rgba(247,231,206,0.3)'},
  'lavender':{primary:'#E6E6FA',secondary:'#9370DB',bg:'#F8F0FF',font:"'Comic Sans MS', 'Arial'",layout:'lavender',headerBg:'linear-gradient(135deg, #E6E6FA, #9370DB)',cardBg:'#fff',radius:'30px',shadow:'0 10px 30px rgba(230,230,250,0.3)'},
  'sakura':{primary:'#FFB7C5',secondary:'#FF69B4',bg:'#FFF0F5',font:"'Arial Rounded MT Bold', 'Arial'",layout:'sakura',headerBg:'linear-gradient(135deg, #FFB7C5, #FF69B4)',cardBg:'#fff',radius:'25px',shadow:'0 10px 40px rgba(255,183,197,0.3)'},
  'midnight':{primary:'#191970',secondary:'#000',bg:'#0a0a0a',font:"'Times New Roman', 'Georgia'",layout:'midnight',headerBg:'linear-gradient(135deg, #191970, #000)',cardBg:'#1a1a1a',radius:'10px',shadow:'0 10px 40px rgba(25,25,112,0.3)'},
  'autumn':{primary:'#800020',secondary:'#A52A2A',bg:'#FFF8DC',font:"'Georgia', 'Times'",layout:'autumn',headerBg:'linear-gradient(135deg, #800020, #A52A2A)',cardBg:'#fff',radius:'15px',shadow:'0 5px 25px rgba(128,0,32,0.2)'},
  'spring':{primary:'#00FF7F',secondary:'#90EE90',bg:'#F0FFF0',font:"'Verdana', 'Arial'",layout:'spring',headerBg:'linear-gradient(135deg, #00FF7F, #90EE90)',cardBg:'#fff',radius:'25px',shadow:'0 10px 30px rgba(0,255,127,0.2)'},
  'winter':{primary:'#F0F8FF',secondary:'#B0E0E6',bg:'#F8F8FF',font:"'Arial', 'Helvetica'",layout:'winter',headerBg:'linear-gradient(135deg, #F0F8FF, #B0E0E6)',cardBg:'#fff',radius:'20px',shadow:'0 5px 25px rgba(240,248,255,0.3)'},
  'summer':{primary:'#FFD700',secondary:'#FFFF00',bg:'#FFFACD',font:"'Comic Sans MS', 'Arial'",layout:'summer',headerBg:'linear-gradient(135deg, #FFD700, #FFFF00)',cardBg:'#fff',radius:'25px',shadow:'0 10px 30px rgba(255,215,0,0.2)'},
  'rose':{primary:'#DC143C',secondary:'#FF0000',bg:'#FFF0F5',font:"'Georgia', 'Times'",layout:'rose',headerBg:'linear-gradient(135deg, #DC143C, #FF0000)',cardBg:'#fff',radius:'30px',shadow:'0 10px 40px rgba(220,20,60,0.2)'},
  'peony':{primary:'#FFC0CB',secondary:'#FFB6C1',bg:'#FFF5EE',font:"'Arial Rounded MT Bold', 'Arial'",layout:'peony',headerBg:'linear-gradient(135deg, #FFC0CB, #FFB6C1)',cardBg:'#fff',radius:'30px',shadow:'0 10px 30px rgba(255,192,203,0.2)'},
  'lotus':{primary:'#FF69B4',secondary:'#FF1493',bg:'#FFF0F5',font:"'Georgia', 'Times'",layout:'lotus',headerBg:'linear-gradient(135deg, #FF69B4, #FF1493)',cardBg:'#fff',radius:'25px',shadow:'0 10px 40px rgba(255,105,180,0.2)'},
  'bamboo':{primary:'#006400',secondary:'#228B22',bg:'#F0FFF0',font:"'Courier New', 'Georgia'",layout:'bamboo',headerBg:'linear-gradient(135deg, #006400, #228B22)',cardBg:'#fff',radius:'15px',shadow:'0 5px 25px rgba(0,100,0,0.2)'},
  'aodai':{primary:'#DC143C',secondary:'#8B0000',bg:'#FFF5F8',font:"'Times New Roman', 'Georgia'",layout:'aodai',headerBg:'linear-gradient(135deg, #DC143C, #8B0000)',cardBg:'#fff',radius:'20px',shadow:'0 10px 30px rgba(220,20,60,0.2)'},
  'dragon':{primary:'#FFD700',secondary:'#DC143C',bg:'#FFF8DC',font:"'Impact', 'Arial Black'",layout:'dragon',headerBg:'linear-gradient(135deg, #FFD700, #DC143C)',cardBg:'#fff',radius:'10px',shadow:'0 10px 40px rgba(255,215,0,0.3)'},
  'phoenix':{primary:'#DC143C',secondary:'#FF4500',bg:'#FFF0F5',font:"'Arial Black', 'Arial'",layout:'phoenix',headerBg:'linear-gradient(135deg, #DC143C, #FF4500)',cardBg:'#fff',radius:'20px',shadow:'0 10px 40px rgba(220,20,60,0.2)'},
  'koi':{primary:'#FF4500',secondary:'#FFA500',bg:'#FFF8DC',font:"'Verdana', 'Arial'",layout:'koi',headerBg:'linear-gradient(135deg, #FF4500, #FFA500)',cardBg:'#fff',radius:'25px',shadow:'0 10px 30px rgba(255,69,0,0.2)'},
  'zen':{primary:'#808080',secondary:'#696969',bg:'#F5F5F5',font:"'Georgia', 'Times'",layout:'zen',headerBg:'linear-gradient(135deg, #808080, #696969)',cardBg:'#fff',radius:'10px',shadow:'0 5px 25px rgba(128,128,128,0.2)'},
  'hanbok':{primary:'#FFB6C1',secondary:'#FF69B4',bg:'#FFF0F5',font:"'Comic Sans MS', 'Arial'",layout:'hanbok',headerBg:'linear-gradient(135deg, #FFB6C1, #FF69B4)',cardBg:'#fff',radius:'25px',shadow:'0 10px 30px rgba(255,182,193,0.2)'},
  'kimono':{primary:'#DC143C',secondary:'#8B0000',bg:'#FFF5F8',font:"'Times New Roman', 'Georgia'",layout:'kimono',headerBg:'linear-gradient(135deg, #DC143C, #8B0000)',cardBg:'#fff',radius:'20px',shadow:'0 10px 40px rgba(220,20,60,0.2)'},
  'cheongsam':{primary:'#DC143C',secondary:'#FF0000',bg:'#FFF0F5',font:"'Arial Black', 'Arial'",layout:'cheongsam',headerBg:'linear-gradient(135deg, #DC143C, #FF0000)',cardBg:'#fff',radius:'15px',shadow:'0 10px 30px rgba(220,20,60,0.2)'},
  'bollywood':{primary:'#FFD700',secondary:'#FF6347',bg:'#FFF8DC',font:"'Impact', 'Arial Black'",layout:'bollywood',headerBg:'linear-gradient(135deg, #FFD700, #FF6347)',cardBg:'#fff',radius:'20px',shadow:'0 10px 40px rgba(255,215,0,0.3)'},
  'european':{primary:'#FFFDD0',secondary:'#F5F5DC',bg:'#F8F8FF',font:"'Georgia', 'Times'",layout:'european',headerBg:'linear-gradient(135deg, #FFFDD0, #F5F5DC)',cardBg:'#fff',radius:'10px',shadow:'0 5px 25px rgba(255,253,208,0.2)'},
  'greek':{primary:'#0000CD',secondary:'#4169E1',bg:'#F0F8FF',font:"'Verdana', 'Arial'",layout:'greek',headerBg:'linear-gradient(135deg, #0000CD, #4169E1)',cardBg:'#fff',radius:'20px',shadow:'0 10px 40px rgba(0,0,205,0.2)'},
  'bali':{primary:'#8B4513',secondary:'#A0522D',bg:'#FAF0E6',font:"'Trebuchet MS', 'Arial'",layout:'bali',headerBg:'linear-gradient(135deg, #8B4513, #A0522D)',cardBg:'#fff',radius:'25px',shadow:'0 10px 30px rgba(139,69,19,0.2)'},
  'disney':{primary:'#9370DB',secondary:'#FF69B4',bg:'#FFF0F5',font:"'Comic Sans MS', 'Arial'",layout:'disney',headerBg:'linear-gradient(135deg, #9370DB, #FF69B4)',cardBg:'#fff',radius:'30px',shadow:'0 10px 40px rgba(147,112,219,0.3)'}
};

const theme = themes[data.theme];

// Generate CSS
const style = document.createElement('style');
style.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Great+Vibes&family=Dancing+Script:wght@400;700&family=Montserrat:wght@300;400;600&family=Cinzel:wght@400;700&family=Pacifico&family=Quicksand:wght@400;600&family=Brush+Script+MT&family=Comic+Sans+MS&family=Arial+Rounded+MT+Bold&family=Impact&family=Arial+Black&display=swap');
  
  *{margin:0;padding:0;box-sizing:border-box}
  body{font-family:${theme.font};background:${theme.bg};min-height:100vh}
  
  .header{background:${theme.headerBg};min-height:80vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:40px 20px;position:relative;overflow:hidden}
  .header-content{position:relative;z-index:1}
  .rings{font-size:60px;margin-bottom:20px;animation:pulse 2s infinite}
  @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}
  .label{color:rgba(255,255,255,0.8);font-size:14px;letter-spacing:3px;text-transform:uppercase;margin-bottom:10px}
  .names{font-size:64px;color:${theme.secondary};margin:20px 0}
  .date{background:${theme.secondary};color:${theme.primary};padding:15px 40px;border-radius:50px;display:inline-block;font-weight:600;font-size:18px}
  
  .container{max-width:800px;margin:0 auto;padding:60px 20px}
  .section-title{font-size:36px;text-align:center;color:${theme.primary};margin-bottom:50px}
  
  .couple{display:grid;grid-template-columns:1fr auto 1fr;gap:30px;align-items:center;margin-bottom:60px}
  .person{background:${theme.cardBg};border-radius:${theme.radius};padding:30px;text-align:center;box-shadow:${theme.shadow}}
  .person-emoji{font-size:80px;margin-bottom:15px}
  .person-name{font-size:28px;color:${theme.primary};margin-bottom:10px}
  .person-role{background:${theme.secondary};color:${theme.primary};padding:5px 20px;border-radius:15px;display:inline-block;margin-bottom:15px}
  .person-parents{font-size:14px;color:#666;line-height:1.8}
  .heart{font-size:50px;color:${theme.secondary}}
  
  .event{background:${theme.headerBg};color:#fff;border-radius:${theme.radius};padding:40px;text-align:center;margin-bottom:30px;box-shadow:${theme.shadow}}
  .event-icon{font-size:50px;margin-bottom:20px}
  .event-title{font-size:28px;margin-bottom:15px}
  .event-info{margin:10px 0}
  .btn{display:inline-block;margin-top:20px;padding:12px 30px;background:${theme.secondary};color:${theme.primary};border-radius:25px;text-decoration:none;font-weight:600}
  
  .gallery{display:grid;grid-template-columns:repeat(3,1fr);gap:15px;margin-bottom:40px}
  .gallery-item{aspect-ratio:1;background:${theme.headerBg};border-radius:${theme.radius};display:flex;align-items:center;justify-content:center;font-size:40px;cursor:pointer;transition:transform 0.3s}
  .gallery-item:hover{transform:scale(1.1)}
  .gallery-item:first-child{grid-row:span 2}
  
  .rsvp-form{background:${theme.cardBg};border-radius:${theme.radius};padding:40px;box-shadow:${theme.shadow};margin-bottom:40px}
  .form-group{margin-bottom:20px}
  .form-group label{display:block;color:${theme.primary};font-weight:600;margin-bottom:8px}
  .form-group input,.form-group select,.form-group textarea{width:100%;padding:15px;border:2px solid ${theme.secondary};border-radius:15px;font-size:14px}
  .form-group input:focus,.form-group select:focus,.form-group textarea:focus{outline:none;border-color:${theme.primary}}
  .btn-submit{width:100%;padding:18px;background:${theme.headerBg};color:#fff;border:none;border-radius:25px;font-size:16px;font-weight:600;cursor:pointer}
  
  .countdown{display:grid;grid-template-columns:repeat(4,1fr);gap:15px;margin-bottom:40px}
  .countdown-item{background:${theme.cardBg};border-radius:${theme.radius};padding:20px;text-align:center;box-shadow:${theme.shadow}}
  .countdown-num{font-size:36px;font-weight:700;color:${theme.primary};display:block}
  .countdown-label{font-size:12px;color:#888}
  
  .footer{background:${theme.headerBg};color:#fff;text-align:center;padding:60px 20px}
  .footer-heart{font-size:50px;margin-bottom:20px}
  .footer-thanks{font-size:18px;margin-bottom:20px}
  .footer-sig{font-size:48px;margin-bottom:30px}
  .share{display:flex;justify-content:center;gap:10px;flex-wrap:wrap}
  .share button{padding:12px 25px;border:none;border-radius:20px;font-size:14px;cursor:pointer}
  .btn-zalo{background:#0068FF;color:#fff}
  .btn-fb{background:#1877F2;color:#fff}
  .btn-copy{background:${theme.secondary};color:${theme.primary}}
  
  .music-btn{position:fixed;bottom:30px;right:30px;width:55px;height:55px;border-radius:50%;background:${theme.headerBg};border:none;cursor:pointer;z-index:1000;box-shadow:0 5px 20px rgba(0,0,0,0.3)}
  .music-btn i{color:#fff;font-size:22px}
  
  @media(max-width:768px){
    .couple{grid-template-columns:1fr}
    .names{font-size:40px}
    .gallery{grid-template-columns:repeat(2,1fr)}
    .gallery-item:first-child{grid-row:span 1}
    .countdown{grid-template-columns:repeat(2,1fr)}
  }
`;
document.head.appendChild(style);

// Generate HTML
document.title = `Thiệp Cưới - ${data.groom} & ${data.bride}`;
document.body.innerHTML = `
  <header class="header">
    <div class="header-content">
      <div class="rings">💍</div>
      <p class="label">Thiệp Mời Lễ Cưới</p>
      <h1 class="names">${data.groom} & ${data.bride}</h1>
      <p class="date">${data.date}</p>
    </div>
  </header>
  
  <div class="container">
    <h2 class="section-title">Cô Dâu & Chú Rể</h2>
    <div class="couple">
      <div class="person">
        <div class="person-emoji">🤵</div>
        <h3 class="person-name">${data.groom.toUpperCase()}</h3>
        <span class="person-role">Chú Rể</span>
        <p class="person-parents">Con ông: <strong>${data.groomParents[0]}</strong><br>Và bà: <strong>${data.groomParents[1]}</strong></p>
      </div>
      <div class="heart">❤️</div>
      <div class="person">
        <div class="person-emoji">👰</div>
        <h3 class="person-name">${data.bride.toUpperCase()}</h3>
        <span class="person-role">Cô Dâu</span>
        <p class="person-parents">Con ông: <strong>${data.brideParents[0]}</strong><br>Và bà: <strong>${data.brideParents[1]}</strong></p>
      </div>
    </div>
    
    <h2 class="section-title">Thông Tin Tiệc Cưới</h2>
    <div class="event">
      <div class="event-icon">🎉</div>
      <h3 class="event-title">Lễ Cưới Chính</h3>
      <p class="event-info">⏰ 10:30 - 14:00</p>
      <p class="event-info">📅 ${data.date}</p>
      <p class="event-info">📍 ${data.venue}</p>
      <a href="#" class="btn">📍 Chỉ Đường</a>
    </div>
    
    <h2 class="section-title">Khoảnh Khắc</h2>
    <div class="gallery">
      <div class="gallery-item">💕</div>
      <div class="gallery-item">💑</div>
      <div class="gallery-item">💍</div>
      <div class="gallery-item">🌹</div>
      <div class="gallery-item">💖</div>
    </div>
    
    <h2 class="section-title">Xác Nhận Tham Dự</h2>
    <form class="rsvp-form" id="rsvpForm">
      <div class="form-group">
        <label>Họ và tên</label>
        <input type="text" placeholder="Nhập họ tên" required>
      </div>
      <div class="form-group">
        <label>Số điện thoại</label>
        <input type="tel" placeholder="Nhập số điện thoại" required>
      </div>
      <div class="form-group">
        <label>Số người</label>
        <select>
          <option>1 người</option>
          <option>2 người</option>
          <option>3 người</option>
          <option>4 người</option>
        </select>
      </div>
      <div class="form-group">
        <label>Lời chúc</label>
        <textarea rows="3" placeholder="Viết lời chúc..."></textarea>
      </div>
      <button type="submit" class="btn-submit">💌 Gửi Xác Nhận</button>
    </form>
    
    <h2 class="section-title">Đếm Ngược</h2>
    <div class="countdown">
      <div class="countdown-item"><span class="countdown-num" id="days">00</span><span class="countdown-label">Ngày</span></div>
      <div class="countdown-item"><span class="countdown-num" id="hours">00</span><span class="countdown-label">Giờ</span></div>
      <div class="countdown-item"><span class="countdown-num" id="minutes">00</span><span class="countdown-label">Phút</span></div>
      <div class="countdown-item"><span class="countdown-num" id="seconds">00</span><span class="countdown-label">Giây</span></div>
    </div>
  </div>
  
  <footer class="footer">
    <div class="footer-heart">💕</div>
    <p class="footer-thanks">Trân trọng cảm ơn và kính mời!</p>
    <p class="footer-sig">${data.groom.split(' ').pop()} & ${data.bride.split(' ').pop()}</p>
    <div class="share">
      <button class="btn-zalo" onclick="shareToZalo()"><i class="fab fa-zalo"></i> Chia Sẻ</button>
      <button class="btn-fb" onclick="shareToFacebook()"><i class="fab fa-facebook"></i> Chia Sẻ</button>
      <button class="btn-copy" onclick="copyLink()"><i class="fas fa-link"></i> Copy Link</button>
    </div>
  </footer>
  
  <button class="music-btn" onclick="toggleMusic()"><i class="fas fa-music"></i></button>
  <audio id="weddingMusic" loop><source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg"></audio>
`;

// Countdown
const weddingDate = new Date(`${data.date.split('.')[2]}-${data.date.split('.')[1]}-${data.date.split('.')[0]}T10:30:00`);
function updateCountdown() {
    const now = new Date();
    const diff = weddingDate - now;
    if (diff <= 0) return;
    document.getElementById('days').textContent = Math.floor(diff / (1000*60*60*24));
    document.getElementById('hours').textContent = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
    document.getElementById('minutes').textContent = Math.floor((diff % (1000*60*60)) / (1000*60));
    document.getElementById('seconds').textContent = Math.floor((diff % (1000*60)) / 1000);
}
setInterval(updateCountdown, 1000);

// Music
let playing = false;
const audio = document.getElementById('weddingMusic');
function toggleMusic() { playing ? audio.pause() : audio.play(); playing = !playing; }

// Share
function shareToZalo() { window.open(`https://zalo.me/share?url=${encodeURIComponent(window.location.href)}`, '_blank'); }
function shareToFacebook() { window.open(`https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank'); }
function copyLink() { navigator.clipboard.writeText(window.location.href).then(() => alert('✓ Đã copy link!')); }

// Form
document.getElementById('rsvpForm').addEventListener('submit', e => {
    e.preventDefault();
    alert(`✓ Đã gửi xác nhận tham dự ${data.groom} & ${data.bride}!`);
    e.target.reset();
});

console.log(`Loaded template: ${templateId} - ${data.theme}`);
