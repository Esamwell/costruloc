const Jimp = require('jimp');

async function processImages() {
  try {
    console.log("Processing princess...");
    const princess = await Jimp.read('public/princess.png');
    princess.autocrop();
    // replace white background with transparent
    princess.scan(0, 0, princess.bitmap.width, princess.bitmap.height, function(x, y, idx) {
      const r = this.bitmap.data[idx + 0];
      const g = this.bitmap.data[idx + 1];
      const b = this.bitmap.data[idx + 2];
      if (r > 240 && g > 240 && b > 240) {
        this.bitmap.data[idx + 3] = 0;
      }
    });
    await princess.resize(80, Jimp.AUTO);
    await princess.writeAsync('public/princess_processed.png');
    
    console.log("Processing grass...");
    const grass = await Jimp.read('public/grass.png');
    grass.autocrop();
    await grass.resize(64, 64);
    await grass.writeAsync('public/grass_processed.png');
    
    console.log("Done!");
  } catch (e) {
    console.error(e);
  }
}

processImages();
