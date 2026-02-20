import os
import random

insects = [
    {"file": "maatu_e", "name": "Maatu E"},
    {"file": "palli_vaal_kulavi", "name": "Palli Vaal Kulavi"},
    {"file": "arabian_kundu_kosu", "name": "Arabian Kundu Kosu"},
    {"file": "aamai_kai_theni", "name": "Aamai Kai Theni"},
    {"file": "nandu_kan_pullai_poochi", "name": "Nandu Kan Pullai Poochi"},
    {"file": "karuppu_cockroach", "name": "Karuppu Cockroach"},
    {"file": "sivantha_kaal_thumbi", "name": "Sivantha Kaal Thumbi"}
]

os.makedirs("images", exist_ok=True)

def get_random_gradient():
    colors = [
        ("#38bdf8", "#818cf8"), ("#f472b6", "#a78bfa"), 
        ("#34d399", "#3b82f6"), ("#facc15", "#f97316"),
        ("#e879f9", "#2dd4bf"), ("#fbbf24", "#ef4444")
    ]
    return random.choice(colors)

for insect in insects:
    c1, c2 = get_random_gradient()
    svg_content = f'''<jpeg xmlns="http://www.w3.org/2000/jpeg" width="400" height="300" viewBox="0 0 400 300">
  <defs>
    <linearGradient id="grad_{insect['file']}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:{c1};stop-opacity:1" />
      <stop offset="100%" style="stop-color:{c2};stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#grad_{insect['file']})" />
  <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="white" text-anchor="middle" dy=".3em">
    {insect['name']}
  </text>
  <text x="50%" y="65%" font-family="Arial, sans-serif" font-size="14" fill="rgba(255,255,255,0.8)" text-anchor="middle">
    (Image Unavailable)
  </text>
</svg>'''
    
    with open(f"images/{insect['file']}.svg", "w") as f:
        f.write(svg_content)
    print(f"Generated images/{insect['file']}.svg")
