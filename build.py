import base64, os

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()
with open('styles.css', 'r', encoding='utf-8') as f:
    css = f.read()
with open('script.js', 'r', encoding='utf-8') as f:
    js = f.read()
with open('uss-logo.svg', 'r', encoding='utf-8') as f:
    svg = f.read()

# Inline CSS
html = html.replace('<link rel="stylesheet" href="styles.css">', '<style>\n' + css + '\n</style>')

# Inline JS
html = html.replace('<script src="script.js"></script>', '<script>\n' + js + '\n</script>')

# Inline SVG as data URI
svg_b64 = base64.b64encode(svg.encode('utf-8')).decode('utf-8')
html = html.replace('src="uss-logo.svg"', 'src="data:image/svg+xml;base64,' + svg_b64 + '"')

out = 'presentacion-lactancia-contigo.html'
with open(out, 'w', encoding='utf-8') as f:
    f.write(html)

size = os.path.getsize(out)
print(f'OK - Archivo creado: {size:,} bytes ({size//1024} KB)')
