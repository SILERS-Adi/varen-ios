"""Jednorazowe poprawki wygenerowanego projektu iOS (po `npx cap add ios`): tylko pion, polski,
brak niestandardowego szyfrowania (TestFlight nie pyta przy każdej budowie), ikona 1024 bez alfy."""
import io, sys
from PIL import Image

ROOT = sys.argv[1].replace(chr(92), '/').rstrip('/') + '/'
ICON_SRC = sys.argv[2]
p = ROOT + 'ios/App/App/Info.plist'
s = io.open(p, encoding='utf-8', newline='').read()
if 'ITSAppUsesNonExemptEncryption' not in s:
    add = ('\t<key>ITSAppUsesNonExemptEncryption</key>\n\t<false/>\n'
           '\t<key>CFBundleLocalizations</key>\n\t<array>\n\t\t<string>pl</string>\n\t</array>\n')
    a = '\t<key>LSRequiresIPhoneOS</key>'
    assert s.count(a) == 1
    s = s.replace(a, add + a)
old = ('\t<key>UISupportedInterfaceOrientations</key>\n\t<array>\n\t\t<string>UIInterfaceOrientationPortrait</string>\n'
       '\t\t<string>UIInterfaceOrientationLandscapeLeft</string>\n\t\t<string>UIInterfaceOrientationLandscapeRight</string>\n\t</array>')
new = '\t<key>UISupportedInterfaceOrientations</key>\n\t<array>\n\t\t<string>UIInterfaceOrientationPortrait</string>\n\t</array>'
if old in s:
    s = s.replace(old, new)
s = s.replace('<string>en</string>', '<string>pl</string>', 1)
io.open(p, 'w', encoding='utf-8', newline='').write(s)

src = Image.open(ICON_SRC).convert('RGBA').resize((1024, 1024), Image.LANCZOS)
bg = Image.new('RGB', (1024, 1024), (0x15, 0x22, 0x35))
bg.paste(src, (0, 0), src)
bg.save(ROOT + 'ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png', 'PNG')
print('ok')
