---
title: "Northern Peru Electricity Demand Forecasting"
description: "End-to-end time-series forecasting pipeline and interactive web dashboard predicting next-month (t+1) electricity demand (MWh) across 619 districts in Northern Peru, built from 51.4M+ raw utility billing records."
image: "../assets/NorthernPeruForecast.png"
github: "https://github.com/YairJeri/Northern-Peru-Electricity-Demand-Forecasting"
url: "https://yairjeri.github.io/Northern-Peru-Electricity-Demand-Forecasting/"
tags: ["Python", "LightGBM", "Polars", "PostgreSQL", "Machine Learning", "Astro", "Preact"]
lang: "en"
order: 1
featured: true
metrics: ["51.4M+ Records", "619 Districts", "4.93% WAPE (Blind Test)", "+15.77% MAE vs. Baseline"]
---

### Project Overview

**Northern Peru Electricity Demand Forecasting** is an end-to-end data engineering and machine learning system predicting next-month (`t+1`) electricity consumption across **619 districts** served by **ENOSA** and **Hidrandina**, built from **51.4M+ raw utility billing records**.

### Technical Highlights

- **Log-Delta & L1 Optimization (`LightGBM`)**: District demand spans 6 orders of magnitude between rural tariffs and urban centers (Trujillo, Piura). Predicting relative log-changes ($\ln(1 + y_{t+1}) - \ln(1 + y_t)$) with L1 loss prevents large districts from dominating gradients, achieving **4.93% WAPE** and **+15.77% MAE improvement** over persistence on the blind test split (`2025-04` – `2025-07`).
- **Temporal Integrity & Anti-Leakage**: Calendar-exact lag joins (`MES_IDX`) handle 928 series with missing months without future data leakage, verified by automated unit and anti-leakage tests (`unittest`).
- **Database & Modular CLI**: Normalized PostgreSQL schema with `CHECK`/`UNIQUE` constraints alongside a modular `energy_forecast` Python package (`check`, `train`, `export-web`).
- **Interactive Web Dashboard**: Static Astro + Preact + Plotly.js dashboard deployed automatically via GitHub Actions to GitHub Pages.

