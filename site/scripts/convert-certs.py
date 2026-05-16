"""Convert certificate PDFs to high-quality PNG (full page, no crop)."""
import json
import sys
from pathlib import Path

try:
    import fitz  # PyMuPDF
except ImportError:
    print("Installing PyMuPDF...")
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pymupdf", "-q"])
    import fitz

SITE = Path(__file__).resolve().parent.parent
CERT_SRC = SITE.parent / "certeficate"
CERT_OUT = SITE / "public" / "certs"
MANIFEST_PATH = SITE / "public" / "manifest.json"

# 3x scale ≈ 216 DPI for A4 — good for screen + print preview
SCALE = 3


def pdf_to_png(pdf_path: Path, out_path: Path) -> list[str]:
    doc = fitz.open(pdf_path)
    outputs = []
    for i, page in enumerate(doc):
        rect = page.rect
        mat = fitz.Matrix(SCALE, SCALE)
        pix = page.get_pixmap(matrix=mat, alpha=False)
        if len(doc) == 1:
            target = out_path
        else:
            target = out_path.with_stem(f"{out_path.stem}-p{i + 1}")
        pix.save(str(target))
        outputs.append(str(target))
        print(f"  -> {target.name} ({pix.width}x{pix.height}px)")
    doc.close()
    return outputs


def main():
    CERT_OUT.mkdir(parents=True, exist_ok=True)
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8")) if MANIFEST_PATH.exists() else {"certificates": []}

    pdf_entries = [c for c in manifest.get("certificates", []) if c.get("type") == "pdf"]
    if not pdf_entries:
        # Also scan folder directly
        for pdf in CERT_SRC.glob("*.pdf"):
            slug = pdf.stem.replace(" ", "-").lower()
            pdf_entries.append({"id": slug, "original": pdf.name, "pdfPath": str(pdf)})

    updated = []
    for entry in manifest.get("certificates", []):
        if entry.get("type") != "pdf":
            updated.append(entry)
            continue
        pdf_path = Path(entry.get("pdfPath") or CERT_SRC / entry["original"])
        if not pdf_path.exists():
            print(f"SKIP missing: {pdf_path}")
            continue
        out_base = CERT_OUT / f"{entry['id']}.png"
        print(f"Converting {pdf_path.name}...")
        paths = pdf_to_png(pdf_path, out_base)
        for idx, p in enumerate(paths):
            p_path = Path(p)
            rel = f"/certs/{p_path.name}"
            updated.append({
                "id": entry["id"] if idx == 0 else f"{entry['id']}-p{idx + 1}",
                "src": rel,
                "type": "image",
                "original": entry["original"],
                "title": entry.get("title") or entry["original"].replace(".pdf", ""),
            })

    # Rebuild certificate list from PNG on disk + converted PDFs (no duplicates)
    final = [c for c in manifest.get("certificates", []) if c.get("type") == "image" and not c.get("original", "").endswith(".pdf")]
    seen = {c["src"] for c in final}
    for entry in updated:
        if entry["src"] not in seen:
            final.append(entry)
            seen.add(entry["src"])

    # Enrich titles
    titles = {
        "20260515_225814_lmc_8.4": "TurkicSkills 2025 — Graphic Design Technology",
        "coursera-2bc0l0qsttzi": "Adobe × Coursera — Graphic Design",
        "coursera-otyngkg3g5ko": "Adobe × Coursera — Design Fundamentals with AI",
    }
    for c in final:
        if not c.get("title"):
            c["title"] = titles.get(
                c["id"],
                c.get("original", c["id"]).replace("-", " ").replace("_", " "),
            )

    manifest["certificates"] = final
    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print(f"\nDone. {len(final)} certificate images in manifest.")


if __name__ == "__main__":
    main()
