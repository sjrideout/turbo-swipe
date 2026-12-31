"""
Turbo Swipe — Blender 5.x CC0 Asset Simplification, UV Wrap & Custom Fleet Pipeline
-----------------------------------------------------------------------------------
1. Imports 6 CC0 1.0 car models (Quaternius Realistic Car Pack + Kenney Car Kit 3.1),
   simplifies geometry via Weld + Collapse Decimate, normalizes scale & +X forward,
   generates clean side/top planar wrap UVs for 67LORD sponsor racing liveries,
   separates wheel pivots, and attaches twin rocket thrusters.
2. Builds `mega-hummer.glb`: Monster-Truck Hummer based on CC0 Titan SUV lifted on
   massive oversized knobby monster tires, chrome bull-bar, roof lightbar, and quad thrusters.
3. Builds `hex-crawler.glb`: 6-legged articulated sci-fi spider/crawler mech with two
   alternating tripod gait leg groups (`legs_a`, `legs_b`) for live walking animation + twin jetpack.
4. Builds `ball.glb`: Faceted low-poly glowing Rocket Arena soccer ball.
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

TARGET_LENGTH = 2.45

CARS = [
    {
        "id": "apex-gt",
        "name": "Apex GT",
        "source": "Quaternius Realistic Car Pack (CC0 1.0)",
        "path": os.path.join(RAW_DIR, "quaternius", "SportsCar.fbx"),
        "body_ratio": 0.76,
        "wheel_ratio": 0.92,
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
        "body_ratio": 0.76,
        "wheel_ratio": 0.92,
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
        "body_ratio": 0.76,
        "wheel_ratio": 0.92,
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
        "body_ratio": 0.85,
        "wheel_ratio": 0.95,
        "is_kenney": True,
    },
    {
        "id": "turbo-hatch",
        "name": "Turbo Hatch",
        "source": "Kenney Car Kit 3.1 (CC0 1.0)",
        "path": os.path.join(RAW_DIR, "kenney", "hatchback-sports.glb"),
        "body_ratio": 0.85,
        "wheel_ratio": 0.95,
        "is_kenney": True,
    },
    {
        "id": "titan-suv",
        "name": "Titan SUV",
        "source": "Kenney Car Kit 3.1 (CC0 1.0)",
        "path": os.path.join(RAW_DIR, "kenney", "suv-luxury.glb"),
        "body_ratio": 0.85,
        "wheel_ratio": 0.95,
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
        "primary": make_pbr_mat("CarPaint_Primary", (0.12, 0.62, 1.0), metallic=0.55, roughness=0.22),
        "accent": make_pbr_mat("CarPaint_Accent", (0.88, 0.92, 0.98), metallic=0.72, roughness=0.22),
        "glass": make_pbr_mat("CarGlass", (0.06, 0.10, 0.16), metallic=0.88, roughness=0.08),
        "dark": make_pbr_mat("CarTrim_Dark", (0.08, 0.09, 0.12), metallic=0.30, roughness=0.60),
        "tire": make_pbr_mat("CarTire", (0.06, 0.06, 0.07), metallic=0.05, roughness=0.85),
        "rim": make_pbr_mat("CarRim", (0.82, 0.86, 0.92), metallic=0.90, roughness=0.18),
        "headlight": make_pbr_mat("CarHeadlight", (1.0, 0.98, 0.90), metallic=0.1, roughness=0.15, emission=(1.0, 0.97, 0.85), emission_strength=3.2),
        "taillight": make_pbr_mat("CarTaillight", (1.0, 0.15, 0.10), metallic=0.1, roughness=0.20, emission=(1.0, 0.12, 0.08), emission_strength=2.8),
        "thruster": make_pbr_mat("CarThrusterGlow", (0.20, 0.85, 1.0), metallic=0.2, roughness=0.15, emission=(0.25, 0.85, 1.0), emission_strength=4.5),
    }


def count_tris(objs):
    total = 0
    for obj in objs:
        if obj.type == "MESH":
            obj.data.calc_loop_triangles()
            total += len(obj.data.loop_triangles)
    return total


def generate_wrap_uvs(obj):
    """
    Projects crisp side-view + top-view wrap UVs onto car body so racing stripes,
    67LORD fake sponsor logos, and door numbers render sharp & readable from the Sideswipe camera!
    """
    mesh = obj.data
    while len(mesh.uv_layers) > 0:
        mesh.uv_layers.remove(mesh.uv_layers[0])
    uv_layer = mesh.uv_layers.new(name="WrapUV")

    verts = mesh.vertices
    xs = [v.co.x for v in verts]
    ys = [v.co.y for v in verts]
    zs = [v.co.z for v in verts]
    min_x, max_x = min(xs, default=-1.2), max(xs, default=1.2)
    min_y, max_y = min(ys, default=-0.6), max(ys, default=0.6)
    min_z, max_z = min(zs, default=0.0), max(zs, default=1.0)
    span_x = max(0.01, max_x - min_x)
    span_y = max(0.01, max_y - min_y)
    span_z = max(0.01, max_z - min_z)

    for poly in mesh.polygons:
        n = poly.normal
        is_top = abs(n.z) > 0.62
        is_back_side = n.y > 0.0
        for li in poly.loop_indices:
            v = verts[mesh.loops[li].vertex_index].co
            u_raw = (v.x - min_x) / span_x
            if is_top:
                # Blender glTF exporter flips V (v_gltf = 1 - v_blender).
                # Top/hood/roof maps to TOP half of canvas (v_gltf in [0.02, 0.46] => v_blender in [0.54, 0.98])
                u = u_raw
                y_norm = (v.y - min_y) / span_y
                vv = 0.54 + y_norm * 0.44
            else:
                # Side doors map to BOTTOM half of canvas (v_gltf in [0.52, 0.98] => v_blender in [0.02, 0.48])
                # Top of door (z_norm=1) -> v_blender=0.48 (v_gltf=0.52, top of lower half!)
                # Bottom of door (z_norm=0) -> v_blender=0.02 (v_gltf=0.98, bottom of lower half!)
                # Mirror u on back side so sponsor text reads left-to-right on BOTH sides!
                u = (1.0 - u_raw) if is_back_side else u_raw
                z_norm = (v.z - min_z) / span_z
                vv = 0.02 + z_norm * 0.46
            uv_layer.data[li].uv = (u, vv)


def smooth_with_creases(obj, split_angle_deg=38.0):
    """
    Smooth-shades curved car panels & circular tires while keeping crisp automotive
    body creases (pillars, bumpers, tire sidewalls) sharp via Edge Split!
    Eliminates faceted triangle glare under high-gloss clearcoat reflections.
    """
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.shade_smooth()
    es = obj.modifiers.new(name="EdgeSplit", type="EDGE_SPLIT")
    es.use_edge_angle = True
    es.split_angle = math.radians(split_angle_deg)
    bpy.ops.object.modifier_apply(modifier=es.name)
    obj.select_set(False)


def simplify_mesh(obj, ratio, split_angle_deg=38.0):
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    weld = obj.modifiers.new(name="Weld", type="WELD")
    weld.merge_threshold = 0.002
    bpy.ops.object.modifier_apply(modifier=weld.name)
    if ratio < 0.98:
        dec = obj.modifiers.new(name="Decimate", type="DECIMATE")
        dec.decimate_type = "COLLAPSE"
        dec.ratio = ratio
        dec.use_collapse_triangulate = False
        bpy.ops.object.modifier_apply(modifier=dec.name)
    obj.select_set(False)
    smooth_with_creases(obj, split_angle_deg)


def classify_kenney_faces(obj, mats):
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

    mat_list = [mats["primary"], mats["accent"], mats["glass"], mats["dark"], mats["headlight"], mats["taillight"]]
    obj.data.materials.clear()
    for m in mat_list:
        obj.data.materials.append(m)

    uv_layer = obj.data.uv_layers.active
    zs = [v.co.z for v in obj.data.vertices]
    xs = [v.co.x for v in obj.data.vertices]
    min_z, max_z = min(zs), max(zs)
    min_x, max_x = min(xs), max(xs)
    span_z = max(max_z - min_z, 0.001)
    span_x = max(max_x - min_x, 0.001)

    for poly in obj.data.polygons:
        assigned = 0
        z_rel = (poly.center.z - min_z) / span_z
        x_rel = (poly.center.x - min_x) / span_x
        if pixels is not None and uv_layer is not None:
            u = sum(uv_layer.data[li].uv.x for li in poly.loop_indices) / len(poly.loop_indices)
            v = sum(uv_layer.data[li].uv.y for li in poly.loop_indices) / len(poly.loop_indices)
            px = max(0, min(w - 1, int((u % 1.0) * w)))
            py = max(0, min(h - 1, int((v % 1.0) * h)))
            idx = (py * w + px) * 4
            r, g, b = pixels[idx], pixels[idx + 1], pixels[idx + 2]
            lum = 0.299 * r + 0.587 * g + 0.114 * b
            sat = max(r, g, b) - min(r, g, b)

            is_greenhouse = 0.58 < z_rel < 0.94 and abs(poly.normal.z) < 0.72
            if lum < 0.26 and z_rel < 0.55:
                assigned = 3  # dark lower trim / undercarriage / wheel wells
            elif x_rel > 0.88 and poly.normal.x > 0.45 and lum > 0.72:
                assigned = 4  # front headlights only
            elif x_rel < 0.12 and poly.normal.x < -0.45 and r > 0.65 and g < 0.35:
                assigned = 5  # rear taillights only
            elif is_greenhouse and (
                (b >= r - 0.02 and sat < 0.25)
                or lum > 0.84
                or lum < 0.34
            ):
                assigned = 2  # windshield, rear window & side cabin glass!
            elif sat < 0.14 and lum < 0.52 and z_rel < 0.52:
                assigned = 3  # slate/grey lower bumpers & rocker panels
            elif sat < 0.14 and lum >= 0.78 and z_rel < 0.55:
                assigned = 1  # metallic bumper accent
            else:
                assigned = 0  # primary wrap-mapped body paint (doors, hood, fenders, roof!)
        poly.material_index = assigned


def classify_kenney_wheel(obj, mats):
    obj.data.materials.clear()
    obj.data.materials.append(mats["tire"])
    obj.data.materials.append(mats["rim"])
    verts = [v.co for v in obj.data.vertices]
    max_r = max((math.hypot(v.x, v.z) for v in verts), default=0.3)
    for poly in obj.data.polygons:
        r = math.hypot(poly.center.x, poly.center.z)
        poly.material_index = 1 if r < max_r * 0.62 else 0


def remap_quaternius_materials(obj, cfg, mats, is_wheel=False):
    # Replace slots IN PLACE so every polygon preserves its exact original material_index
    # (never call materials.clear(), which resets all faces to slot 0!)
    for idx, m in enumerate(list(obj.data.materials)):
        mname = m.name.split(".")[0] if m else ""
        if is_wheel:
            target = mats["rim"] if "grey" in mname.lower() or "silver" in mname.lower() else mats["tire"]
        elif mname in cfg.get("primary_mats", set()):
            target = mats["primary"]
        elif mname in cfg.get("glass_mats", set()):
            target = mats["glass"]
        elif mname in cfg.get("headlight_mats", set()):
            target = mats["headlight"]
        elif mname in cfg.get("taillight_mats", set()):
            target = mats["taillight"]
        elif mname in cfg.get("dark_mats", set()):
            target = mats["dark"]
        else:
            target = mats["accent"]
        obj.data.materials[idx] = target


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


def add_rocket_thrusters(car_min_x, car_z_mid, mats, y_offsets=(-0.24, 0.24), scale=1.0):
    created = []
    # Add smooth thrusters (16-segment dark housing cones + bright recessed glowing plasma cores facing -X!)
    for i, y_off in enumerate(y_offsets):
        bpy.ops.mesh.primitive_cone_add(
            vertices=16,
            radius1=0.125 * scale,
            radius2=0.095 * scale,
            depth=0.22 * scale,
            location=(car_min_x - 0.06 * scale, y_off, car_z_mid),
            rotation=(0.0, -math.pi / 2.0, 0.0),
        )
        nozzle = bpy.context.active_object
        nozzle.name = f"thruster_nozzle_{i}"
        nozzle.data.materials.append(mats["dark"])
        smooth_with_creases(nozzle, 40.0)
        created.append(nozzle)

        bpy.ops.mesh.primitive_cylinder_add(
            vertices=16,
            radius=0.092 * scale,
            depth=0.06 * scale,
            location=(car_min_x - 0.165 * scale, y_off, car_z_mid),
            rotation=(0.0, math.pi / 2.0, 0.0),
        )
        core = bpy.context.active_object
        core.name = f"thruster_core_{i}"
        core.data.materials.append(mats["thruster"])
        smooth_with_creases(core, 40.0)
        created.append(core)
    return created


def bake_vertex_ao(meshes):
    """
    Fast geometric Ambient Occlusion baked directly into each mesh's active COLOR_0
    attribute (zero runtime GPU cost!). Darkens under-chassis, wheel wells, crevices,
    and downward-facing surfaces so vehicles stay grounded even with shadows off.
    """
    for obj in meshes:
        mesh = obj.data
        if not mesh or len(mesh.vertices) == 0:
            continue
        # Remove any legacy vertex colors and create fresh BYTE_COLOR CORNER attribute
        while mesh.color_attributes:
            mesh.color_attributes.remove(mesh.color_attributes[0])
        col_attr = mesh.color_attributes.new(name="Col", type="BYTE_COLOR", domain="CORNER")
        mesh.color_attributes.active_color = col_attr
        mesh.color_attributes.render_color_index = 0

        is_wheel = "wheel" in obj.name.lower() or "leg" in obj.name.lower()
        mat_w = obj.matrix_world
        pts_w = [mat_w @ v.co for v in mesh.vertices]
        min_z = min(p.z for p in pts_w)
        max_z = max(p.z for p in pts_w)
        span_z = max(max_z - min_z, 0.001)

        # Precompute per-vertex AO in [0.58, 1.0]
        v_ao = []
        for idx, v in enumerate(mesh.vertices):
            pw = pts_w[idx]
            z_norm = max(0.0, min(1.0, (pw.z - min_z) / span_z))
            nw = (mat_w.to_3x3() @ v.normal).normalized()
            # Ground bounce occlusion (stronger near bottom & downward normals)
            ground_ao = 0.64 + 0.36 * min(1.0, z_norm * 1.45)
            normal_ao = 0.80 + 0.20 * max(-1.0, min(1.0, nw.z))
            # Wheel-arch cavity darkening on car bodies near front/rear axles
            arch_ao = 1.0
            if not is_wheel:
                for ax in (-0.78, 0.78):
                    d_ax = math.hypot(pw.x - ax, pw.z - 0.36)
                    if d_ax < 0.56:
                        arch_ao = min(arch_ao, 0.72 + 0.28 * (d_ax / 0.56))
            ao = max(0.56, min(1.0, ground_ao * normal_ao * arch_ao))
            v_ao.append(ao)

        for poly in mesh.polygons:
            for li in poly.loop_indices:
                vi = mesh.loops[li].vertex_index
                c = v_ao[vi]
                col_attr.data[li].color = (c, c, c, 1.0)


def export_draco_glb(out_path, include_uv=True, include_ao=True):
    """Exports GLB with Draco Level-6 mesh compression + baked Vertex AO!"""
    meshes = [o for o in bpy.data.objects if o.type == "MESH"]
    if include_ao:
        bake_vertex_ao(meshes)
    bpy.ops.export_scene.gltf(
        filepath=out_path,
        export_format="GLB",
        export_apply=True,
        export_materials="EXPORT",
        export_texcoords=include_uv,
        export_normals=True,
        export_yup=True,
        export_vertex_color="ACTIVE" if include_ao else "NONE",
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=6,
        export_draco_position_quantization=14,
        export_draco_normal_quantization=10,
        export_draco_texcoord_quantization=12,
        export_draco_color_quantization=8,
    )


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

    bpy.ops.object.select_all(action="DESELECT")
    for obj in meshes:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    bpy.ops.object.parent_clear(type="CLEAR_KEEP_TRANSFORM")

    for obj in list(bpy.data.objects):
        if obj.type != "MESH":
            bpy.data.objects.remove(obj, do_unlink=True)

    rot_z = Matrix.Rotation(math.pi / 2.0, 4, "Z")
    for obj in meshes:
        obj.matrix_world = rot_z @ obj.matrix_world

    bpy.ops.object.select_all(action="DESELECT")
    for obj in meshes:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    all_pts = [obj.matrix_world @ Vector(c) for obj in meshes for c in obj.bound_box]
    min_x, max_x = min(p.x for p in all_pts), max(p.x for p in all_pts)
    min_y, max_y = min(p.y for p in all_pts), max(p.y for p in all_pts)
    min_z = min(p.z for p in all_pts)

    scale_f = TARGET_LENGTH / (max_x - min_x)
    cx = (min_x + max_x) * 0.5
    cy = (min_y + max_y) * 0.5

    for obj in meshes:
        for v in obj.data.vertices:
            v.co.x = (v.co.x - cx) * scale_f
            v.co.y = (v.co.y - cy) * scale_f
            v.co.z = (v.co.z - min_z) * scale_f
        obj.data.update()

    body_objs, front_wheel_objs, back_wheel_objs = [], [], []
    for obj in meshes:
        if "wheel" in obj.name.lower():
            avg_x = sum(v.co.x for v in obj.data.vertices) / max(1, len(obj.data.vertices))
            (front_wheel_objs if avg_x >= 0 else back_wheel_objs).append(obj)
        else:
            body_objs.append(obj)

    mats = create_standard_materials()
    body = join_group(body_objs, "car_body")
    wheel_front = join_group(front_wheel_objs, "wheel_front")
    wheel_back = join_group(back_wheel_objs, "wheel_back")

    if cfg["is_kenney"]:
        classify_kenney_faces(body, mats)
    else:
        remap_quaternius_materials(body, cfg, mats, is_wheel=False)

    simplify_mesh(body, cfg["body_ratio"])

    for w_obj in (wheel_front, wheel_back):
        if w_obj is None:
            continue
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
        simplify_mesh(w_obj, cfg["wheel_ratio"], split_angle_deg=45.0)

    b_xs = [v.co.x for v in body.data.vertices]
    b_zs = [v.co.z for v in body.data.vertices]
    thrusters = add_rocket_thrusters(min(b_xs), min(b_zs) + (max(b_zs) - min(b_zs)) * 0.36, mats)
    body = join_group([body] + thrusters, "car_body")
    generate_wrap_uvs(body)

    final_meshes = [o for o in bpy.data.objects if o.type == "MESH"]
    tris_after = count_tris(final_meshes)

    out_path = os.path.join(OUT_DIR, f"{cfg['id']}.glb")
    export_draco_glb(out_path, include_uv=True, include_ao=True)
    bytes_after = os.path.getsize(out_path)
    reduction_pct = round((1.0 - tris_after / max(1, tris_before)) * 100.0, 1)
    print(f"EXPORTED {cfg['id']}.glb | tris: {tris_before} -> {tris_after} (-{reduction_pct}%) | size: {bytes_after//1024}KB")

    return {
        "id": cfg["id"],
        "name": cfg["name"],
        "file": f"models/{cfg['id']}.glb",
        "source": cfg["source"],
        "license": "CC0 1.0 Universal",
        "trisBefore": tris_before,
        "trisAfter": tris_after,
        "reductionPct": reduction_pct,
        "bytesBefore": bytes_before,
        "bytesAfter": bytes_after,
    }


def build_monster_wheel(name, x_pos, radius, width, mats):
    """Builds a smooth, perfectly round 32-segment monster-truck axle pair with knobby lugs & deep rims."""
    parts = []
    for side in (-1, 1):
        y_off = side * 0.68
        # Smooth 32-sided circular tire cylinder
        bpy.ops.mesh.primitive_cylinder_add(
            vertices=32, radius=radius, depth=width,
            location=(0, y_off, 0), rotation=(math.pi / 2.0, 0, 0)
        )
        tire = bpy.context.active_object
        tire.data.materials.append(mats["tire"])
        smooth_with_creases(tire, 42.0)
        parts.append(tire)

        # Rounded tread lugs (14 around circumference so wheel silhouette stays super round!)
        for k in range(14):
            ang = (k / 14.0) * math.pi * 2.0
            bpy.ops.mesh.primitive_cube_add(
                size=1.0,
                location=(math.cos(ang) * radius * 0.98, y_off, math.sin(ang) * radius * 0.98),
                rotation=(0, -ang, 0),
            )
            lug = bpy.context.active_object
            lug.scale = (0.055, width * 0.86, 0.085)
            bpy.ops.object.transform_apply(scale=True)
            lug.data.materials.append(mats["tire"])
            smooth_with_creases(lug, 42.0)
            parts.append(lug)

        # Deep-dish metallic 24-sided circular rim
        bpy.ops.mesh.primitive_cylinder_add(
            vertices=24, radius=radius * 0.56, depth=width + 0.04,
            location=(0, y_off, 0), rotation=(math.pi / 2.0, 0, 0)
        )
        rim = bpy.context.active_object
        rim.data.materials.append(mats["rim"])
        smooth_with_creases(rim, 42.0)
        parts.append(rim)

    # Heavy steel axle bar
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=14, radius=0.08, depth=1.32,
        location=(0, 0, 0), rotation=(math.pi / 2.0, 0, 0)
    )
    axle = bpy.context.active_object
    axle.data.materials.append(mats["dark"])
    smooth_with_creases(axle, 42.0)
    parts.append(axle)

    w = join_group(parts, name)
    # CRITICAL: Apply world transform so the joined axle's pivot sits dead-center at (0, 0, 0),
    # NOT offset to the first tire at y = -0.68!
    bpy.ops.object.select_all(action="DESELECT")
    w.select_set(True)
    bpy.context.view_layer.objects.active = w
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    w.location = (x_pos, 0.0, radius)
    return w


def build_mega_hummer():
    """
    Monster-Truck Hummer built from CC0 Kenney SUV body lifted on massive knobby monster tires,
    suspension lift struts, chrome front bull-bar, roof floodlight bar, and quad rocket thrusters!
    """
    bpy.ops.wm.read_factory_settings(use_empty=True)
    src_path = os.path.join(RAW_DIR, "kenney", "suv-luxury.glb")
    bpy.ops.import_scene.gltf(filepath=src_path)

    meshes = [o for o in bpy.data.objects if o.type == "MESH"]
    tris_before = count_tris(meshes)

    bpy.ops.object.select_all(action="DESELECT")
    for obj in meshes:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    bpy.ops.object.parent_clear(type="CLEAR_KEEP_TRANSFORM")

    # Remove stock small wheels — we're installing MONSTER tires!
    body_objs = []
    for obj in list(bpy.data.objects):
        if obj.type != "MESH" or "wheel" in obj.name.lower():
            bpy.data.objects.remove(obj, do_unlink=True)
        else:
            body_objs.append(obj)

    rot_z = Matrix.Rotation(math.pi / 2.0, 4, "Z")
    for obj in body_objs:
        obj.matrix_world = rot_z @ obj.matrix_world
    bpy.ops.object.select_all(action="DESELECT")
    for obj in body_objs:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = body_objs[0]
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    mats = create_standard_materials()
    body = join_group(body_objs, "car_body")
    classify_kenney_faces(body, mats)
    simplify_mesh(body, 0.86, split_angle_deg=38.0)

    # Normalize & stretch into beefy wide Hummer proportions, lifted high above monster wheels!
    pts = [Vector(c) for c in body.bound_box]
    min_x, max_x = min(p.x for p in pts), max(p.x for p in pts)
    min_y, max_y = min(p.y for p in pts), max(p.y for p in pts)
    min_z = min(p.z for p in pts)
    sf = 2.48 / (max_x - min_x)
    cx, cy = (min_x + max_x) * 0.5, (min_y + max_y) * 0.5
    lift_z = 0.44
    for v in body.data.vertices:
        v.co.x = (v.co.x - cx) * sf
        v.co.y = (v.co.y - cy) * sf * 1.14  # extra wide Hummer stance!
        v.co.z = (v.co.z - min_z) * sf * 0.92 + lift_z
    body.data.update()

    extras = [body]
    # Suspension lift chassis frame & angled shock struts
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0.42))
    frame = bpy.context.active_object
    frame.scale = (1.9, 0.85, 0.16)
    bpy.ops.object.transform_apply(scale=True)
    frame.data.materials.append(mats["dark"])
    extras.append(frame)

    # Heavy Tactical Front Bull-Bar (dark gunmetal armor, not bright white block!)
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(1.28, 0, 0.66))
    bull = bpy.context.active_object
    bull.scale = (0.14, 1.32, 0.30)
    bpy.ops.object.transform_apply(scale=True)
    bull.data.materials.append(mats["dark"])
    extras.append(bull)

    # Roof Off-Road LED Light Bar!
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.28, 0, 1.36))
    lbar = bpy.context.active_object
    lbar.scale = (0.14, 1.05, 0.12)
    bpy.ops.object.transform_apply(scale=True)
    lbar.data.materials.append(mats["headlight"])
    extras.append(lbar)

    # Quad Mega Rocket Thrusters
    extras.extend(add_rocket_thrusters(-1.22, 0.68, mats, y_offsets=(-0.38, -0.14, 0.14, 0.38), scale=1.05))

    body = join_group(extras, "car_body")
    generate_wrap_uvs(body)

    # Massive Monster-Truck Wheels (radius 0.43m, touching Z=0!)
    build_monster_wheel("wheel_front", 0.78, 0.43, 0.42, mats)
    build_monster_wheel("wheel_back", -0.78, 0.43, 0.42, mats)

    final_meshes = [o for o in bpy.data.objects if o.type == "MESH"]
    tris_after = count_tris(final_meshes)
    out_path = os.path.join(OUT_DIR, "mega-hummer.glb")
    export_draco_glb(out_path, include_uv=True, include_ao=True)
    bytes_after = os.path.getsize(out_path)
    print(f"EXPORTED mega-hummer.glb | tris: {tris_after} | size: {bytes_after//1024}KB")
    return {
        "id": "mega-hummer",
        "name": "Mega Hummer",
        "file": "models/mega-hummer.glb",
        "source": "CC0 Kenney SUV + Blender Monster Truck Lift",
        "license": "CC0 1.0 Universal",
        "trisBefore": tris_before,
        "trisAfter": tris_after,
        "reductionPct": round((1.0 - tris_after / max(1, tris_before)) * 100.0, 1),
        "bytesBefore": os.path.getsize(src_path),
        "bytesAfter": bytes_after,
    }


def build_hex_crawler():
    """
    6-Legged Sci-Fi Spider/Crawler Battle-Bot (`hex-crawler.glb`)!
    Features armored faceted carapace (UV-mapped for 67LORD wraps!), glowing battle visor,
    twin rear jetpack thrusters, and 6 articulated mechanical legs split into alternating
    tripod gait meshes (`legs_a`, `legs_b`) so Three.js animates a lively scurrying walk!
    """
    bpy.ops.wm.read_factory_settings(use_empty=True)
    mats = create_standard_materials()
    body_parts = []

    # Smooth Sci-Fi Armored Carapace (elevated at Z=0.52..1.05)
    bpy.ops.mesh.primitive_cylinder_add(vertices=12, radius=1.08, depth=0.46, location=(0.0, 0.0, 0.68))
    hull = bpy.context.active_object
    hull.scale = (1.12, 0.72, 1.0)
    bpy.ops.object.transform_apply(scale=True)
    hull.data.materials.append(mats["primary"])
    smooth_with_creases(hull, 42.0)
    body_parts.append(hull)

    # Smooth Upper Cockpit Dome
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12, radius=0.64, location=(0.14, 0.0, 0.90))
    dome = bpy.context.active_object
    dome.scale = (1.25, 0.82, 0.56)
    bpy.ops.object.transform_apply(scale=True)
    dome.data.materials.append(mats["primary"])
    smooth_with_creases(dome, 50.0)
    body_parts.append(dome)

    # Glowing Front Battle Visor
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0.94, 0.0, 0.78))
    visor = bpy.context.active_object
    visor.scale = (0.32, 0.88, 0.22)
    bpy.ops.object.transform_apply(scale=True)
    visor.data.materials.append(mats["headlight"])
    bpy.ops.object.shade_flat()
    body_parts.append(visor)

    # Underbelly Chassis Core
    bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=0.72, depth=0.22, location=(0, 0, 0.44))
    belly = bpy.context.active_object
    belly.scale = (1.1, 0.75, 1.0)
    bpy.ops.object.transform_apply(scale=True)
    belly.data.materials.append(mats["dark"])
    bpy.ops.object.shade_flat()
    body_parts.append(belly)

    # Twin Angled Rocket Jetpack Thrusters on rear
    body_parts.extend(add_rocket_thrusters(-1.14, 0.68, mats, y_offsets=(-0.28, 0.28), scale=1.18))

    car_body = join_group(body_parts, "car_body")
    generate_wrap_uvs(car_body)

    # Build 6 Articulated Spider-Mech Legs split into Tripod A & Tripod B for alternating walk gait!
    # Tripod A: Front-Left, Mid-Right, Rear-Left
    # Tripod B: Front-Right, Mid-Left, Rear-Right
    leg_specs = [
        # (x_hip, side_y, group)
        (0.68, 1, "a"), (0.0, -1, "a"), (-0.68, 1, "a"),
        (0.68, -1, "b"), (0.0, 1, "b"), (-0.68, -1, "b"),
    ]
    groups = {"a": [], "b": []}

    for lx, side, grp in leg_specs:
        # Smooth Hip glowing joint
        bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=0.13, location=(lx, side * 0.62, 0.56))
        hip = bpy.context.active_object
        hip.data.materials.append(mats["thruster"])
        bpy.ops.object.shade_smooth()
        groups[grp].append(hip)

        # Upper femur angling outward & slightly up to knee
        knee = Vector((lx * 1.15, side * 0.96, 0.72))
        hip_v = Vector((lx, side * 0.62, 0.56))
        foot = Vector((lx * 1.25, side * 1.02, 0.04))

        def add_limb(p0, p1, r0, r1, mat):
            mid = (p0 + p1) * 0.5
            vec = p1 - p0
            length = vec.length
            bpy.ops.mesh.primitive_cone_add(vertices=12, radius1=r0, radius2=r1, depth=length, location=mid)
            seg = bpy.context.active_object
            seg.rotation_mode = "QUATERNION"
            seg.rotation_quaternion = vec.normalized().to_track_quat("Z", "Y")
            bpy.ops.object.transform_apply(rotation=True)
            seg.data.materials.append(mat)
            smooth_with_creases(seg, 45.0)
            return seg

        groups[grp].append(add_limb(hip_v, knee, 0.09, 0.075, mats["accent"]))
        # Smooth Glowing knee joint
        bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=0.10, location=knee)
        kj = bpy.context.active_object
        kj.data.materials.append(mats["thruster"])
        bpy.ops.object.shade_smooth()
        groups[grp].append(kj)

        # Lower tibia tapering down to foot claw touching Z=0!
        groups[grp].append(add_limb(knee, foot, 0.08, 0.045, mats["dark"]))

        # Smooth Foot claw pad flush at Z=0
        bpy.ops.mesh.primitive_cylinder_add(vertices=14, radius=0.09, depth=0.08, location=(foot.x, foot.y, 0.04))
        pad = bpy.context.active_object
        pad.data.materials.append(mats["rim"])
        smooth_with_creases(pad, 45.0)
        groups[grp].append(pad)

    legs_a = join_group(groups["a"], "legs_a")
    legs_b = join_group(groups["b"], "legs_b")
    # Apply world transforms first, then set pivot cleanly at body hip height (0, 0, 0.56) so feet sit at Z=0!
    for l_obj in (legs_a, legs_b):
        bpy.ops.object.select_all(action="DESELECT")
        l_obj.select_set(True)
        bpy.context.view_layer.objects.active = l_obj
        bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
        for v in l_obj.data.vertices:
            v.co.z -= 0.56
        l_obj.data.update()
        l_obj.location = (0.0, 0.0, 0.56)

    final_meshes = [o for o in bpy.data.objects if o.type == "MESH"]
    tris_after = count_tris(final_meshes)
    out_path = os.path.join(OUT_DIR, "hex-crawler.glb")
    export_draco_glb(out_path, include_uv=True, include_ao=True)
    bytes_after = os.path.getsize(out_path)
    print(f"EXPORTED hex-crawler.glb | tris: {tris_after} | size: {bytes_after//1024}KB")
    return {
        "id": "hex-crawler",
        "name": "Hex Crawler",
        "file": "models/hex-crawler.glb",
        "source": "Custom Blender 6-Legged Mech Walker (CC0)",
        "license": "CC0 1.0 Universal",
        "trisBefore": tris_after,
        "trisAfter": tris_after,
        "reductionPct": 0.0,
        "bytesBefore": bytes_after,
        "bytesAfter": bytes_after,
    }


def build_rocket_ball():
    """
    Console-grade Beveled Hex-Panel Rocket Ball with glowing plasma core,
    recessed dark titanium seam cage, brushed metallic armor plates, and
    glowing dual-axis equatorial energy rings!
    """
    bpy.ops.wm.read_factory_settings(use_empty=True)
    panel_light = make_pbr_mat("BallPanel_Light", (0.86, 0.91, 0.98), metallic=0.68, roughness=0.20)
    panel_dark = make_pbr_mat("BallPanel_Dark", (0.11, 0.14, 0.22), metallic=0.80, roughness=0.28)
    seam_glow = make_pbr_mat("BallGlow", (0.20, 0.92, 1.0), metallic=0.05, roughness=0.10, emission=(0.20, 0.92, 1.0), emission_strength=4.5)

    # Smooth glowing plasma inner sphere visible through hex panel channels
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=16, radius=0.92, location=(0, 0, 0))
    core = bpy.context.active_object
    core.name = "ball_core"
    core.data.materials.append(seam_glow)
    bpy.ops.object.shade_smooth()

    # Beveled multi-panel armored soccer shell (subdivisions=2 -> 80 faces inset + extruded!)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=1.0, location=(0, 0, 0))
    shell = bpy.context.active_object
    shell.name = "ball_shell"
    shell.data.materials.append(panel_light)
    shell.data.materials.append(panel_dark)

    bm = bmesh.new()
    bm.from_mesh(shell.data)
    bm.faces.ensure_lookup_table()
    # First inset creates the glowing plasma channels between armor plates
    outer_faces = list(bm.faces)
    res1 = bmesh.ops.inset_individual(bm, faces=outer_faces, thickness=0.055, depth=0.0, use_even_offset=True)
    # Delete the outer frame strips so the glowing core shines right through the seams!
    bmesh.ops.delete(bm, geom=res1["faces"], context="FACES")

    # Extrude each surviving panel slightly outward + chamfer top bevel for crisp specular catches!
    bm.faces.ensure_lookup_table()
    plates = list(bm.faces)
    res2 = bmesh.ops.inset_individual(bm, faces=plates, thickness=0.032, depth=0.026, use_even_offset=True)

    # Assign classic high-contrast Rocket League panel pattern (dark hex clusters vs silver plates)
    for f in bm.faces:
        c = f.calc_center_median().normalized()
        # Symmetric icosahedral soccer-like dark accents around key axes
        band = abs(c.x) < 0.20 or abs(c.y) < 0.20 or abs(c.z) < 0.20
        spot = (abs(c.x) > 0.72) or (abs(c.y) > 0.72) or (abs(c.z) > 0.72)
        f.material_index = 1 if (spot or (not band and (c.x * c.y * c.z) > 0.04)) else 0

    bm.to_mesh(shell.data)
    bm.free()
    smooth_with_creases(shell, 34.0)

    # Glowing equatorial plasma stabilizer ring recessed slightly around the ball
    bpy.ops.mesh.primitive_torus_add(
        major_radius=0.965, minor_radius=0.032, major_segments=32, minor_segments=8, location=(0, 0, 0)
    )
    ring = bpy.context.active_object
    ring.name = "ball_ring"
    ring.data.materials.append(seam_glow)
    bpy.ops.object.shade_smooth()

    out_path = os.path.join(OUT_DIR, "ball.glb")
    export_draco_glb(out_path, include_uv=False, include_ao=False)
    tris = count_tris([core, shell, ring])
    size = os.path.getsize(out_path)
    print(f"EXPORTED ball.glb | tris: {tris} | size: {size//1024}KB")
    return {"file": "models/ball.glb", "tris": tris, "bytes": size}


def main():
    report = {"pipeline": "Blender 5.3.1 Headless CC0 + Custom Fleet Pipeline", "cars": [], "props": {}}
    for cfg in CARS:
        report["cars"].append(process_car(cfg))
    report["cars"].append(build_mega_hummer())
    report["cars"].append(build_hex_crawler())
    report["props"]["ball"] = build_rocket_ball()

    manifest_path = os.path.join(OUT_DIR, "manifest.json")
    with open(manifest_path, "w") as f:
        json.dump(report, f, indent=2)
    print(f"WROTE {manifest_path}")


if __name__ == "__main__":
    main()
