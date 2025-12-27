```bash
cat > README.md << 'EOF'
# JavaScript Obfuscator for Termux

A powerful and automated JavaScript obfuscation tool built for Termux (Android). This tool applies multiple layers of code transformation to protect your JavaScript source code using `js-confuser` v2.0.0 with 19 different obfuscation techniques.

## 📁 Project Structure
```

/storage/emulated/0/aaa/ob/
├──node_modules/           # Dependencies (js-confuser v2.0.0)
├──paste/                  # Input folder (put your files here)
├──obfuscated/            # Output folder (obfuscated files saved here)
├──index.js               # Main obfuscation script
├──package.json           # Project configuration
└──README.md              # This file

```

## 🚀 Quick Start

### 1. Installation
```bash
# Navigate to your project directory
cd /storage/emulated/0/aaa/ob/

# Install dependencies
npm install --no-bin-links
```

2. Basic Usage

```bash
# 1. Place ONE JavaScript file in the paste folder
# 2. Run the obfuscator
npm start

# 3. Find your obfuscated file in: /storage/emulated/0/aaa/ob/obfuscated/
```

⚙️ Supported File Types

The obfuscator supports multiple JavaScript file formats:

· .js - Standard JavaScript files
· .mjs - ES Modules
· .cjs - CommonJS modules
· .ejs - Embedded JavaScript templates

🔧 Obfuscation Options Applied

Every file is processed with these 19 obfuscation techniques:

Category Option Description
Target target: 'node' Optimized for Node.js environment
Advanced Features calculator: true Converts arithmetic to complex expressions
 astScrambler: true Scrambles Abstract Syntax Tree structure
 dispatcher: 0.25 Adds control flow indirection (25% intensity)
Code Transformation stringEncoding: true Encodes strings to hide their content
 hexadecimalNumbers: true Converts numbers to hexadecimal format
 duplicateLiteralsRemoval: 0.5 Removes duplicate literals (50% intensity)
 deadCode: 0.05 Adds irrelevant dead code (5% intensity)
Name Obfuscation renameVariables: true Renames local variables
 renameLabels: true Renames loop and switch labels
 renameGlobals: false Preserves global names (disabled)
Code Optimization minify: true Removes whitespace and comments
 compact: true Creates compact output
 identifierGenerator: 'randomized' Uses random identifiers
Structure Changes movedDeclarations: true Moves variable declarations
 objectExtraction: true Extracts object properties
String Protection stringConcealing: true Hides string constants
Function Protection preserveFunctionLength: true Maintains original function length

📊 Expected Results

· File Size: Expect 500-2000% size increase due to added complexity
· Readability: Code becomes extremely difficult to understand or reverse-engineer
· Functionality: Original behavior is preserved (test your obfuscated code!)

🛡️ Safety Features

1. Single-file processing: Only one file is processed at a time
2. Input validation: Checks for valid JavaScript files before processing
3. Error handling: Comprehensive error messages for troubleshooting
4. No overwriting: Each output gets a unique timestamp filename

🐛 Troubleshooting

Common Issues & Solutions:

1. "More than one .js file found"
   ```bash
   # Remove extra files from the paste folder
   rm paste/*.js
   # Keep only ONE file in the paste folder
   ```
2. "Cannot find package 'js-confuser'"
   ```bash
   # Reinstall dependencies
   rm -rf node_modules package-lock.json
   npm install --no-bin-links
   ```
3. Permission errors
   ```bash
   # Ensure Termux has storage access
   termux-setup-storage
   
   # Run with proper permissions
   cd /storage/emulated/0/aaa/ob/
   ```
4. Invalid option errors
   · Make sure you have js-confuser version 2.0.0
   · Check your package.json has "js-confuser": "2.0.0"

🔄 Workflow Example

```bash
# 1. Prepare your file
cp /path/to/your/script.js /storage/emulated/0/aaa/ob/paste/

# 2. Run obfuscation
cd /storage/emulated/0/aaa/ob/
npm start

# 3. Check results
ls -la obfuscated/

# 4. Clean up for next file
rm paste/script.js
```

📈 Performance Tips

1. Large files: Processing may take longer for files > 1MB
2. Memory usage: Complex obfuscation uses more RAM
3. Output size: Be prepared for significantly larger output files

📝 License & Credits

· Obfuscation Engine: js-confuser v2.0.0
· Platform: Termux (Android)
· Setup: Custom configuration with 19 obfuscation layers

🆘 Getting Help

If you encounter issues:

1. Check the error message in Termux
2. Verify only ONE file is in the paste/ folder
3. Ensure js-confuser v2.0.0 is installed
4. Check file permissions on shared storage

---

Happy Obfuscating! 🔐 Your code is now protected with multiple layers of security.