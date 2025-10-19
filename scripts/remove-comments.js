const fs = require('node:fs');
const path = require('node:path');

const SRC_DIR = path.join(__dirname, '..', 'src');
const BACKUP_SUFFIX = '.backup';

const PRESERVED_PATTERNS = [
  /\/\/\s*eslint-disable/,
  /\/\/\s*eslint-enable/,
  /\/\/\s*@ts-ignore/,
  /\/\/\s*@ts-expect-error/,
  /\/\/\s*@ts-nocheck/,
  /\/\/\s*@ts-check/,
  /\/\*\s*istanbul\s+ignore\s*/,
];

function shouldPreserveComment(comment) {
  return PRESERVED_PATTERNS.some(pattern => pattern.test(comment));
}

function removeComments(code) {
  let result = '';
  let i = 0;
  const len = code.length;

  while (i < len) {
    const char = code[i];
    const nextChar = code[i + 1];

    if (char === '"' || char === "'" || char === '`') {
      const quote = char;
      result += char;
      i++;

      while (i < len) {
        const c = code[i];
        result += c;

        if (c === '\\') {
          if (i + 1 < len) {
            result += code[i + 1];
            i += 2;
          } else {
            i++;
          }
        } else if (c === quote) {
          i++;
          break;
        } else {
          i++;
        }
      }
    }
    else if (char === '/' && nextChar === '/') {
      const commentStart = i;
      let commentEnd = i;

      while (commentEnd < len && code[commentEnd] !== '\n') {
        commentEnd++;
      }

      const comment = code.slice(commentStart, commentEnd);

      if (shouldPreserveComment(comment)) {
        result += comment;
        if (commentEnd < len) {
          result += '\n';
        }
      } else {
        if (commentEnd < len) {
          result += '\n';
        }
      }

      i = commentEnd + 1;
    }
    else if (char === '/' && nextChar === '*') {
      const commentStart = i;
      let commentEnd = i + 2;

      while (commentEnd < len - 1) {
        if (code[commentEnd] === '*' && code[commentEnd + 1] === '/') {
          commentEnd += 2;
          break;
        }
        commentEnd++;
      }

      const comment = code.slice(commentStart, commentEnd);

      if (shouldPreserveComment(comment)) {
        result += comment;
      } else {
        const lines = comment.split('\n');
        if (lines.length > 1) {
          result += '\n'.repeat(lines.length - 1);
        }
      }

      i = commentEnd;
    }
    else {
      result += char;
      i++;
    }
  }

  return result;
}

function getAllFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);

  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      getAllFiles(filePath, fileList);
    } else if (/\.(ts|tsx|js|jsx)$/.test(file)) {
      fileList.push(filePath);
    }
  });

  return fileList;
}

function processFile(filePath) {
  try {
    const originalCode = fs.readFileSync(filePath, 'utf8');
    const modifiedCode = removeComments(originalCode);

    if (originalCode === modifiedCode) {
      return { changed: false };
    }

    const backupPath = filePath + BACKUP_SUFFIX;
    fs.writeFileSync(backupPath, originalCode, 'utf8');

    fs.writeFileSync(filePath, modifiedCode, 'utf8');

    return { changed: true, backupPath };
  } catch (error) {
    return { error: error.message };
  }
}

function main() {
  // eslint-disable-next-line no-console
  console.log('🔍 Scanning for TypeScript/JavaScript files in src/...\n');

  const files = getAllFiles(SRC_DIR);
  // eslint-disable-next-line no-console
  console.log(`Found ${files.length} files to process.\n`);

  let changedCount = 0;
  let unchangedCount = 0;
  let errorCount = 0;

  const changedFiles = [];

  files.forEach(filePath => {
    const relativePath = path.relative(process.cwd(), filePath);
    const result = processFile(filePath);

    if (result.error) {
      // eslint-disable-next-line no-console
      console.log(`❌ Error processing ${relativePath}: ${result.error}`);
      errorCount++;
    } else if (result.changed) {
      // eslint-disable-next-line no-console
      console.log(`✅ Removed comments from ${relativePath}`);
      changedFiles.push(relativePath);
      changedCount++;
    } else {
      unchangedCount++;
    }
  });

  // eslint-disable-next-line no-console
  console.log('\n' + '='.repeat(60));
  // eslint-disable-next-line no-console
  console.log('📊 Summary:');
  // eslint-disable-next-line no-console
  console.log('='.repeat(60));
  // eslint-disable-next-line no-console
  console.log(`✅ Modified: ${changedCount} files`);
  // eslint-disable-next-line no-console
  console.log(`⏭️  Unchanged: ${unchangedCount} files`);
  // eslint-disable-next-line no-console
  console.log(`❌ Errors: ${errorCount} files`);
  // eslint-disable-next-line no-console
  console.log('='.repeat(60));

  if (changedCount > 0) {
    // eslint-disable-next-line no-console
    console.log('\n💾 Backups created with .backup extension');
    // eslint-disable-next-line no-console
    console.log('\nTo restore a file, run:');
    // eslint-disable-next-line no-console
    console.log('  mv <file>.backup <file>');
    // eslint-disable-next-line no-console
    console.log('\nTo remove all backups, run:');
    // eslint-disable-next-line no-console
    console.log('  find src -name "*.backup" -delete');
  }

  // eslint-disable-next-line no-console
  console.log('\n✨ Done!');
}

main();
