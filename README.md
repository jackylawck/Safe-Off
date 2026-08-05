# 🔒 Safe Offline (Safe-Off)

> **純本地 AES-GCM 加密離線密碼保險箱 | Pure Local AES-GCM Encrypted Offline Password Vault**  
> *離線守密 ‧ 存在你手 (Safe Offline · Yours Alone)*

[![PWA Ready](https://img.shields.io/badge/PWA-Ready-38bdf8?style=flat-square&logo=pwa)](https://jackylawck.github.io/Safe-Off/)
[![Security-Zero Knowledge](https://img.shields.io/badge/Security-Zero--Knowledge-10b981?style=flat-square)](https://jackylawck.github.io/Safe-Off/)
[![License-MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

[Live Demo 立即體驗](https://jackylawck.github.io/Safe-Off/) | [English](#english-documentation) | [繁體中文](#繁體中文說明)

---

## 繁體中文說明

### 💡 專案理念 (Project Philosophy)
在第三方數據洩露事件頻發與雲端資安風險日益嚴峻的時代，**Safe Offline** 貫徹「原生隱私 (Privacy-by-Design)」與「零信任 (Zero-Trust)」的數據管治原則。本系統採用極簡且強大的純前端架構，**完全無伺服器 (Serverless)、無後端、零上雲傳輸**。你的密碼資料僅存於本地瀏覽器中，由你完全掌握。

---

### ✨ 核心功能特色
- 🔒 **零知識架構 (Zero-Knowledge Architecture)**：數據於瀏覽器端使用 **AES-GCM-256** 原生加密，主密碼（Master Password）從不寫入任何 Storage 或遠端伺服器。
- 📱 **PWA 漸進式 Web 應用**：支援 iOS (Safari) 及 Android (Chrome) 安裝至手機主畫面，即使在**飛航模式（完全斷網）**下亦可暢順開啟與解密。
- 🛡️ **終端防護機制**：
  - **自動鎖定 (Auto-Lock)**：閒置 5 分鐘後自動清除記憶體中的解密金鑰並鎖定。
  - **剪貼簿保護 (Clipboard Clearing)**：一鍵複製密碼後，30 秒自動清空剪貼簿，防範惡意監控。
  - **密碼遮蔽 (Password Masking)**：預設點點遮蔽，防範旁人偷窺 (Shoulder Surfing)。
- 🔑 **完整金鑰與資料管理**：
  - 支援一鍵修改主密碼（使用新金鑰重新加密全量資料）。
  - 加密 JSON 備份匯出與覆蓋還原（匯出時需輸入主密碼二次驗證）。
- 🌐 **雙語無縫切換**：提供全繁體中文與 Full English 雙語模組。

---

### 🛠️ 技術架構與安全性實作

| 領域 / 技術點 | 實作機制 |
| :--- | :--- |
| **金鑰衍生 (Key Derivation)** | 使用 Web Crypto API 之 `PBKDF2` (SHA-256, 100,000 次疊代 + 隨機 Salt) |
| **對稱加密 (Symmetric Encryption)**| `AES-GCM-256` (每次加密均生成獨立 12-byte 隨機 IV) |
| **數據持久化 (Persistence)** | 僅使用瀏覽器原生 `localStorage` 儲存加密密文 |
| **防禦機制 (XSS Protection)** | DOM 生成均採用 `textContent` / `createElement`，杜絕 `innerHTML` 漏洞 |
| **離線快取 (Offline PWA)** | 使用 `Service Worker (sw.js)` 進行 Cache-First 離線資源託管 |

---

<br>

---

## English Documentation

### 💡 Project Philosophy
In an era of increasing third-party data breaches and cloud security vulnerabilities, **Safe Offline** enforces the strict principles of **Privacy-by-Design** and **Zero-Trust Governance**. Built as a pure client-side web application, it features **zero backend dependencies, zero cloud transmission, and zero data retention**. Your sensitive credentials reside exclusively within your local environment—under your absolute ownership.

---

### ✨ Key Features
- 🔒 **Zero-Knowledge Architecture**: All credentials are encrypted locally via native **AES-GCM-256**. Your Master Password is never persisted to storage or transmitted anywhere.
- 📱 **Progressive Web App (PWA)**: Fully installable on iOS (Safari) and Android (Chrome) home screens. Works seamlessly in **Airplane Mode (100% Offline)**.
- 🛡️ **Endpoint Security & Privacy Control**:
  - **Auto-Lock**: Automatically purges in-memory keys and locks the vault after 5 minutes of inactivity.
  - **Clipboard Auto-Clear**: Clears copied passwords from the clipboard after 30 seconds.
  - **Shoulder-Surfing Defense**: Passwords are masked by default (`••••••••`).
- 🔑 **Credential & Key Governance**:
  - In-app Master Password modification (re-encrypts entire vault with the new key).
  - Encrypted JSON export/import (requires secondary Master Password verification prior to export).
- 🌐 **Localization**: Native support for **Traditional Chinese** and **Full English**.

---

### 🛠️ Technical Stack & Security Implementation

| Security Spec | Implementation |
| :--- | :--- |
| **Key Derivation** | `PBKDF2` via Web Crypto API (SHA-256, 100,000 iterations + random salt) |
| **Encryption Algorithm** | `AES-GCM-256` (Independent 12-byte random IV per encryption) |
| **Data Persistence** | Native Browser `localStorage` (Stores cipher text only) |
| **XSS Defense** | Strict usage of `textContent` and `createElement` for DOM rendering |
| **Service Worker** | `sw.js` for offline asset caching and PWA functionality |

---

## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.
