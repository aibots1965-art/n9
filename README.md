# Negeri Sembilan SE-15 & SE-16 Election Analysis

[English](#english) | [Bahasa Melayu](#bahasa-melayu) | [中文](#中文)

---

## English

Interactive static web dashboard comparing the **Negeri Sembilan State Elections**: **SE-15 (2023-08-12)** and **SE-16 (2026-08-01)** across all **36 DUN constituencies (N.01 – N.36)**.

### Features
- **Interactive Constituency Map:** Filter by coalition (`BN`, `PH`, `PN`), highlight flipped seats, and click any seat (`N.01`–`N.36`) to open its detailed analysis page.
- **Statewide Overview:** KPI cards and side-by-side comparison of seats won and popular vote share (`SE-16` vs `SE-15`).
- **All 36 Seats Comparison Table:** Search by seat code, name, or candidate, filter by coalition or flipped status, and sort columns.
- **Seat-Level Breakdown (`seats/N01.html` – `N36.html`):** Demographics, polling districts (DM), and *saluran* voting stream analysis for each constituency.
- **Display Controls:** Bilingual UI (`EN` / `中文`), adjustable font size (`A-` to `A++`), and `Light` / `Dark` theme toggle.

### Structure
```text
.
├── index.html          # Statewide overview & interactive map
├── assets/             # Stylesheets, map geometry, and frontend scripts
└── seats/              # 36 individual DUN analysis pages (N01.html – N36.html)
```

### Data Source
ElectionData.MY (SE-15 `2023-08-12` & SE-16 `2026-08-01`).

---

## Bahasa Melayu

Papan pemuka web statik interaktif yang membandingkan **Pilihan Raya Negeri (PRN) Negeri Sembilan**: **SE-15 (2023-08-12)** dan **SE-16 (2026-08-01)** merangkumi kesemua **36 kerusi DUN (N.01 – N.36)**.

### Ciri-ciri Utama
- **Peta Kerusi Interaktif:** Tapis mengikut gabungan (`BN`, `PH`, `PN`), serlahkan kerusi yang bertukar tangan (*flipped*), dan klik mana-mana kerusi (`N.01`–`N.36`) untuk membuka halaman analisis terperinci.
- **Ringkasan Peringkat Negeri:** Kad KPI serta perbandingan kerusi yang dimenangi dan perkongsian undi popular (`SE-16` lwn `SE-15`).
- **Jadual Perbandingan 36 Kerusi DUN:** Cari mengikut kod kerusi, nama kawasan, atau calon; tapis mengikut gabungan atau status pertukaran kerusi; serta susun lajur jadual.
- **Analisis Terperinci Kerusi (`seats/N01.html` – `N36.html`):** Demografi pengundi, Daerah Mengundi (DM), dan pecahan aliran undi mengikut *saluran* bagi setiap kawasan.
- **Kawalan Paparan:** Antara muka dwibahasa (`EN` / `中文`), pelarasan saiz fon (`A-` hingga `A++`), dan mod tema `Light` / `Dark`.

### Struktur Fail
```text
.
├── index.html          # Paparan keseluruhan negeri & peta interaktif
├── assets/             # Gaya CSS, data geometri peta, dan skrip antara muka
└── seats/              # 36 halaman analisis DUN (N01.html – N36.html)
```

### Sumber Data
ElectionData.MY (SE-15 `2023-08-12` & SE-16 `2026-08-01`).

---

## 中文

交互式静态网页分析看板，用于对比**森美兰州选举（Negeri Sembilan）** **第15届州选（SE-15, 2023-08-12）** 与 **第16届州选（SE-16, 2026-08-01）** 全州 **36 个州议席（N.01 – N.36）** 的选举数据。

### 主要功能
- **交互式选区地图：** 支持按阵营（`BN`、`PH`、`PN`）筛选、高亮显示易手选区，点击任意选区（`N.01`–`N.36`）即可查看该选区的详细分析页面。
- **全州概览：** 核心指标卡片（胜选议席、总投票率、普选票领先阵营、议席易手数），以及两届州选议席数与得票率对比。
- **36 席完整对比表：** 支持按选区编号、名称或候选人搜索，按阵营或易手状态筛选，并支持列排序。
- **单选区深度分析（`seats/N01.html` – `N36.html`）：** 包含选民结构、投票区（DM）及各投票渠道（*Saluran*）的详细数据拆解。
- **界面设置：** 支持中英文切换（`EN` / `中文`）、字体大小调节（`A-` 至 `A++`）以及浅色/深色主题（`Light` / `Dark`）。

### 目录结构
```text
.
├── index.html          # 全州总览与交互式地图主页
├── assets/             # 样式表、地图几何数据与前端脚本
└── seats/              # 36 个州议席独立分析页面（N01.html – N36.html）
```

### 数据来源
ElectionData.MY（SE-15 `2023-08-12` 与 SE-16 `2026-08-01`）。
