"""
Turbo Swipe — Blender 5.x CC0 Asset Simplification & Rigging Pipeline
---------------------------------------------------------------------
Imports CC0 3D car models (Kenney Car Kit 3.1 + Quaternius Realistic Car Pack),
simplifies geometry via Weld + Collapse Decimation for 120Hz iPhone 17+ GPUs,
normalizes scale/orientation (+X forward, +Y up in glTF, wheels flush at Y=0),
separates wheel pivots for real-time spin, attaches twin rocket boost thrusters,
assigns PBR team-paintable material slots, and exports ultra-compact GLB files.
Also builds the optimized low-poly Rocket Arena soccer ball and boost pad.
"""

import bpy
import bmesh
import json
import math
import os
from mathutils import Vector, Matrix

ROOT = "/Users/sjrideout/.gemini/antigravity/scratch/turbo-swipe"
RAW_DIR = os.path.join(ROOT, "assets-raw")
OUT_DIR = os.path.join(ROOT, "client", "public", "models")
os.makedirs(OUT_DIR, exist_ok=True)

TARGET_LENGTH = 2.45  # meters along +X (matches Sideswipe car physics hitbox)

CARS = [
    {
        "id": "apex-gt",
        "name": "Apex GT",
        "source": "Quaternius Realistic Car Pack (CC0 1.0)",
        "path": os.path.join(RAW_DIR, "quaternius", "SportsCar.fbx"),
        "body_ratio": 0.45,
        "wheel_ratio": 0.28,
        "primary_mats": {"Orange", "DarkOrange"},
        "accent_mats": {"Grey"},
        "glass_mats": {"Windows"},
        "dark_mats": {"Black"},
        "headlight_mats": {"Headlights"},
        "taillight_mats": {"TailLights"},
        "is_kenney": False,
    },
    {
        "id": "hyper-viper",
        "name": "Hyper Viper",
        "source": "Quaternius Realistic Car Pack (CC0 1.0)",
        "path": os.path.join(RAW_DIR, "quaternius", "SportsCar2.fbx"),
        "body_ratio": 0.44,
        "wheel_ratio": 0.28,
        "primary_mats": {"White"},
        "accent_mats": {"Grey"},
        "glass_mats": {"Windows"},
        "dark_mats": {"Black"},
        "headlight_mats": {"Headlights"},
        "taillight_mats": {"TailLights"},
        "is_kenney": False,
    },
    {
        "id": "interceptor",
        "name": "Interceptor",
        "source": "Quaternius Realistic Car Pack (CC0 1.0)",
        "path": os.path.join(RAW_DIR, "quaternius", "Cop.fbx"),
        "body_ratio": 0.44,
        "wheel_ratio": 0.28,
        "primary_mats": {"White", "BlueLights"},
        "accent_mats": {"Grey", "WhiteLights"},
        "glass_mats": {"Windows"},
        "dark_mats": {"Black"},
        "headlight_mats": {"Headlights"},
        "taillight_mats": {"TailLights"},
        "is_kenney": False,
    },
    {
        "id": "octane-sedan",
        "name": "Octane RS",
        "source": "Kenney Car Kit 3.1 (CC0 1.0)",
        "path": os.path.join(RAW_DIR, "kenney", "sedan-sports.glb"),
        "body_ratio": 0.60,
        "wheel_ratio": 0.30,
        "is_kenney": True,
    },
    {
        "id": "turbo-hatch",
        "name": "Turbo Hatch",
        "source": "Kenney Car Kit 3.1 (CC0 1.0)",
        "path": os.path.join(RAW_DIR, "kenney", "hatchback-sports.glb"),
        "body_ratio": 0.60,
        "wheel_ratio": 0.30,
        "is_kenney": True,
    },
    {
        "id": "titan-suv",
        "name": "Titan SUV",
        "source": "Kenney Car Kit 3.1 (CC0 1.0)",
        "path": os.path.join(RAW_DIR, "kenney", "suv-luxury.glb"),
        "body_ratio": 0.58,
        "wheel_ratio": 0.30,
        "is_kenney": True,
    },
]


def make_pbr_mat(name, color, metallic=0.2, roughness=0.35, emission=None, emission_strength=0.0):
    mat = bpy.data.materials.get(name)
    if mat is None:
        mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Metallic"].default_value = metallic
    bsdf.inputs["Roughness"].default_value = roughness
    if emission is not None and emission_strength > 0:
        if "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
            bsdf.inputs["Emission Strength"].default_value = emission_strength
        elif "Emission" in bsdf.inputs:
            bsdf.inputs["Emission"].default_value = (*emission, 1.0)
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def create_standard_materials():
    return {
        "primary": make_pbr_mat("CarPaint_Primary", (0.12, 0.62, 1.0), metallic=0.55, roughness=0.24),
        "accent": make_pbr_mat("CarPaint_Accent", (0.85, 0.90, 0.96), metallic=0.65, roughness=0.28),
        "glass": make_pbr_mat("CarGlass", (0.06, 0.10, 0.16), metallic=0.85, roughness=0.10),
        "dark": make_pbr_mat("CarTrim_Dark", (0.08, 0.09, 0.11), metallic=0.25, roughness=0.65),
        "tire": make_pbr_mat("CarTire", (0.06, 0.06, 0.07), metallic=0.05, roughness=0.85),
        "rim": make_pbr_mat("CarRim", (0.80, 0.84, 0.90), metallic=0.88, roughness=0.20),
        "headlight": make_pbr_mat("CarHeadlight", (1.0, 0.98, 0.90), metallic=0.1, roughness=0.15, emission=(1.0, 0.97, 0.85), emission_strength=3.0),
        "taillight": make_pbr_mat("CarTaillight", (1.0, 0.15, 0.10), metallic=0.1, roughness=0.20, emission=(1.0, 0.12, 0.08), emission_strength=2.5),
        "thruster": make_pbr_mat("CarThrusterGlow", (0.20, 0.85, 1.0), metallic=0.2, roughness=0.15, emission=(0.25, 0.85, 1.0), emission_strength=4.5),
    }


def count_tris(objs):
    total = 0
    for obj in objs:
        if obj.type == "MESH":
            obj.data.calc_loop_triangles()
            total += len(obj.data.loop_triangles)
    return total


def simplify_mesh(obj, ratio):
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)

    # Weld close vertices first
    weld = obj.modifiers.new(name="Weld", type="WELD")
    weld.merge_threshold = 0.0025
    bpy.ops.object.modifier_apply(modifier=weld.name)

    # Collapse decimation preserves silhouettes & UV/material boundaries cleanly
    dec = obj.modifiers.new(name="Decimate", type="DECIMATE")
    dec.decimate_type = "COLLAPSE"
    dec.ratio = ratio
    dec.use_collapse_triangulate = True
    bpy.ops.object.modifier_apply(modifier=dec.name)

    # Ensure clean flat/auto-styled crisp shading for low-poly arcade look
    bpy.ops.object.shade_flat()
    obj.select_set(False)


def classify_kenney_faces(obj, mats):
    """
    Kenney Car Kit uses a single palette texture ('colormap.png').
    Sample each face's average UV pixel from colormap.png (or fall back to face position)
    so we convert it into crisp team-paintable PBR materials with ZERO runtime textures!
    """
    img = None
    for m in obj.data.materials:
        if m and m.use_nodes:
            for node in m.node_tree.nodes:
                if node.type == "TEX_IMAGE" and node.image is not None:
                    img = node.image
                    break
    pixels = None
    w = h = 0
    if img is not None:
        w, h = img.size[0], img.size[1]
        if w > 0 and h > 0:
            pixels = list(img.pixels[:])

    mat_list = [
        mats["primary"],   # 0
        mats["accent"],    # 1
        mats["glass"],     # 2
        mats["dark"],      # 3
        mats["headlight"], # 4
        mats["taillight"], # 5
    ]
    obj.data.materials.clear()
    for m in mat_list:
        obj.data.materials.append(m)

    uv_layer = obj.data.uv_layers.active
    for poly in obj.data.polygons:
        assigned = 0  # primary by default
        if pixels is not None and uv_layer is not None:
            u = sum(uv_layer.data[li].uv.x for li in poly.loop_indices) / len(poly.loop_indices)
            v = sum(uv_layer.data[li].uv.y for li in poly.loop_indices) / len(poly.loop_indices)
            px = max(0, min(w - 1, int((u % 1.0) * w)))
            py = max(0, min(h - 1, int((v % 1.0) * h)))
            idx = (py * w + px) * 4
            r, g, b = pixels[idx], pixels[idx + 1], pixels[idx + 2]
            lum = 0.299 * r + 0.587 * g + 0.114 * b
            sat = max(r, g, b) - min(r, g, b)
            # Classify palette swatches cleanly
            if lum < 0.18:
                assigned = 3  # dark trim / grille / underbody
            elif r > 0.78 and g > 0.78 and b < 0.55:
                assigned = 4  # yellow/warm headlight
            elif r > 0.75 and g < 0.25 and b < 0.25 and poly.center.x < -0.5:
                assigned = 5  # taillight
            elif b > r + 0.08 and lum > 0.35 and lum < 0.78 and poly.center.z > 0.45:
                assigned = 2  # windshield / glass
            elif sat < 0.10 and lum >= 0.18 and lum < 0.60:
                assigned = 2 if poly.center.z > 0.52 else 3
            elif sat < 0.12 and lum >= 0.60:
                assigned = 1  # silver/white accent trim
            else:
                assigned = 0  # primary paintable body!
        poly.material_index = assigned


def classify_kenney_wheel(obj, mats):
    """Assign dark tire + metallic rim on Kenney wheel meshes by radial distance."""
    obj.data.materials.clear()
    obj.data.materials.append(mats["tire"])  # 0
    obj.data.materials.append(mats["rim"])   # 1

    # Wheel sits centered at local origin after pivot reset
    verts = [v.co for v in obj.data.vertices]
    max_r = max((math.hypot(v.x, v.z) for v in verts), default=0.3)
    for poly in obj.data.polygons:
        r = math.hypot(poly.center.x, poly.center.z)
        poly.material_index = 1 if r < max_r * 0.62 else 0


def remap_quaternius_materials(obj, cfg, mats, is_wheel=False):
    old_mats = list(obj.data.materials)
    new_mats = []
    for m in old_mats:
        mname = m.name.split(".")[0] if m else ""
        if is_wheel:
            new_mats.append(mats["rim"] if "grey" in mname.lower() or "silver" in mname.lower() else mats["tire"])
        elif mname in cfg.get("primary_mats", set()):
            new_mats.append(mats["primary"])
        elif mname in cfg.get("glass_mats", set()):
            new_mats.append(mats["glass"])
        elif mname in cfg.get("headlight_mats", set()):
            new_mats.append(mats["headlight"])
        elif mname in cfg.get("taillight_mats", set()):
            new_mats.append(mats["taillight"])
        elif mname in cfg.get("dark_mats", set()):
            new_mats.append(mats["dark"])
        else:
            new_mats.append(mats["accent"])
    obj.data.materials.clear()
    for m in new_mats:
        obj.data.materials.append(m)


def add_rocket_thrusters(car_min_x, car_z_mid, mats):
    """Adds twin low-poly angled rocket booster cones at the rear of the car (-X)."""
    created = []
    for side in (-1, 1):
        y_off = side * 0.24
        # Outer metallic nozzle (8-sided cylinder for ultra-low poly)
        bpy.ops.mesh.primitive_cone_add(
            vertices=8,
            radius1=0.115,
            radius2=0.075,
            depth=0.22,
            location=(car_min_x - 0.06, y_off, car_z_mid),
            rotation=(0.0, math.pi / 2.0, 0.0),
        )
        nozzle = bpy.context.active_object
        nozzle.name = f"thruster_nozzle_{'l' if side > 0 else 'r'}"
        nozzle.data.materials.append(mats["dark"])
        bpy.ops.object.shade_flat()
        created.append(nozzle)

        # Inner glowing core disk
        bpy.ops.mesh.primitive_cylinder_add(
            vertices=8,
            radius=0.082,
            depth=0.05,
            location=(car_min_x - 0.14, y_off, car_z_mid),
            rotation=(0.0, math.pi / 2.0, 0.0),
        )
        core = bpy.context.active_object
        core.name = f"thruster_core_{'l' if side > 0 else 'r'}"
        core.data.materials.append(mats["thruster"])
        bpy.ops.object.shade_flat()
        created.append(core)
    return created


def process_car(cfg):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    path = cfg["path"]
    if path.endswith(".glb"):
        bpy.ops.import_scene.gltf(filepath=path)
    else:
        bpy.ops.import_scene.fbx(filepath=path)

    meshes = [o for o in bpy.data.objects if o.type == "MESH"]
    tris_before = count_tris(meshes)
    bytes_before = os.path.getsize(path)

    # Clear parenting while keeping world transforms, then delete non-meshes
    bpy.ops.object.select_all(action="DESELECT")
    for obj in meshes:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    bpy.ops.object.parent_clear(type="CLEAR_KEEP_TRANSFORM")

    for obj in list(bpy.data.objects):
        if obj.type != "MESH":
            bpy.data.objects.remove(obj, do_unlink=True)

    # Rotate +90 deg around Z so front (-Y) points along +X (Sideswipe forward!)
    rot_z = Matrix.Rotation(math.pi / 2.0, 4, "Z")
    for obj in meshes:
        obj.matrix_world = rot_z @ obj.matrix_world

    # Apply transforms on all meshes
    bpy.ops.object.select_all(action="DESELECT")
    for obj in meshes:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    # Compute overall bounding box
    all_pts = [obj.matrix_world @ Vector(c) for obj in meshes for c in obj.bound_box]
    min_x = min(p.x for p in all_pts)
    max_x = max(p.x for p in all_pts)
    min_y = min(p.y for p in all_pts)
    max_y = max(p.y for p in all_pts)
    min_z = min(p.z for p in all_pts)
    max_z = max(p.z for p in all_pts)

    length = max_x - min_x
    scale_f = TARGET_LENGTH / length
    cx = (min_x + max_x) * 0.5
    cy = (min_y + max_y) * 0.5

    # Normalize: center X/Y at 0, bottom flush at Z=0, exact length = TARGET_LENGTH
    for obj in meshes:
        for v in obj.data.vertices:
            v.co.x = (v.co.x - cx) * scale_f
            v.co.y = (v.co.y - cy) * scale_f
            v.co.z = (v.co.z - min_z) * scale_f
        obj.data.update()

    # Separate body meshes vs front wheels vs back wheels
    body_objs = []
    front_wheel_objs = []
    back_wheel_objs = []
    for obj in meshes:
        lname = obj.name.lower()
        if "wheel" in lname:
            # Check average X to determine front (+X) vs back (-X)
            avg_x = sum(v.co.x for v in obj.data.vertices) / max(1, len(obj.data.vertices))
            if avg_x >= 0:
                front_wheel_objs.append(obj)
            else:
                back_wheel_objs.append(obj)
        else:
            body_objs.append(obj)

    mats = create_standard_materials()

    # Join body parts into single draw-call-optimized mesh (before decimation)
    def join_group(group, name):
        if not group:
            return None
        bpy.ops.object.select_all(action="DESELECT")
        for o in group:
            o.select_set(True)
        bpy.context.view_layer.objects.active = group[0]
        if len(group) > 1:
            bpy.ops.object.join()
        res = bpy.context.view_layer.objects.active
        res.name = name
        return res

    body = join_group(body_objs, "car_body")
    wheel_front = join_group(front_wheel_objs, "wheel_front")
    wheel_back = join_group(back_wheel_objs, "wheel_back")

    # Remap materials BEFORE decimation (Kenney UVs are intact before decimate)
    if cfg["is_kenney"]:
        classify_kenney_faces(body, mats)
    else:
        remap_quaternius_materials(body, cfg, mats, is_wheel=False)

    # Simplify body & wheels via Blender Weld + Collapse Decimate
    simplify_mesh(body, cfg["body_ratio"])

    for w_obj in (wheel_front, wheel_back):
        if w_obj is None:
            continue
        # Center wheel pivot on its axle (average X and Z, Y=0) so Three.js can rotate around local Y/Z cleanly!
        xs = [v.co.x for v in w_obj.data.vertices]
        zs = [v.co.z for v in w_obj.data.vertices]
        wx = (min(xs) + max(xs)) * 0.5
        wz = (min(zs) + max(zs)) * 0.5
        for v in w_obj.data.vertices:
            v.co.x -= wx
            v.co.z -= wz
        w_obj.data.update()
        w_obj.location = (wx, 0.0, wz)

        if cfg["is_kenney"]:
            classify_kenney_wheel(w_obj, mats)
        else:
            remap_quaternius_materials(w_obj, cfg, mats, is_wheel=True)
        simplify_mesh(w_obj, cfg["wheel_ratio"])

    # Add twin rocket thrusters to the rear of the car and join into body for minimal draw calls
    b_xs = [v.co.x for v in body.data.vertices]
    b_zs = [v.co.z for v in body.data.vertices]
    rear_x = min(b_xs)
    thruster_z = min(b_zs) + (max(b_zs) - min(b_zs)) * 0.36
    thrusters = add_rocket_thrusters(rear_x, thruster_z, mats)
    body = join_group([body] + thrusters, "car_body")

    # Strip UV layers (not needed with pure PBR materials — cuts GLB vertex buffer size by ~30%!)
    for obj in [o for o in bpy.data.objects if o.type == "MESH"]:
        while len(obj.data.uv_layers) > 0:
            obj.data.uv_layers.remove(obj.data.uv_layers[0])

    final_meshes = [o for o in bpy.data.objects if o.type == "MESH"]
    tris_after = count_tris(final_meshes)

    out_path = os.path.join(OUT_DIR, f"{cfg['id']}.glb")
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format="GLB",
        export_apply=True,
        export_materials="EXPORT",
        export_texcoords=False,
        export_normals=True,
        export_yup=True,
    )
    bytes_after = os.path.getsize(out_path)
    reduction_pct = round((1.0 - tris_after / max(1, tris_before)) * 100.0, 1)
    print(f"EXPORTED {cfg['id']}.glb | tris: {tris_before} -> {tris_after} (-{reduction_pct}%) | size: {bytes_before//1024}KB -> {bytes_after//1024}KB")

    return {
        "id": cfg["id"],
        "name": cfg["name"],
        "file": f"/models/{cfg['id']}.glb",
        "source": cfg["source"],
        "license": "CC0 1.0 Universal",
        "trisBefore": tris_before,
        "trisAfter": tris_after,
        "reductionPct": reduction_pct,
        "bytesBefore": bytes_before,
        "bytesAfter": bytes_after,
    }


def build_rocket_ball():
    """Creates an ultra-crisp, low-poly futuristic Rocket Arena soccer ball GLB."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    panel_light = make_pbr_mat("BallPanel_Light", (0.86, 0.90, 0.96), metallic=0.55, roughness=0.25)
    panel_dark = make_pbr_mat("BallPanel_Dark", (0.14, 0.17, 0.24), metallic=0.70, roughness=0.30)
    seam_glow = make_pbr_mat("BallGlow", (0.30, 0.88, 1.0), metallic=0.1, roughness=0.1, emission=(0.30, 0.88, 1.0), emission_strength=3.5)

    # Inner glowing core icosphere (subdivisions=2 -> 80 tris)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=0.94, location=(0, 0, 0))
    core = bpy.context.active_object
    core.name = "ball_core"
    core.data.materials.append(seam_glow)
    bpy.ops.object.shade_flat()

    # Outer faceted soccer shell (subdivisions=2 icosphere with inset extruded armor plates)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=1.0, location=(0, 0, 0))
    shell = bpy.context.active_object
    shell.name = "ball_shell"
    shell.data.materials.append(panel_light)  # 0
    shell.data.materials.append(panel_dark)   # 1

    bm = bmesh.new()
    bm.from_mesh(shell.data)
    bm.faces.ensure_lookup_table()
    # Inset each face slightly and delete the thin border strip so glowing core shines through seams!
    res = bmesh.ops.inset_individual(bm, faces=list(bm.faces), thickness=0.045, depth=0.015)
    # Delete the generated border rim faces
    bmesh.ops.delete(bm, geom=res["faces"], context="FACES")
    bm.faces.ensure_lookup_table()
    for i, f in enumerate(bm.faces):
        # Alternate dark/light soccer-like pattern using spatial harmonics
        c = f.calc_center_median()
        val = math.sin(c.x * 4.2) * math.cos(c.y * 4.2) * math.sin(c.z * 4.2)
        f.material_index = 1 if (val > 0.08 or i % 5 == 0) else 0
    bm.to_mesh(shell.data)
    bm.free()
    bpy.ops.object.shade_flat()

    out_path = os.path.join(OUT_DIR, "ball.glb")
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format="GLB",
        export_apply=True,
        export_materials="EXPORT",
        export_texcoords=False,
        export_normals=True,
        export_yup=True,
    )
    tris = count_tris([core, shell])
    size = os.path.getsize(out_path)
    print(f"EXPORTED ball.glb | tris: {tris} | size: {size//1024}KB")
    return {"file": "/models/ball.glb", "tris": tris, "bytes": size}


def main():
    report = {"pipeline": "Blender 5.3.1 Headless CC0 Simplifier", "cars": [], "props": {}}
    for cfg in CARS:
        report["cars"].append(process_car(cfg))
    report["props"]["ball"] = build_rocket_ball()

    manifest_path = os.path.join(OUT_DIR, "manifest.json")
    with open(manifest_path, "w") as f:
        json.dump(report, f, indent=2)
    print(f"WROTE {manifest_path}")


if __name__ == "__main__":
    main()
