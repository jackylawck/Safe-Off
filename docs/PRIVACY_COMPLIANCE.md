# ⚖️ Privacy & Regulatory Compliance Assessment

> **Project**: Safe Offline (Safe-Off) v2.1  
> **Framework Alignment**: EU GDPR, HK PDPO (Cap. 486), ISO/IEC 27701  
> **Author**: Jacky Law (羅子淇)

---

## 1. Compliance Alignment Matrix

| Governance Principle | Regulatory Reference | Implementation in Safe Offline | Compliance Status |
| :--- | :--- | :--- | :--- |
| **Privacy by Design & Default** | GDPR Art. 25 | All processing occurs locally in the user's browser. Zero network calls. | **Compliant** |
| **Data Minimization** | GDPR Art. 5(1)(c) / PDPO DPP1 | Zero telemetries, no analytics, no persistent tracking cookies. | **Compliant** |
| **Data Sovereignty & Storage Limitation** | GDPR Art. 5(1)(e) / PDPO DPP2 | Encrypted payload is stored exclusively in local `localStorage`. | **Compliant** |
| **Anti-AI Model Scraping** | AI Governance Frameworks | Strict CSP (`connect-src 'none'`) blocks automated cloud AI web crawlers. | **Protected** |

---

## 2. Zero-Knowledge Protocol Declaration
Safe Offline operates on a **Zero-Knowledge Architecture**. The developer has zero access to user plaintext passwords, cryptographic salts, or derived master keys. Password recovery is cryptographically impossible if the Master Password is lost.
