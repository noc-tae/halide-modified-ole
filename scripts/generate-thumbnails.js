const fs = require('fs');
const path = require('path');
const Image = require('@11ty/eleventy-img');

const IMAGES_DIR = path.join(__dirname, '../src/images');
const OUTPUT_DIR = path.join(__dirname, '../_site/img/thumbnails');

function getCategories() {
    const items = fs.readdirSync(IMAGES_DIR, { withFileTypes: true });
    return items
        .filter(item => item.isDirectory() && item.name.startsWith('category-'))
        .map(item => item.name);
}

async function generateThumbnails(categorySlug) {
    const fullDir = path.join(IMAGES_DIR, categorySlug, 'full');

    if (!fs.existsSync(fullDir)) {
        console.log(`  No full/ directory in ${categorySlug}, skipping`);
        return [];
    }

    const files = fs.readdirSync(fullDir)
        .filter(f => /\.(jpg|jpeg|png|gif|webp)$/i.test(f));

    if (files.length === 0) {
        console.log(`  No images found in ${categorySlug}/full/`);
        return [];
    }

    const generated = [];

    for (const file of files) {
        const inputPath = path.join(fullDir, file);
        const baseName = path.basename(file, path.extname(file));

        try {
            const metadata = await Image(inputPath, {
                widths: [400],
                formats: ['webp', 'jpeg'],
                outputDir: path.join(OUTPUT_DIR, categorySlug),
                urlPath: `/img/thumbnails/${categorySlug}/`,
                filenameFormat: function (id, src, width, format) {
                    return `${baseName}-thumb.${format}`;
                }
            });

            console.log(`  ✓ ${file} → thumbnail generated`);
            generated.push({
                original: file,
                thumbnail: metadata.webp[0].url
            });
        } catch (error) {
            console.error(`  ✗ Error processing ${file}:`, error.message);
        }
    }

    return generated;
}

async function main() {
    console.log('Generating thumbnails from full-size images...\n');

    if (!fs.existsSync(OUTPUT_DIR)) {
        fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    }

    const categories = getCategories();
    console.log(`Found ${categories.length} categories\n`);

    let totalGenerated = 0;

    for (const category of categories) {
        console.log(`Processing ${category}:`);
        const results = await generateThumbnails(category);
        totalGenerated += results.length;
        console.log('');
    }

    console.log(`\nGenerated ${totalGenerated} thumbnails total`);
}

main().catch(console.error);