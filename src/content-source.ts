const files = import.meta.glob('../content/*.json', { eager: true, import: 'default' });
export default Object.values(files);
