#!/usr/bin/env python3
"""Tạo ảnh sticker (tách nền trắng, thêm viền cắt) cho Góc suy ngẫm.
Cần Pillow. Chạy từ thư mục gốc: python3 tools/sticker.py"""
import glob, os
from PIL import Image, ImageChops, ImageDraw, ImageFilter

os.makedirs('data/keywords/sticker', exist_ok=True)
for path in sorted(glob.glob('data/keywords/img/*.webp')):
    if os.path.basename(path) == 'bong.webp':
        continue  # nền chuyển màu, tách bị khuyết
    im = Image.open(path).convert('RGBA')
    im.thumbnail((360, 360), Image.LANCZOS)
    pad = 14
    base = Image.new('RGBA', (im.width + 2 * pad, im.height + 2 * pad), (255, 255, 255, 255))
    base.alpha_composite(im, (pad, pad))
    # chỉ xóa vùng gần trắng nối liền với mép ảnh, giữ màu trắng bên trong hình
    r, g, b = base.convert('RGB').split()
    darkest = ImageChops.darker(ImageChops.darker(r, g), b)
    mask = darkest.point(lambda v: 255 if v >= 244 else 0)
    ImageDraw.floodfill(mask, (0, 0), 128)
    shape = mask.point(lambda v: 0 if v == 128 else 255).filter(ImageFilter.MedianFilter(3))
    cut = shape.filter(ImageFilter.MaxFilter(15)).filter(ImageFilter.GaussianBlur(0.8))
    out = Image.new('RGBA', base.size, (255, 255, 255, 0))
    out.paste((255, 255, 255, 255), (0, 0), cut)
    out.paste(base, (0, 0), shape)
    out.putalpha(cut)
    out.save('data/keywords/sticker/' + os.path.basename(path), 'WEBP', quality=82, method=6)
