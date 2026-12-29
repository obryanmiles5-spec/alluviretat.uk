const fs = require('fs');
const html = fs.readFileSync('products.html', 'utf8');

// The json is inside the script tag `self.__next_f.push(...)`.
// It's a bit messy because it's split across multiple push calls and string chunks.
// Let's just find all `.webp`, `.jpg` images, prices, titles and build a new dataset.
