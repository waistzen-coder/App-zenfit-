#!/usr/bin/env python3
"""Modelo financiero de los tres negocios finalistas.

Todas las cifras son SUPUESTOS declarados aquí arriba, no datos medidos.
Cambia un número, vuelve a ejecutar y el informe se recalcula:

    python3 negocio/modelo.py            # tablas en Markdown
    python3 negocio/modelo.py --json     # lo mismo en JSON (lo usa la página)

Importes en euros, sin IVA (el IVA se cobra y se ingresa: no es ingreso).
"""
import json
import sys

MESES = 12
IRPF_EFECTIVO = 0.20  # supuesto simplificado; depende del resto de rentas


def rampa(final, mes, inicio=2):
    """Crecimiento lineal desde 0 en el mes `inicio` hasta `final` en el mes 12."""
    if mes < inicio:
        return 0.0
    return final * (mes - inicio + 1) / (MESES - inicio + 1)


# ---------------------------------------------------------------- PliegoYa
PLIEGOYA = {
    "precio_plan": 39.0,        # €/mes, plan Licitador
    "precio_memoria": 79.0,     # € por borrador de memoria técnica
    "coste_analisis": 0.40,     # € de API por pliego (~60k tokens in, ~7k out)
    "coste_memoria": 1.20,      # € de API por memoria (~60k in, ~20k out)
    "analisis_por_suscriptor": 12,
    "stripe_pct": 0.015, "stripe_fijo": 0.25,
    "reembolsos_pct": 0.03,
    "software": 60.0,           # Vercel Pro, correo, dominio prorrateado, varios
    "arranque": 150.0,          # dominio, plantillas legales, pruebas de API
    "escenarios": {
        # suscriptores y memorias al mes 12, análisis gratis/mes, anuncios/mes
        "pesimista": {"subs": 15, "memorias": 10, "gratis": 300, "ads": 300},
        "realista": {"subs": 60, "memorias": 40, "gratis": 700, "ads": 500},
        "optimista": {"subs": 200, "memorias": 120, "gratis": 1500, "ads": 1200},
    },
}


def mes_pliegoya(p, e, m):
    subs, mem, gratis = (rampa(e[k], m) for k in ("subs", "memorias", "gratis"))
    ingresos = subs * p["precio_plan"] + mem * p["precio_memoria"]
    api = (gratis + subs * p["analisis_por_suscriptor"]) * p["coste_analisis"] + mem * p["coste_memoria"]
    comisiones = ingresos * p["stripe_pct"] + (subs + mem) * p["stripe_fijo"]
    return {
        "ingresos": ingresos,
        "publicidad": e["ads"] if m >= 2 else 0.0,
        "produccion": api,
        "comisiones": comisiones,
        "devoluciones": ingresos * p["reembolsos_pct"],
        "software": p["software"],
        "arranque": p["arranque"] if m == 1 else 0.0,
        "clientes": subs,
    }


# ------------------------------------------------- Agencia de agentes de IA
AGENCIA = {
    "alta": 490.0,              # € por cliente nuevo (configuración)
    "cuota": 149.0,             # €/mes por cliente
    "coste_cliente": 35.0,      # €/mes: minutos de voz, mensajes, API
    "bajas_mes": 0.04,          # 4 % de clientes se va cada mes
    "stripe_pct": 0.015, "stripe_fijo": 0.25,
    "software": 80.0,
    "arranque": 200.0,
    "escenarios": {
        "pesimista": {"clientes": 4, "ads": 150},
        "realista": {"clientes": 12, "ads": 200},
        "optimista": {"clientes": 30, "ads": 400},
    },
}


def mes_agencia(p, e, m):
    activos = rampa(e["clientes"], m)
    previos = rampa(e["clientes"], m - 1)
    nuevos = max(activos - previos * (1 - p["bajas_mes"]), 0.0)
    ingresos = nuevos * p["alta"] + activos * p["cuota"]
    return {
        "ingresos": ingresos,
        "publicidad": e["ads"] if m >= 2 else 0.0,
        "produccion": activos * p["coste_cliente"],
        "comisiones": ingresos * p["stripe_pct"] + (activos + nuevos) * p["stripe_fijo"],
        "devoluciones": 0.0,
        "software": p["software"],
        "arranque": p["arranque"] if m == 1 else 0.0,
        "clientes": activos,
    }


# ------------------------------- Accesibilidad (EAA) para tiendas online
ACCESIBILIDAD = {
    "precio_auditoria": 490.0,  # € por auditoría + informe de correcciones
    "precio_monitor": 59.0,     # €/mes por tienda monitorizada
    "coste_auditoria": 15.0,    # API + herramientas por auditoría
    "coste_monitor": 3.0,
    "stripe_pct": 0.015, "stripe_fijo": 0.25,
    "software": 60.0,
    "arranque": 100.0,
    "escenarios": {
        # auditorías/mes y tiendas monitorizadas al mes 12, anuncios/mes
        "pesimista": {"auditorias": 1, "monitores": 6, "ads": 200},
        "realista": {"auditorias": 4, "monitores": 25, "ads": 300},
        "optimista": {"auditorias": 12, "monitores": 80, "ads": 600},
    },
}


def mes_accesibilidad(p, e, m):
    aud, mon = rampa(e["auditorias"], m), rampa(e["monitores"], m)
    ingresos = aud * p["precio_auditoria"] + mon * p["precio_monitor"]
    return {
        "ingresos": ingresos,
        "publicidad": e["ads"] if m >= 2 else 0.0,
        "produccion": aud * p["coste_auditoria"] + mon * p["coste_monitor"],
        "comisiones": ingresos * p["stripe_pct"] + (aud + mon) * p["stripe_fijo"],
        "devoluciones": 0.0,
        "software": p["software"],
        "arranque": p["arranque"] if m == 1 else 0.0,
        "clientes": mon,
    }


# ------------------------------------------- Waistzen (tienda de un producto)
WAISTZEN = {
    "precio": 49.95 / 1.21,          # PVP con IVA → sin IVA
    "recargo_cod": 5.0 / 1.21,
    "cuota_cod": 0.60,               # 60 % de pedidos a contrareembolso
    "coste_producto": 14.0,          # SUPUESTO: pon aquí el coste real del proveedor
    "envio": 4.5,
    "comision_cod_transportista": 1.5,
    "recuperacion_producto": 0.5,    # de un rechazo se recupera la mitad del producto
    "devolucion_tarjeta": 0.05,
    "pasarela_pct": 0.021,
    "software": 56.0,                # plan Shopify + apps
    "arranque": 0.0,                 # la tienda ya está hecha
    "escenarios": {
        # pedidos/mes al mes 12, coste por pedido en anuncios, rechazo COD
        "pesimista": {"pedidos": 40, "cpa": 28.0, "rechazo": 0.25},
        "realista": {"pedidos": 250, "cpa": 20.0, "rechazo": 0.18},
        "optimista": {"pedidos": 1200, "cpa": 15.0, "rechazo": 0.12},
    },
}


def mes_waistzen(p, e, m):
    pedidos = rampa(e["pedidos"], m, inicio=1)
    cod = pedidos * p["cuota_cod"]
    tarjeta = pedidos - cod
    rechazados = cod * e["rechazo"]
    entregados_cod = cod - rechazados
    ingresos = tarjeta * p["precio"] * (1 - p["devolucion_tarjeta"]) + entregados_cod * (p["precio"] + p["recargo_cod"])
    produccion = (
        pedidos * (p["coste_producto"] + p["envio"])
        + cod * p["comision_cod_transportista"]
        + rechazados * (p["envio"] - p["coste_producto"] * p["recuperacion_producto"])
    )
    return {
        "ingresos": ingresos,
        "publicidad": pedidos * e["cpa"],
        "produccion": produccion,
        "comisiones": tarjeta * p["precio"] * p["pasarela_pct"],
        "devoluciones": 0.0,  # las de tarjeta ya se restan de los ingresos
        "software": p["software"],
        "arranque": p["arranque"] if m == 1 else 0.0,
        "clientes": pedidos,
    }


def simular(nombre, p, fn):
    out = {}
    for esc, e in p["escenarios"].items():
        filas, acumulado, minimo, equilibrio, recupera = [], 0.0, 0.0, None, None
        for m in range(1, MESES + 1):
            r = fn(p, e, m)
            gastos = sum(r[k] for k in ("publicidad", "produccion", "comisiones", "devoluciones", "software", "arranque"))
            antes = r["ingresos"] - gastos
            impuesto = max(antes, 0.0) * IRPF_EFECTIVO
            neto = antes - impuesto
            acumulado += neto
            minimo = min(minimo, acumulado)
            if equilibrio is None and antes >= 0 and r["ingresos"] > 0:
                equilibrio = m
            if recupera is None and acumulado >= 0 and m > 1:
                recupera = m
            filas.append({**r, "gastos": gastos, "antes": antes, "impuesto": impuesto, "neto": neto, "acumulado": acumulado})
        inversion = -minimo if minimo < 0 else 0.0
        out[esc] = {
            "mes12": filas[-1],
            "acumulado12": acumulado,
            "inversion_maxima": inversion,
            "equilibrio_mes": equilibrio,
            "recuperacion_mes": recupera,
            "roi12": (acumulado / inversion) if inversion > 0 else None,
            "flujo": [round(f["acumulado"]) for f in filas],
        }
    return out


def tabla(nombre, res):
    e = lambda x: f"{x + 0.0:,.0f} €".replace(",", ".").replace("-0 €", "0 €")
    cab = "| | " + " | ".join(res) + " |\n|---|" + "---:|" * len(res) + "\n"
    filas = [
        ("Facturación mes 12", lambda r: e(r["mes12"]["ingresos"])),
        ("Publicidad (CAC)", lambda r: e(r["mes12"]["publicidad"])),
        ("Producción / servicio", lambda r: e(r["mes12"]["produccion"])),
        ("Comisiones de pago", lambda r: e(r["mes12"]["comisiones"])),
        ("Devoluciones", lambda r: e(r["mes12"]["devoluciones"])),
        ("Software", lambda r: e(r["mes12"]["software"])),
        ("Beneficio antes de IRPF", lambda r: e(r["mes12"]["antes"])),
        ("IRPF estimado (20 %)", lambda r: e(r["mes12"]["impuesto"])),
        ("**Beneficio neto mes 12**", lambda r: "**" + e(r["mes12"]["neto"]) + "**"),
        ("Caja acumulada 12 meses", lambda r: e(r["acumulado12"])),
        ("Inversión máxima (peor caja)", lambda r: e(r["inversion_maxima"])),
        ("Primer mes en positivo", lambda r: str(r["equilibrio_mes"] or "no en 12 meses")),
        ("Mes en que se recupera lo invertido", lambda r: str(r["recuperacion_mes"] or "no en 12 meses")),
        ("ROI a 12 meses", lambda r: f"{r['roi12']*100:,.0f} %".replace(",", ".") if r["roi12"] is not None else "sin inversión"),
    ]
    cuerpo = "".join(f"| {t} | " + " | ".join(f(res[k]) for k in res) + " |\n" for t, f in filas)
    return f"### {nombre}\n\n{cab}{cuerpo}"


if __name__ == "__main__":
    resultados = {
        "PliegoYa (IA para licitaciones)": simular("pliegoya", PLIEGOYA, mes_pliegoya),
        "Agencia de agentes de IA para pymes": simular("agencia", AGENCIA, mes_agencia),
        "Accesibilidad (EAA) para tiendas online": simular("accesibilidad", ACCESIBILIDAD, mes_accesibilidad),
        "Waistzen (tienda de un producto)": simular("waistzen", WAISTZEN, mes_waistzen),
    }
    if "--json" in sys.argv:
        print(json.dumps(resultados, ensure_ascii=False, indent=1, default=lambda x: round(x, 2)))
    else:
        for n, r in resultados.items():
            print(tabla(n, r))
