from pathlib import Path
import re
import urllib.parse

path = Path('src/products.js')
text = path.read_text('utf8')

def svg(label):
    svg_content = (
        '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400">'
        '<rect width="100%" height="100%" fill="#e2e8f0"/>"
        '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" '
        'font-family="Arial, sans-serif" font-size="28" fill="#0f172a">'
        f"{label}"
        '</text></svg>'
    )
    return 'data:image/svg+xml;charset=UTF-8,' + urllib.parse.quote(svg_content)

text = re.sub(
    r'image:\s*"([^"]+)",',
    lambda m: f'image: "{svg(m.group(1))}",',
    text,
)

path.write_text(text, 'utf8')
print('updated')
