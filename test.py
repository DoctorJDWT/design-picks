from pathlib import Path

root = Path(__file__).resolve().parent
page = (root / 'docs/index.html').read_text(encoding='utf8')
checks = (root / 'check.js').read_text(encoding='utf8')
marker = '</script></html>'
assert page.count(marker) == 1
test = page.replace(marker, '''document.addEventListener('DOMContentLoaded',()=>{
''' + checks + '});' + marker)
(root / 'test.html').write_text(test, encoding='utf8')
