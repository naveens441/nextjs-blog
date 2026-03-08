const categories = [
    { name: 'Java', slug: 'java', color: '#f89820', icon: '☕' },
    { name: 'React', slug: 'react', color: '#61dafb', icon: '⚛️' },
    { name: 'Angular', slug: 'angular', color: '#dd0031', icon: '🅰️' },
    { name: 'System Design', slug: 'system-design', color: '#6366f1', icon: '🏗️' },
    { name: 'Use Cases', slug: 'use-cases', color: '#10b981', icon: '💡' },
    { name: 'Azure', slug: 'azure', color: '#0078d4', icon: '☁️' },
    { name: 'AWS', slug: 'aws', color: '#ff9900', icon: '🌩️' }
];

export function getAllCategories() {
    return categories;
}

export function getCategoryBySlug(slug) {
    return categories.find(cat => cat.slug === slug);
}

export default categories;
