import urllib.request
import os

out_dir = r"c:\Users\manju\Downloads\little-taco-shop\client\public\images"

urls = {
    # Corn cheese tacos
    "corn-cheese.jpg": "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=600&q=80",
    # Veggie tacos
    "veggies.jpg": "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80",
    # Grilled chicken tacos
    "grilled-chicken.jpg": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80",
    # Back tacos tray (used in hours / about)
    "backtacos.jpg": "https://images.unsplash.com/photo-1504544750208-dc0358e63f7f?auto=format&fit=crop&w=800&q=80"
}

opener = urllib.request.build_opener()
opener.addheaders = [('User-Agent', 'Mozilla/5.0')]
urllib.request.install_opener(opener)

for name, url in urls.items():
    dest = os.path.join(out_dir, name)
    try:
        print(f"Downloading {name}...")
        urllib.request.urlretrieve(url, dest)
        print(f"Downloaded {name}")
    except Exception as e:
        print(f"Error {name}: {e}")
