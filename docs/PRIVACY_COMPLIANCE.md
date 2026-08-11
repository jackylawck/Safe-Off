# ⚖️ 數據隱私與合規聲明 | Privacy & Data Protection Compliance

> **專案 Project**: Safe Offline (Safe-Off) v2.1  
> **對標標準 Standards Alignment**: EU GDPR Art. 25 (Privacy by Design), HK PDPO (Cap. 486)  
> **創作者 Author**: 羅子淇 Jacky Law (https://jackylawck.github.io/jackylawck)

---

## 1. 隱私合規矩陣 | Privacy Compliance Matrix

| 治理原則 Principle | 法規依據 Reference | Safe Offline 技術實作 Implementation | 合規狀態 Status |
| :--- | :--- | :--- | :--- |
| **原生隱私 Privacy by Design** | GDPR Art. 25 | 所有運算均於使用者瀏覽器本地執行，零網絡請求。All processing occurs locally in the browser; zero network calls. | **Compliant (合規)** |
| **數據最小化 Data Minimization** | GDPR Art. 5(1)(c) | 不使用 Cookie、不收集分析數據 (No Analytics)、不設遠端日誌。No tracking cookies, zero analytics, no remote logs. | **Compliant (合規)** |
| **數據主權 Data Sovereignty** | GDPR Art. 5(1)(e) | 加密密文僅存放於本地 LocalStorage，使用者掌握 100% 控制權。Encrypted payload resides strictly in local LocalStorage. | **Compliant (合規)** |

---

## 2. 零知識架構協議 | Zero-Knowledge Protocol Declaration
本系統採用 **零知識（Zero-Knowledge）架構**。開發者與任何第三方均無法讀取使用者的明文憑證、密碼學 Salt 或主密碼。若主密碼遺失，數據復原在密碼學上是不可能的。  
Safe Offline operates strictly on a **Zero-Knowledge Architecture**. The developer has zero access to user plaintext credentials or master keys. Cryptographic recovery is impossible if the Master Password is lost.
