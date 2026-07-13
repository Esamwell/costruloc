const Jimp = require('jimp');
const fs = require('fs');

async function processImages() {
  try {
    for (let i = 1; i <= 7; i++) {
      const filename = `public/story_${i}.png`;
      if (fs.existsSync(filename)) {
        console.log(`Processing ${filename}...`);
        const img = await Jimp.read(filename);
        img.autocrop();
        img.scan(0, 0, img.bitmap.width, img.bitmap.height, function(x, y, idx) {
          const r = this.bitmap.data[idx + 0];
          const g = this.bitmap.data[idx + 1];
          const b = this.bitmap.data[idx + 2];
          if (r > 240 && g > 240 && b > 240) {
            this.bitmap.data[idx + 3] = 0;
          }
        });
        await img.writeAsync(filename);
      }
    }
    console.log("Done!");
  } catch (e) {
    console.error(e);
  }
}

processImages();
