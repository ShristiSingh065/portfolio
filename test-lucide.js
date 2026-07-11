import * as icons from './node_modules/lucide-react/dist/esm/lucide-react.mjs';
const keys = Object.keys(icons);
console.log("Facebook matches:", keys.filter(k => k.toLowerCase().includes('facebook')));
console.log("Twitter matches:", keys.filter(k => k.toLowerCase().includes('twitter')));
console.log("Instagram matches:", keys.filter(k => k.toLowerCase().includes('instagram')));



