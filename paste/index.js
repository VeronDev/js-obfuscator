import JSConfuser from "js-confuser";
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from "fs";
import { join } from "path";

// Complete options for js-confuser v2.0.0
const options = {
  target: 'node',
  calculator: true,
  compact: true,
  hexadecimalNumbers: true,
  deadCode: 0.05,
  dispatcher: 0.25,
  duplicateLiteralsRemoval: 0.5,
  identifierGenerator: 'randomized',
  minify: true,
  movedDeclarations: true,
  objectExtraction: true,
  renameVariables: true,
  renameGlobals: false,
  stringConcealing: true,
  astScrambler: true,          // <-- Option restored for v2.0.0
  renameLabels: true,          // <-- Option restored for v2.0.0
  preserveFunctionLength: true,
  stringEncoding: true,
};

const BASE_DIR = process.cwd();
const PASTE_FOLDER = join(BASE_DIR, 'paste');
const OUTPUT_FOLDER = join(BASE_DIR, 'obfuscated');

[PASTE_FOLDER, OUTPUT_FOLDER].forEach(folder => {
  if (!existsSync(folder)) {
    mkdirSync(folder, { recursive: true });
    console.log(`📁 Created folder: ${folder}`);
  }
});

async function obfuscateFile() {
  try {
    console.log("🔍 Checking paste folder...");
    const files = readdirSync(PASTE_FOLDER);
    const jsFiles = files.filter(file => file.endsWith('.js') || file.endsWith('.mjs') || file.endsWith('.cjs'));
    
    if (jsFiles.length === 0) {
      console.log("ℹ️ No JavaScript files found.");
      console.log("Supported: .js, .mjs, .cjs");
      return;
    }
    
    if (jsFiles.length > 1) {
      console.error("❌ Error: More than one file in paste folder!");
      console.log("Files found:", jsFiles.join(', '));
      return;
    }
    
    const inputFile = jsFiles[0];
    const inputPath = join(PASTE_FOLDER, inputFile);
    
    console.log(`📥 Processing: ${inputFile}`);
    const sourceCode = readFileSync(inputPath, 'utf8');
    console.log("🔄 Obfuscating...");
    
    const result = await JSConfuser.obfuscate(sourceCode, options);
    
    const timestamp = Date.now();
    const outputFilename = `obfuscated_${timestamp}.js`;
    const outputPath = join(OUTPUT_FOLDER, outputFilename);
    
    writeFileSync(outputPath, result.code);
    
    const originalSize = Buffer.byteLength(sourceCode, 'utf8');
    const obfuscatedSize = Buffer.byteLength(result.code, 'utf8');
    const sizeChange = ((obfuscatedSize - originalSize) / originalSize * 100).toFixed(2);
    
    console.log("\n✅ Obfuscation Complete!");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log(`📄 Output: ${outputFilename}`);
    console.log(`📂 Location: ${OUTPUT_FOLDER}/`);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log(`📊 Original: ${(originalSize / 1024).toFixed(2)} KB`);
    console.log(`📊 Obfuscated: ${(obfuscatedSize / 1024).toFixed(2)} KB`);
    console.log(`📊 Change: ${sizeChange}%`);
    
  } catch (error) {
    console.error("\n❌ Obfuscation failed:", error.message);
  }
}

obfuscateFile();
