const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const IMAGES_DIR = path.join(__dirname, '../src/images');
const OUTPUT_DIR = path.join(__dirname, '../_site/downloads');

function getCategories() {
    const items = fs.readdirSync(IMAGES_DIR, { withFileTypes: true });
    return items
        .filter(item => item.isDirectory() && item.name.startsWith('category-'))
        .map(item => item.name);
}

function createCategoryZip(categorySlug) {
    const categoryPath = path.join(IMAGES_DIR, categorySlug);
    const zipName = `${categorySlug}.zip`;
    const zipPath = path.join(OUTPUT_DIR, zipName);

    const files = fs.readdirSync(categoryPath)
        .filter(f => /\.(jpg|jpeg|png|gif|webp)$/i.test(f));

    if (files.length === 0) {
        console.log(`  No images found in ${categorySlug}, skipping ZIP`);
        return null;
    }

    try {
        const fileList = files.map(f => `"${f}"`).join(' ');
        execSync(`cd "${categoryPath}" && zip -j "${zipPath}" ${fileList}`, {
            stdio: 'pipe'
        });
        console.log(`  Created ${zipName} (${files.length} images)`);
        return zipName;
    } catch (error) {
        console.error(`  Error creating ZIP for ${categorySlug}:`, error.message);
        return null;
    }
}

console.log('Generating category ZIP files...');

if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const categories = getCategories();
console.log(`Found ${categories.length} categories`);

const created = [];
for (const category of categories) {
    const result = createCategoryZip(category);
    if (result) created.push(result);
}

console.log(`\nGenerated ${created.length} ZIP files`);