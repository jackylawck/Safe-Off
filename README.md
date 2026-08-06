# 🔒 Safe Offline (離線守密)

> **純本地 AES-GCM 加密離線密碼保險箱 | Pure Local AES-GCM Encrypted Offline Password Vault**  
> *離線守密 ‧ 存在你手 (Safe Offline · Yours Alone)*

[![PWA Ready](https://img.shields.io/badge/PWA-Ready-38bdf8?style=flat-square&logo=pwa)](https://jackylawck.github.io/Safe-Off/)
[![Security-Zero Knowledge](https://img.shields.io/badge/Security-Zero--Knowledge-10b981?style=flat-square)](https://jackylawck.github.io/Safe-Off/)
[![OWASP Standard](https://img.shields.io/badge/OWASP-600k_PBKDF2-orange?style=flat-square)](https://jackylawck.github.io/Safe-Off/)
[![CSP Strict](https://img.shields.io/badge/CSP-Network_Isolated-purple?style=flat-square)](https://jackylawck.github.io/Safe-Off/)
[![License-MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

[Live Demo 立即體驗](https://jackylawck.github.io/Safe-Off/) | [English](#english-documentation) | [繁體中文](#繁體中文說明)

> ⚠️ **v2.0 安全架構重升級提示**：系統已將 PBKDF2 疊代次數升級至符合 OWASP 標準之 600,000 次，並實施嚴格 CSP 網絡隔離。舊版用戶請先「匯出 JSON 備份」，清空舊數據後重新建立保險箱並匯入還原。

---

## 繁體中文說明

### 💡 專案理念 (Project Philosophy)
在第三方數據洩露事件頻發與雲端資安風險日益嚴峻的時代，**Safe Offline** 貫徹「原生隱私 (Privacy-by-Design)」與「零信任 (Zero-Trust)」的數據管治原則。本系統採純前端解耦架構，**完全無伺服器 (Serverless)、無後端、零上雲傳輸**。你的密碼資料僅存於本地瀏覽器中，由你完全掌握。

---

### ✨ 核心功能與安全升級特色
- 🔒 **零知識架構 (Zero-Knowledge Architecture)**：數據於本地採 **AES-GCM-256** 原生加密，主密碼（Master Password）從不寫入任何 Storage 或遠端伺服器。
- 🛡️ **企業級嚴格 CSP 網絡隔離 (Strict CSP Isolation)**：
  - 封鎖所有外部連線 (`connect-src 'none'`)，杜絕任何潛在數據外洩。
  - 移除所有內聯腳本與樣式（無 `'unsafe-inline'`），徹底阻截 XSS 攻擊。
  - 禁用 iframe 嵌入 (`frame-ancestors 'none'`)，防範點擊劫持 (Clickjacking)。
- 🔑 **OWASP 2023 抗暴破標準**：PBKDF2 金鑰衍生提升至 **600,000 次疊代**，大幅增加 GPU 離線暴力破解成本。
- 🎲 **密碼學拒絕取樣 (Rejection Sampling)**：強密碼生成演算法採用拒絕取樣機制，完全消除取模偏差 (Modulo Bias)，達致 100% 均等真隨機。
- 📱 **PWA 漸進式 Web 應用**：支援 iOS / Android 安裝至手機主畫面，**完全斷網（飛航模式）**下亦可暢順開啟與解密。
- 🧹 **零信任記憶體管理**：鎖定時立即清空記憶體明文，複製密碼後 30 秒自動清空剪貼簿。

---

### 🛠️ 技術架構與安全性實作

| 領域 / 技術點 | 實作機制 |
| :--- | :--- |
| **金鑰衍生 (Key Derivation)** | `PBKDF2` (SHA-256, **600,000 次疊代** + 16-byte 隨機 Salt) |
| **對稱加密 (Symmetric Encryption)**| `AES-GCM-256` (每次加密生成獨立 12-byte 隨機 IV) |
| **網絡隔離 (Network Isolation)** | 內容安全策略 `Content-Security-Policy: connect-src 'none'` |
| **隨機數生成 (RNG)** | `Crypto.getRandomValues()` + 拒絕取樣 (Rejection Sampling) |
| **數據持久化 (Persistence)** | 原生 `localStorage` (僅儲存 AES-GCM 加密密文) |
| **離線快取 (Offline PWA)** | `Service Worker (sw.js)` v5 進行 Cache-First 離線資源託管 |

---

<br>

---

## English Documentation

### 💡 Project Philosophy
In an era of increasing third-party data breaches and cloud security vulnerabilities, **Safe Offline** enforces strict **Privacy-by-Design** and **Zero-Trust Governance** principles. Built as a decoupled client-side web application, it features **zero backend dependencies, zero cloud transmission, and zero data retention**.

---

### ✨ Key Features & v2.0 Security Enhancements
- 🔒 **Zero-Knowledge Architecture**: All credentials are encrypted locally via native **AES-GCM-256**.
- 🛡️ **Financial-Grade Strict CSP**:
  - Total network isolation (`connect-src 'none'`).
  - No inline scripts/styles (Zero `'unsafe-inline'`), eliminating XSS attack vectors.
  - Anti-Clickjacking headers (`frame-ancestors 'none'`).
- 🔑 **OWASP 2023 Standard**: Key derivation powered by **PBKDF2 with 600,000 iterations**, exponentially raising GPU brute-force costs.
- 🎲 **Cryptographic Rejection Sampling**: Password generation uses rejection sampling to eliminate modulo bias for true uniform randomness.
- 📱 **PWA Support**: Fully installable on iOS and Android. Works 100% in **Airplane Mode**.
- 🧹 **Zero-Trust Memory Management**: In-memory plaintext flushed immediately upon vault lock. Automatic clipboard purge after 30 seconds.

---

### 🛠️ Technical Specifications

| Security Spec | Implementation |
| :--- | :--- |
| **Key Derivation** | `PBKDF2` via Web Crypto API (SHA-256, **600,000 iterations** + random salt) |
| **Encryption Algorithm** | `AES-GCM-256` (12-byte random IV per entry) |
| **Network Control** | Strict CSP Policy (`connect-src 'none'`) |
| **Randomness** | Web Crypto API with Rejection Sampling (Zero Modulo Bias) |
| **Persistence** | Native Browser `localStorage` (Ciphertext only) |
| **Offline Cache** | `Service Worker (sw.js)` with Cache-First strategy |

---

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.
