# -*- coding: utf-8 -*-
import json
from datetime import datetime

# Đọc templates.json
with open('templates.json', 'r', encoding='utf-8') as f:
    templates_data = json.load(f)

templates = templates_data.get('templates', [])

# Color mappings
color_map = {
    'red-gold': {'bg': '#8B1538', 'primary': '#FFD700', 'text': '#FFF8F0'},
    'lotus-pink': {'bg': '#FFB6C1', 'primary': '#C71585', 'text': '#FFF0F5'},
    'bamboo-green': {'bg': '#2F4F2F', 'primary': '#8FBC8F', 'text': '#F0FFF0'},
    'aodai-red': {'bg': '#8B0000', 'primary': '#FFD700', 'text': '#FFF8F0'},
    'dragon-gold': {'bg': '#1a1a1a', 'primary': '#FFD700', 'text': '#FFF8F0'},
    'phoenix-crimson': {'bg': '#DC143C', 'primary': '#FFD700', 'text': '#FFF8F0'},
    'white-silver': {'bg': '#FFFFFF', 'primary': '#C0C0C0', 'text': '#333333'},
    'minimal-gray': {'bg': '#F5F5F5', 'primary': '#666666', 'text': '#333333'},
    'modern-white': {'bg': '#FFFFFF', 'primary': '#333333', 'text': '#666666'},
    'industrial-gray': {'bg': '#4a4a4a', 'primary': '#888888', 'text': '#FFFFFF'},
    'pink-rose': {'bg': '#FFF0F5', 'primary': '#C71585', 'text': '#8B1538'},
    'pastel-rainbow': {'bg': '#FFF5F8', 'primary': '#FFB6C1', 'text': '#666666'},
    'fairytale-pink': {'bg': '#FFE4E1', 'primary': '#DB7093', 'text': '#8B4789'},
    'celestial-navy': {'bg': '#1a1a2e', 'primary': '#FFD700', 'text': '#E0E0E0'},
    'lavender-purple': {'bg': '#E6E6FA', 'primary': '#9370DB', 'text': '#4B0082'},
    'winter-ice': {'bg': '#F0F8FF', 'primary': '#B0C4DE', 'text': '#4a5568'},
    'rose-red': {'bg': '#FFF5F7', 'primary': '#DC143C', 'text': '#8B1538'},
    'blue-ocean': {'bg': '#E0F7FA', 'primary': '#0288D1', 'text': '#01579B'},
    'garden-floral': {'bg': '#FFF8F0', 'primary': '#FF69B4', 'text': '#333333'},
    'forest-green': {'bg': '#1a2f1a', 'primary': '#228B22', 'text': '#F0FFF0'},
    'tropical-green': {'bg': '#E8F5E9', 'primary': '#2E7D32', 'text': '#1B5E20'},
    'enchanted-moss': {'bg': '#2d3a2d', 'primary': '#4CAF50', 'text': '#E8F5E9'},
    'sunset-orange': {'bg': '#FFF3E0', 'primary': '#FF6F00', 'text': '#E65100'},
    'sakura-pink': {'bg': '#FFF0F5', 'primary': '#FFB7C5', 'text': '#C71585'},
    'autumn-burgundy': {'bg': '#FFF8F0', 'primary': '#800020', 'text': '#5D4037'},
    'spring-green': {'bg': '#F1F8E9', 'primary': '#7CB342', 'text': '#33691E'},
    'summer-yellow': {'bg': '#FFFDE7', 'primary': '#FBC02D', 'text': '#F57F17'},
    'vintage-brown': {'bg': '#F5E6D3', 'primary': '#8B7355', 'text': '#5D4037'},
    'classic-ivory': {'bg': '#FFFFF0', 'primary': '#DAA520', 'text': '#5D4037'},
    'artdeco-gold': {'bg': '#1a1a1a', 'primary': '#D4AF37', 'text': '#F5F5F5'},
    'peony-blush': {'bg': '#FFF5F7', 'primary': '#DB7093', 'text': '#8B4789'},
    'rustic-green': {'bg': '#F5F5DC', 'primary': '#556B2F', 'text': '#3D3D3D'},
    'country-wheat': {'bg': '#F5DEB3', 'primary': '#8B7355', 'text': '#5D4037'},
    'boho-earth': {'bg': '#FAF0E6', 'primary': '#A0522D', 'text': '#8B7355'},
    'gold-black': {'bg': '#1a1a1a', 'primary': '#FFD700', 'text': '#FFFFFF'},
    'royal-purple': {'bg': '#2E1A47', 'primary': '#9370DB', 'text': '#E6E6FA'},
    'glamour-gold': {'bg': '#2a2a2a', 'primary': '#D4AF37', 'text': '#FFFFFF'},
    'champagne-gold': {'bg': '#F7E7CE', 'primary': '#D4AF37', 'text': '#5D4037'},
    'midnight-black': {'bg': '#0a0a0a', 'primary': '#1E3A5F', 'text': '#C0C0C0'},
    'beach-sand': {'bg': '#F5F5DC', 'primary': '#4682B4', 'text': '#5D4037'},
    'koi-orange': {'bg': '#FFF8F0', 'primary': '#FF6347', 'text': '#5D4037'},
    'zen-stone': {'bg': '#F5F5F5', 'primary': '#8B7355', 'text': '#5D4037'},
    'hanbok-pink': {'bg': '#FFF0F5', 'primary': '#FF69B4', 'text': '#C71585'},
    'kimono-red': {'bg': '#8B0000', 'primary': '#FFD700', 'text': '#FFF8F0'},
    'cheongsam-red': {'bg': '#8B0000', 'primary': '#FFD700', 'text': '#FFF8F0'},
    'bollywood-gold': {'bg': '#4a0080', 'primary': '#FFD700', 'text': '#FFF8F0'},
    'european-cream': {'bg': '#FFFDD0', 'primary': '#8B7355', 'text': '#5D4037'},
    'greek-blue': {'bg': '#FFFFFF', 'primary': '#0066CC', 'text': '#333333'},
    'bali-wood': {'bg': '#F5DEB3', 'primary': '#8B4513', 'text': '#5D4037'},
    'disney-magic': {'bg': '#1a1a2e', 'primary': '#FFD700', 'text': '#E0E0E0'},
}

def get_colors(color_key):
    """Get color scheme from color key"""
    default = {'bg': '#8B1538', 'primary': '#FFD700', 'text': '#FFF8F0'}
    return color_map.get(color_key, default)

def create_template_pages(template):
    """Create multi-page structure for a template"""
    colors = get_colors(template.get('color', 'red-gold'))
    bg = colors['bg']
    primary = colors['primary']
    text = colors['text']
    
    groom = template.get('groom', 'Nguyễn Văn A')
    bride = template.get('bride', 'Trần Thị B')
    date = template.get('date', '15.01.2026')
    venue = template.get('venue', 'Trung Tâm Tiệc Cưới')
    name = template.get('name', 'Template')
    
    pages = []
    
    # Page 1: Cover
    pages.append({
        "pageName": "Trang Bìa",
        "background": bg,
        "elements": [
            {"type": "rect", "left": 0, "top": 0, "width": 375, "height": 750, "fill": bg},
            {"type": "circle", "left": 187.5, "top": 150, "radius": 100, "fill": primary, "opacity": 0.2},
            {"type": "i-text", "text": "TRÂN TRỌNG KÍNH MỜI", "left": 187.5, "top": 80, "fontFamily": "Playfair Display", "fontSize": 16, "fill": primary, "originX": "center"},
            {"type": "i-text", "text": groom.split()[-1] if groom.split() else groom, "left": 187.5, "top": 260, "fontFamily": "Great Vibes", "fontSize": 42, "fill": primary, "fontWeight": "bold", "originX": "center"},
            {"type": "i-text", "text": "&", "left": 187.5, "top": 320, "fontFamily": "Great Vibes", "fontSize": 32, "fill": primary, "originX": "center"},
            {"type": "i-text", "text": bride.split()[-1] if bride.split() else bride, "left": 187.5, "top": 380, "fontFamily": "Great Vibes", "fontSize": 42, "fill": primary, "fontWeight": "bold", "originX": "center"},
            {"type": "i-text", "text": "🌸 🌸 🌸", "left": 187.5, "top": 460, "fontFamily": "Arial", "fontSize": 14, "fill": text, "originX": "center"},
            {"type": "i-text", "text": date, "left": 187.5, "top": 530, "fontFamily": "Playfair Display", "fontSize": 18, "fill": primary, "originX": "center"},
            {"type": "i-text", "text": venue, "left": 187.5, "top": 580, "fontFamily": "Roboto", "fontSize": 12, "fill": text, "originX": "center"}
        ]
    })
    
    # Page 2: Invitation
    pages.append({
        "pageName": "Lời Mời",
        "background": text if text != '#333333' else '#FFF8F0',
        "elements": [
            {"type": "rect", "left": 0, "top": 0, "width": 375, "height": 750, "fill": text if text != '#333333' else '#FFF8F0'},
            {"type": "rect", "left": 20, "top": 20, "width": 335, "height": 710, "fill": "transparent", "stroke": primary, "strokeWidth": 2, "rx": 10, "ry": 10},
            {"type": "i-text", "text": "LỜI TRÂN TRỌNG KÍNH MỜI", "left": 187.5, "top": 100, "fontFamily": "Playfair Display", "fontSize": 22, "fill": primary, "fontWeight": "bold", "originX": "center"},
            {"type": "i-text", "text": "Kính mời:", "left": 187.5, "top": 170, "fontFamily": "Roboto", "fontSize": 14, "fill": "#666", "originX": "center"},
            {"type": "i-text", "text": "Quý Ông / Quý Bà", "left": 187.5, "top": 205, "fontFamily": "Roboto", "fontSize": 16, "fill": primary, "originX": "center"},
            {"type": "i-text", "text": "cùng gia đình", "left": 187.5, "top": 235, "fontFamily": "Roboto", "fontSize": 14, "fill": "#666", "originX": "center"},
            {"type": "i-text", "text": "đến tham dự buổi lễ thành hôn của chúng tôi", "left": 187.5, "top": 280, "fontFamily": "Roboto", "fontSize": 13, "fill": "#666", "textAlign": "center", "originX": "center"},
            {"type": "i-text", "text": groom, "left": 187.5, "top": 350, "fontFamily": "Great Vibes", "fontSize": 36, "fill": primary, "originX": "center"},
            {"type": "i-text", "text": "&", "left": 187.5, "top": 395, "fontFamily": "Playfair Display", "fontSize": 24, "fill": primary, "originX": "center"},
            {"type": "i-text", "text": bride, "left": 187.5, "top": 440, "fontFamily": "Great Vibes", "fontSize": 36, "fill": primary, "originX": "center"},
            {"type": "i-text", "text": f"📍 {date}", "left": 187.5, "top": 510, "fontFamily": "Roboto", "fontSize": 13, "fill": "#666", "originX": "center"},
            {"type": "i-text", "text": f"🏨 {venue}", "left": 187.5, "top": 545, "fontFamily": "Roboto", "fontSize": 13, "fill": "#666", "originX": "center"}
        ]
    })
    
    # Page 3: Couple
    pages.append({
        "pageName": "Cô Dâu Chú Rể",
        "background": text if text != '#333333' else '#FFF8F0',
        "elements": [
            {"type": "rect", "left": 0, "top": 0, "width": 375, "height": 750, "fill": text if text != '#333333' else '#FFF8F0'},
            {"type": "i-text", "text": "CÔ DÂU & CHÚ RỂ", "left": 187.5, "top": 80, "fontFamily": "Playfair Display", "fontSize": 24, "fill": primary, "fontWeight": "bold", "originX": "center"},
            {"type": "rect", "left": 187.5, "top": 180, "width": 160, "height": 200, "fill": "#f0f0f0", "stroke": primary, "strokeWidth": 2, "rx": 10, "ry": 10, "originX": "center"},
            {"type": "i-text", "text": "📸", "left": 187.5, "top": 260, "fontFamily": "Arial", "fontSize": 40, "fill": "#ccc", "originX": "center"},
            {"type": "i-text", "text": "Ảnh Cô Dâu Chú Rể", "left": 187.5, "top": 300, "fontFamily": "Roboto", "fontSize": 12, "fill": "#999", "originX": "center"},
            {"type": "i-text", "text": groom, "left": 187.5, "top": 420, "fontFamily": "Great Vibes", "fontSize": 32, "fill": primary, "originX": "center"},
            {"type": "i-text", "text": "&", "left": 187.5, "top": 460, "fontFamily": "Playfair Display", "fontSize": 22, "fill": primary, "originX": "center"},
            {"type": "i-text", "text": bride, "left": 187.5, "top": 500, "fontFamily": "Great Vibes", "fontSize": 32, "fill": primary, "originX": "center"},
            {"type": "i-text", "text": "\"Trăm năm tình viên mãn\nBạc đầu nghĩa phu thê\"", "left": 187.5, "top": 570, "fontFamily": "Roboto", "fontSize": 12, "fill": "#666", "textAlign": "center", "originX": "center"}
        ]
    })
    
    # Page 4: Venue Info
    pages.append({
        "pageName": "Thông Tin Tiệc",
        "background": text if text != '#333333' else '#FFF8F0',
        "elements": [
            {"type": "rect", "left": 0, "top": 0, "width": 375, "height": 750, "fill": text if text != '#333333' else '#FFF8F0'},
            {"type": "i-text", "text": "THÔNG TIN TIỆC CƯỚI", "left": 187.5, "top": 70, "fontFamily": "Playfair Display", "fontSize": 24, "fill": primary, "fontWeight": "bold", "originX": "center"},
            {"type": "rect", "left": 30, "top": 120, "width": 315, "height": 140, "fill": "transparent", "stroke": primary, "strokeWidth": 2, "rx": 12, "ry": 12},
            {"type": "i-text", "text": "🏠 LỄ ĂN HỎI", "left": 187.5, "top": 155, "fontFamily": "Playfair Display", "fontSize": 18, "fill": primary, "fontWeight": "bold", "originX": "center"},
            {"type": "i-text", "text": "Giờ đón dâu: 08:00 AM", "left": 187.5, "top": 190, "fontFamily": "Roboto", "fontSize": 12, "fill": "#666", "originX": "center"},
            {"type": "i-text", "text": "Nhà Trai", "left": 187.5, "top": 215, "fontFamily": "Roboto", "fontSize": 11, "fill": "#333", "originX": "center"},
            {"type": "rect", "left": 30, "top": 280, "width": 315, "height": 160, "fill": "transparent", "stroke": primary, "strokeWidth": 2, "rx": 12, "ry": 12},
            {"type": "i-text", "text": "🎉 TIỆC CƯỚI", "left": 187.5, "top": 315, "fontFamily": "Playfair Display", "fontSize": 18, "fill": primary, "fontWeight": "bold", "originX": "center"},
            {"type": "i-text", "text": "Giờ bắt đầu: 10:00 AM", "left": 187.5, "top": 350, "fontFamily": "Roboto", "fontSize": 12, "fill": "#666", "originX": "center"},
            {"type": "i-text", "text": venue, "left": 187.5, "top": 385, "fontFamily": "Roboto", "fontSize": 11, "fill": "#333", "originX": "center"},
            {"type": "i-text", "text": "Rất hân hạnh được đón tiếp!", "left": 187.5, "top": 450, "fontFamily": "Great Vibes", "fontSize": 18, "fill": primary, "originX": "center"}
        ]
    })
    
    # Page 5: RSVP
    pages.append({
        "pageName": "RSVP",
        "background": text if text != '#333333' else '#FFF8F0',
        "elements": [
            {"type": "rect", "left": 0, "top": 0, "width": 375, "height": 750, "fill": text if text != '#333333' else '#FFF8F0'},
            {"type": "i-text", "text": "RSVP", "left": 187.5, "top": 70, "fontFamily": "Playfair Display", "fontSize": 28, "fill": primary, "fontWeight": "bold", "originX": "center"},
            {"type": "i-text", "text": "Vui lòng xác nhận tham dự", "left": 187.5, "top": 115, "fontFamily": "Roboto", "fontSize": 14, "fill": "#666", "originX": "center"},
            {"type": "rect", "left": 30, "top": 160, "width": 315, "height": 260, "fill": "transparent", "stroke": primary, "strokeWidth": 2, "rx": 15, "ry": 15},
            {"type": "i-text", "text": "Họ và tên:", "left": 50, "top": 200, "fontFamily": "Roboto", "fontSize": 12, "fill": "#333"},
            {"type": "rect", "left": 50, "top": 220, "width": 275, "height": 35, "fill": "#f5f5f5", "stroke": "#ddd", "strokeWidth": 1, "rx": 6, "ry": 6},
            {"type": "i-text", "text": "Số người tham dự:", "left": 50, "top": 275, "fontFamily": "Roboto", "fontSize": 12, "fill": "#333"},
            {"type": "rect", "left": 50, "top": 295, "width": 80, "height": 35, "fill": "#f5f5f5", "stroke": "#ddd", "strokeWidth": 1, "rx": 6, "ry": 6},
            {"type": "i-text", "text": "1", "left": 90, "top": 315, "fontFamily": "Roboto", "fontSize": 14, "fill": "#333", "originX": "center"},
            {"type": "rect", "left": 187.5, "top": 360, "width": 180, "height": 45, "fill": primary, "stroke": None, "strokeWidth": 0, "rx": 22, "ry": 22, "originX": "center"},
            {"type": "i-text", "text": "Gửi Xác Nhận", "left": 187.5, "top": 365, "fontFamily": "Roboto", "fontSize": 14, "fill": "#FFFFFF", "fontWeight": "bold", "originX": "center"},
            {"type": "i-text", "text": "🌸 🌸 🌸", "left": 187.5, "top": 450, "fontFamily": "Arial", "fontSize": 18, "fill": primary, "originX": "center"},
            {"type": "i-text", "text": "Cảm ơn quý khách!", "left": 187.5, "top": 500, "fontFamily": "Great Vibes", "fontSize": 20, "fill": primary, "originX": "center"}
        ]
    })
    
    return pages

# Generate enhanced templates
enhanced_templates = []
for template in templates:
    enhanced_template = {
        "id": template.get('id', f'template_{len(enhanced_templates)}'),
        "name": template.get('name', 'Template'),
        "category": template.get('category', 'Wedding'),
        "color": template.get('color', 'red-gold'),
        "description": template.get('description', ''),
        "pages": create_template_pages(template)
    }
    enhanced_templates.append(enhanced_template)

# Save to templates-enhanced.json
output_data = {"templates": enhanced_templates}
with open('templates-enhanced.json', 'w', encoding='utf-8') as f:
    json.dump(output_data, f, ensure_ascii=False, indent=2)

print(f"✅ Converted {len(enhanced_templates)} templates to templates-enhanced.json")
print(f"📊 Categories: {len(set(t['category'] for t in enhanced_templates))}")
print(f"📄 Total pages: {sum(len(t['pages']) for t in enhanced_templates)}")
print(f"🎨 Total elements: {sum(sum(len(p['elements']) for p in t['pages']) for t in enhanced_templates)}")
