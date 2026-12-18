---
title: "Predicción de Demanda Eléctrica del Norte del Perú"
description: "Pipeline completo de forecasting de series temporales y dashboard web interactivo que predice la demanda eléctrica mensual (t+1) en 619 distritos del norte del Perú a partir de +51.4M de registros de facturación."
image: "../assets/NorthernPeruForecast.png"
github: "https://github.com/YairJeri/Northern-Peru-Electricity-Demand-Forecasting"
url: "https://yairjeri.github.io/Northern-Peru-Electricity-Demand-Forecasting/"
tags: ["Python", "LightGBM", "Polars", "PostgreSQL", "Machine Learning", "Astro", "Preact"]
lang: "es"
order: 1
featured: true
metrics: ["+51.4M Registros", "619 Distritos", "4.93% WAPE (Test Ciego)", "+15.77% MAE vs. Baseline"]
---

### Resumen del Proyecto

**Predicción de Demanda Eléctrica del Norte del Perú** es un sistema completo de ingeniería de datos y machine learning para predecir el consumo eléctrico del mes siguiente (`t+1`) en **619 distritos** atendidos por **ENOSA** e **Hidrandina**, construido sobre **+51.4M de registros reales de facturación**.

### Aspectos Técnicos Destacados

- **Optimización Log-Delta y L1 (`LightGBM`)**: La demanda distrital abarca 6 órdenes de magnitud entre zonas rurales y centros urbanos (Trujillo, Piura). Predecir cambios logarítmicos relativos ($\ln(1 + y_{t+1}) - \ln(1 + y_t)$) con pérdida L1 evita que los distritos grandes dominen el gradiente, logrando **4.93% WAPE** y **+15.77% de mejora en MAE** frente a persistencia en el test ciego (`2025-04` – `2025-07`).
- **Integridad Temporal y Anti-Leakage**: Joins calendarios exactos (`MES_IDX`) para manejar 928 series con meses faltantes sin fuga de datos futuros, verificados mediante pruebas unitarias automatizadas (`unittest`).
- **Base de Datos y CLI Modular**: Esquema PostgreSQL con restricciones `CHECK`/`UNIQUE` junto con el paquete modular `energy_forecast` (`check`, `train`, `export-web`).
- **Dashboard Web Interactivo**: Dashboard estático en Astro + Preact + Plotly.js desplegado automáticamente en GitHub Pages mediante GitHub Actions.

