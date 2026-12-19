# Genera las fotos de los reels POV con un modelo abierto (DreamShaper XL Turbo) en CPU, unos 75 s por imagen.
# Uso: python herramientas/imagenes_ia.py planos.json carpeta_destino 11,23   (HF_HUB_DISABLE_XET=1; necesita diffusers>=0.32)
import time, sys, json, torch
from diffusers import StableDiffusionXLPipeline, DPMSolverMultistepScheduler
torch.set_num_threads(4)
planos = json.load(open(sys.argv[1]))
destino = sys.argv[2]
semillas = [int(s) for s in sys.argv[3].split(",")]
pipe = StableDiffusionXLPipeline.from_pretrained("Lykon/dreamshaper-xl-v2-turbo", torch_dtype=torch.bfloat16, variant="fp16")
pipe.vae.enable_tiling()
pipe.scheduler = DPMSolverMultistepScheduler.from_config(pipe.scheduler.config, use_karras_sigmas=True, algorithm_type="sde-dpmsolver++")
neg = "cartoon, drawing, illustration, painting, anime, blurry, deformed, extra limbs, bad hands, text, watermark, logo, modern clothes, cars, asphalt, road markings, modern buildings, street lamps, electricity, pine tree"
for k, p in planos.items():
    for s in semillas:
        import os
        if os.path.exists(f"{destino}/{k}-{s}.png"): continue
        t = time.time()
        img = pipe(prompt=p + ", photorealistic, cinematic film still, 35mm, high detail", negative_prompt=neg, num_inference_steps=6, guidance_scale=2.0,
                   width=768, height=1344, generator=torch.Generator().manual_seed(s)).images[0]
        img.save(f"{destino}/{k}-{s}.png")
        print(k, s, round(time.time() - t, 1), flush=True)
print("HECHO-IMG", flush=True)
