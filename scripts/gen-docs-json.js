// 生成 docs/docs.json 清单，支持 UTF-8/UTF-16LE/GBK 文本首行标题
const fs = require('fs');
const path = require('path');
const iconv = require('iconv-lite');

const DOCS_DIR = path.join(__dirname, '..', 'docs');
const OUT_FILE = path.join(DOCS_DIR, 'docs.json');

function readFirstLineSmart(filePath) {
  const buf = fs.readFileSync(filePath);
  // UTF-8 BOM
  if (buf.length >= 3 && buf[0] === 0xEF && buf[1] === 0xBB && buf[2] === 0xBF) {
    return buf.slice(3).toString('utf8').split(/\r?\n/)[0] || '';
  }
  // UTF-16 LE BOM
  if (buf.length >= 2 && buf[0] === 0xFF && buf[1] === 0xFE) {
    return buf.slice(2).toString('utf16le').split(/\r?\n/)[0] || '';
  }
  // 尝试 UTF-8，无效再回退 GBK
  try {
    return buf.toString('utf8').split(/\r?\n/)[0] || '';
  } catch {
    return iconv.decode(buf, 'gbk').split(/\r?\n/)[0] || '';
  }
}

function toTitle(mdFile) {
  const firstLine = readFirstLineSmart(mdFile).replace(/^#\s*/, '').trim();
  return firstLine || path.basename(mdFile);
}

function main() {
  if (!fs.existsSync(DOCS_DIR)) fs.mkdirSync(DOCS_DIR, { recursive: true });
  const files = fs.readdirSync(DOCS_DIR)
    .filter(f => f.toLowerCase().endsWith('.md'))
    .sort();
  const list = files.map(f => ({ title: toTitle(path.join(DOCS_DIR, f)), file: f }));
  fs.writeFileSync(OUT_FILE, JSON.stringify(list, null, 2), 'utf8');
  console.log(`Generated ${OUT_FILE} with ${list.length} items.`);
}

main();


