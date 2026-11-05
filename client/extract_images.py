from PIL import Image
import os

uploaded_dir = r"C:\Users\manju\.gemini\antigravity\brain\eb9334c1-a23f-43de-b454-bf180e78dd8e\.user_uploaded"
out_dir = r"c:\Users\manju\Downloads\little-taco-shop\client\public\images"
os.makedirs(out_dir, exist_ok=True)

def save_clean(img, path):
    if img.mode in ('RGBA', 'LA'):
        rgb = Image.new('RGB', img.size, (20, 20, 20))
        rgb.paste(img, mask=img.split()[3])
        rgb.save(path, 'JPEG', quality=95)
    else:
        img.convert('RGB').save(path, 'JPEG', quality=95)

# 1. Hero image from Home page (media_1793897907371.png)
home_img = Image.open(os.path.join(uploaded_dir, "media_1793897907371.png"))
w, h = home_img.size
print(f"Home size: {w}x{h}")
hero_crop = home_img.crop((int(w * 0.448), int(h * 0.198), int(w * 0.95), int(h * 0.90)))
save_clean(hero_crop, os.path.join(out_dir, "hero-tacos.jpg"))

# 2. Menu page 1 (media_1793897913777.png): Paneer Tikka, Chicken, Cheese Soft
menu1_img = Image.open(os.path.join(uploaded_dir, "media_1793897913777.png"))
w1, h1 = menu1_img.size
paneer = menu1_img.crop((int(w1 * 0.127), int(h1 * 0.395), int(w1 * 0.362), int(h1 * 0.718)))
save_clean(paneer, os.path.join(out_dir, "paneer-tikka.jpg"))

chicken = menu1_img.crop((int(w1 * 0.382), int(h1 * 0.395), int(w1 * 0.617), int(h1 * 0.718)))
save_clean(chicken, os.path.join(out_dir, "chicken.jpg"))

cheese = menu1_img.crop((int(w1 * 0.637), int(h1 * 0.395), int(w1 * 0.872), int(h1 * 0.718)))
save_clean(cheese, os.path.join(out_dir, "cheese-soft.jpg"))

# 3. Menu page 2 (media_1793897918172.png): Drinks
menu2_img = Image.open(os.path.join(uploaded_dir, "media_1793897918172.png"))
w2, h2 = menu2_img.size

coke = menu2_img.crop((int(w2 * 0.127), int(h2 * 0.584), int(w2 * 0.362), int(h2 * 0.905)))
save_clean(coke, os.path.join(out_dir, "coke.jpg"))

fanta = menu2_img.crop((int(w2 * 0.382), int(h2 * 0.584), int(w2 * 0.617), int(h2 * 0.905)))
save_clean(fanta, os.path.join(out_dir, "fanta.jpg"))

limca = menu2_img.crop((int(w2 * 0.637), int(h2 * 0.584), int(w2 * 0.872), int(h2 * 0.905)))
save_clean(limca, os.path.join(out_dir, "limca.jpg"))

print("Successfully extracted hero, 3 tacos, and 3 drinks!")
