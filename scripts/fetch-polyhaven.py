#!/usr/bin/env python3
"""
Poly Haven CC0 Asset Fetcher (3D Models, HDRIs, PBR Textures)
Zero API key required — 100% CC0 public domain assets from https://polyhaven.com
"""
import argparse
import json
import os
import sys
import urllib.parse
import urllib.request

API_BASE = "https://api.polyhaven.com"
HEADERS = {"User-Agent": "Antigravity-Motion-Studio/1.0"}


def get_json(url: str):
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.loads(resp.read().decode("utf-8"))


def download_file(url: str, dest: str):
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=60) as resp, open(dest, "wb") as f:
        while True:
            chunk = resp.read(65536)
            if not chunk:
                break
            f.write(chunk)
    return os.path.getsize(dest)


def cmd_search(args):
    assets = get_json(f"{API_BASE}/assets?t={urllib.parse.quote(args.type)}")
    q = (args.query or "").lower().strip()
    matches = []
    for asset_id, meta in assets.items():
        hay = " ".join([
            asset_id,
            meta.get("name", ""),
            " ".join(meta.get("tags", [])),
            " ".join(meta.get("categories", [])),
        ]).lower()
        if not q or all(tok in hay for tok in q.split()):
            matches.append((meta.get("download_count", 0), asset_id, meta))
    matches.sort(reverse=True, key=lambda x: x[0])
    print(f"Found {len(matches)} CC0 {args.type} matching '{args.query}':\n")
    for dl, asset_id, meta in matches[: args.limit]:
        cats = ", ".join(meta.get("categories", [])[:3])
        print(f"  {asset_id:32s} | {meta.get('name', ''):30s} | [{cats}] ({dl:,} dls)")


def cmd_download(args):
    asset_id = args.asset_id
    info = get_json(f"{API_BASE}/info/{urllib.parse.quote(asset_id)}")
    files = get_json(f"{API_BASE}/files/{urllib.parse.quote(asset_id)}")
    asset_type = info.get("type")  # 0=hdri, 1=texture, 2=model
    res = args.res

    if asset_type == 0:  # HDRI
        out_dir = args.out or f"/workspaces/work/studio/public/assets/hdri"
        hdr_node = files.get("hdri", {}).get(res, {}).get("hdr")
        if not hdr_node:
            avail = list(files.get("hdri", {}).keys())
            sys.exit(f"Resolution '{res}' not found. Available: {avail}")
        url = hdr_node["url"]
        dest = os.path.join(out_dir, f"{asset_id}_{res}.hdr")
        sz = download_file(url, dest)
        print(f"Downloaded HDRI: {dest} ({sz/1e6:.2f} MB)")

    elif asset_type == 2:  # 3D Model (GLTF)
        out_dir = args.out or f"/workspaces/work/studio/public/assets/models/{asset_id}"
        gltf_node = files.get("gltf", {}).get(res, {}).get("gltf")
        if not gltf_node:
            avail = list(files.get("gltf", {}).keys())
            sys.exit(f"GLTF resolution '{res}' not found. Available: {avail}")
        main_url = gltf_node["url"]
        main_name = os.path.basename(urllib.parse.urlparse(main_url).path)
        main_dest = os.path.join(out_dir, main_name)
        sz = download_file(main_url, main_dest)
        print(f"Downloaded GLTF: {main_dest} ({sz/1e3:.1f} KB)")
        for rel_path, inc in gltf_node.get("include", {}).items():
            inc_dest = os.path.join(out_dir, rel_path)
            isz = download_file(inc["url"], inc_dest)
            print(f"  + {rel_path} ({isz/1e3:.1f} KB)")

    elif asset_type == 1:  # PBR Texture
        out_dir = args.out or f"/workspaces/work/studio/public/assets/textures/{asset_id}"
        want_maps = ["Diffuse", "Rough", "nor_gl", "arm", "Displacement", "bump"]
        downloaded = 0
        for m in want_maps:
            if m in files and res in files[m]:
                fmt = "jpg" if "jpg" in files[m][res] else "png" if "png" in files[m][res] else next(iter(files[m][res]))
                node = files[m][res][fmt]
                fname = os.path.basename(urllib.parse.urlparse(node["url"]).path)
                dest = os.path.join(out_dir, fname)
                sz = download_file(node["url"], dest)
                print(f"Downloaded {m:12s}: {dest} ({sz/1e3:.1f} KB)")
                downloaded += 1
        if downloaded == 0:
            sys.exit(f"No standard maps downloaded for {asset_id} at res {res}.")
    else:
        sys.exit(f"Unsupported Poly Haven asset type: {asset_type}")


def main():
    p = argparse.ArgumentParser(description="Search and download CC0 3D/HDRI/PBR assets from Poly Haven")
    sub = p.add_subparsers(dest="cmd", required=True)

    ps = sub.add_parser("search", help="Search CC0 assets")
    ps.add_argument("type", choices=["hdris", "models", "textures"])
    ps.add_argument("query", nargs="?", default="")
    ps.add_argument("--limit", type=int, default=15)
    ps.set_defaults(func=cmd_search)

    pd = sub.add_parser("download", help="Download a CC0 asset by ID")
    pd.add_argument("asset_id")
    pd.add_argument("--res", default="2k", choices=["1k", "2k", "4k"])
    pd.add_argument("--out", default=None)
    pd.set_defaults(func=cmd_download)

    args = p.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
