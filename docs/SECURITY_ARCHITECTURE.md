# 🛡️ 資訊安全與密碼學規格書 | Security & Cryptographic Architecture

> **專案 Project**: Safe Offline (Safe-Off) v2.1  
> **對標標準 Standards Alignment**: ISO/IEC 27001, OWASP Application Security Verification Standard (ASVS)  
> **創作者 Author**: 羅子淇 Jacky Law (https://jackylawck.github.io/jackylawck)

---

## 1. 密碼學規格 | Cryptographic Specifications

- **對稱加密 Symmetric Encryption**: AES-GCM-256 (原生 Web Crypto API / Native Web Crypto API)
- **金鑰衍生 Key Derivation**: PBKDF2 with SHA-256
- **疊代次數 KDF Iterations**: **600,000 次疊代** (符合 OWASP 2023 最新建議標準 / OWASP 2023 Standard)
- **隨機 Salt 生成 Salt Generation**: 16-byte 加密級偽隨機數 (CSPRNG via `crypto.getRandomValues`)
- **初始化向量 Initialization Vector (IV)**: 每次加密操作生成獨立 12-byte CSPRNG IV
- **無偏差隨機數 Randomness Uniformity**: 實作拒絕取樣 (Rejection Sampling) 演算法，消除取模偏差 (Modulo Bias)

---

## 2. 網絡隔離策略 | Strict Network Isolation Policy
本應用程式實施嚴格的內容安全策略 (Content Security Policy)，徹底封鎖任何潛在的數據外洩管道：  
The application enforces a strict Content Security Policy to prevent data exfiltration:  
`default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'none'; img-src 'self' data:; frame-ancestors 'none';`
