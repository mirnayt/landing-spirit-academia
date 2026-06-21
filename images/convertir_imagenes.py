"""Convierte HEIC/JPEG fuente a JPG optimizados para la landing."""
from pathlib import Path
from PIL import Image
from pi_heif import register_heif_opener

register_heif_opener()

BASE = Path(__file__).resolve().parent

APOYO = {
    "apoyo-verano.jpg": "verano_para curso.HEIC",
    "apoyo-dibujo.jpg": "apoyo_dibujo.jpeg",
    "apoyo-color.jpg": "Teoria_color_para curso.HEIC",
}

CARRUSEL = [
    # Verano (6)
    "Curso_verano_evidencia.HEIC",
    "Verano_evidencia.HEIC",
    "Verano_evidencias.HEIC",
    "Verano evidencias.HEIC",
    "Verano_evidencias (2).HEIC",
    "Verano_evidencias (3).HEIC",
    # Dibujo (9)
    "Dibujo_evidencia.HEIC",
    "Dibujo_evidencia_3.HEIC",
    "Evidencia_dibujo4.jpeg",
    "Evidencia_dibujo5.jpeg",
    "Evidencia_dibuo6.jpeg",
    "Evidencia_dibujo7.jpeg",
    "Evidencia_dibujo8.jpeg",
    "Evidencia_dibujo9.jpeg",
    "DIbujo.jpeg",
    # Color (4)
    "Teoria_color_evidencia.jpeg",
    "Teoria_color_evidencias.jpeg",
    "Teorica_color_evidencias.jpeg",
    "Teoriacolor.jpeg",
]


def convert(src: Path, dst: Path, max_width: int = 1200, quality: int = 85) -> None:
    img = Image.open(src)
    if img.mode not in ("RGB", "L"):
        img = img.convert("RGB")
    w, h = img.size
    if w > max_width:
        img = img.resize((max_width, int(h * max_width / w)), Image.Resampling.LANCZOS)
    img.save(dst, "JPEG", quality=quality, optimize=True)
    print(f"{src.name} -> {dst.name}")


def main() -> None:
    for out_name, src_name in APOYO.items():
        src = BASE / src_name
        if not src.exists():
            print(f"SKIP apoyo (no existe): {src_name}")
            continue
        convert(src, BASE / out_name)
    for i, src_name in enumerate(CARRUSEL, 1):
        src = BASE / src_name
        if not src.exists():
            print(f"SKIP carrusel (no existe): {src_name}")
            continue
        convert(src, BASE / f"evidencia-{i:02d}.jpg")
    print("Listo.")


if __name__ == "__main__":
    main()
