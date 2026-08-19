/**
 * Templates Data Loader
 * Load templates from templates-enhanced.json
 */

// Global variable to store loaded templates
window.ENHANCED_TEMPLATES_DATA = null;
window.TEMPLATES_LOADED = false;

/**
 * Load templates from JSON file
 * @returns {Promise<Array>} Array of templates
 */
async function loadTemplatesData() {
    if (window.ENHANCED_TEMPLATES_DATA) {
        return window.ENHANCED_TEMPLATES_DATA;
    }
    
    try {
        const response = await fetch('../templates-enhanced.json');
        const data = await response.json();
        window.ENHANCED_TEMPLATES_DATA = data.templates || [];
        window.TEMPLATES_LOADED = true;
        console.log('✅ Loaded', window.ENHANCED_TEMPLATES_DATA.length, 'templates');
        return window.ENHANCED_TEMPLATES_DATA;
    } catch (error) {
        console.error('❌ Error loading templates:', error);
        // Fallback to embedded templates
        window.ENHANCED_TEMPLATES_DATA = [];
        return [];
    }
}

/**
 * Get templates by category
 * @param {string} category - Category to filter
 * @returns {Array} Filtered templates
 */
function getTemplatesByCategory(category) {
    if (!window.ENHANCED_TEMPLATES_DATA) return [];
    if (category === 'all' || category === 'My Templates') {
        return window.ENHANCED_TEMPLATES_DATA;
    }
    return window.ENHANCED_TEMPLATES_DATA.filter(t => t.category === category);
}

/**
 * Search templates by name
 * @param {string} query - Search query
 * @returns {Array} Filtered templates
 */
function searchTemplates(query) {
    if (!window.ENHANCED_TEMPLATES_DATA) return [];
    const lowerQuery = query.toLowerCase();
    return window.ENHANCED_TEMPLATES_DATA.filter(t => 
        t.name.toLowerCase().includes(lowerQuery) ||
        (t.description && t.description.toLowerCase().includes(lowerQuery))
    );
}

/**
 * Get template by index
 * @param {number} index - Template index
 * @returns {Object|null} Template object or null
 */
function getTemplateByIndex(index) {
    if (!window.ENHANCED_TEMPLATES_DATA) return null;
    return window.ENHANCED_TEMPLATES_DATA[index] || null;
}

/**
 * Get all categories
 * @returns {Array} Array of unique categories
 */
function getTemplateCategories() {
    if (!window.ENHANCED_TEMPLATES_DATA) return [];
    const categories = new Set(window.ENHANCED_TEMPLATES_DATA.map(t => t.category));
    return Array.from(categories);
}

// Auto-load templates when script is loaded
loadTemplatesData();
