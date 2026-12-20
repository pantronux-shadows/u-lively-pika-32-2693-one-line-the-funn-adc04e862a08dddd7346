import * as fs from 'node:fs';
import * as path from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const excuse = "I accidentally drank cement instead of protein powder and my digestive tract is load-bearing until Thursday.";
fs.writeFileSync(path.join(outputDir, 'entry.txt'), excuse, 'utf-8');
console.log('Written excuse:', excuse);
