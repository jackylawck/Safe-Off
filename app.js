const i18n = {
    zh: {
        slogan: "離線守密 ‧ 存在你手",
        unlockTitle: "解鎖保險箱",
        masterKeyPlaceholder: "輸入主密碼（請務必牢記，遺失無法復原）",
        unlockBtn: "解鎖 Safe Offline",
        resetToggleText: "❓ 忘記主密碼？（展開重置選項）",
        resetWarningText: "⚠️ 聲明與警告：由於採純本地零知識加密，遺失主密碼無法復原數據。重置將會「永久銷毀」此瀏覽器內的所有加密憑證，並允許你重新建立新的保險箱。",
        resetBtnText: "🗑️ 清空舊數據並重新開始",
        resetConfirmText: "⚠️ 最終確認：確定要永久銷毀目前保險箱內的所有資料並重置嗎？此操作不可逆！",
        resetSuccessText: "舊數據已成功銷毀！現在你可以輸入全新的主密碼開始使用。",
        addTitle: "新增憑證",
        siteNamePlaceholder: "網站 / 服務名稱 (例如: Google)",
        siteUserPlaceholder: "帳號 / Email",
        sitePassPlaceholder: "密碼",
        siteUrlPlaceholder: "連結 (選填)",
        generateBtn: "生成強密碼",
        addBtn: "安全鎖入 Safe Offline",
        listTitle: "已儲存憑證",
        searchPlaceholder: "搜尋網站或帳號...",
        emptyList: "你的離線保險箱目前是空的或無搜尋結果。",
        backupTitle: "資料與安全管理",
        changePassBtn: "🔑 修改主密碼",
        exportBtn: "匯出加密 JSON 備份檔",
        importTitle: "還原舊 JSON 備份檔",
        chooseFileBtn: "📁 選擇 JSON 備份檔案",
        importBtn: "匯入並覆蓋本地資料",
        noticeTitle: "🔒 安全與合規聲明",
        noticePoint1: "零知識架構：數據採 AES-GCM 原生加密，僅存於本地 (localStorage)，零上雲。",
        noticePoint2: "責任與復原：無「忘記密碼」功能。主密碼遺失將無法復原，請定期備份。",
        noticePoint3: "自動鎖定：為防範窺探，閒置 5 分鐘後將自動鎖定保險箱。",
        footerNotice: "純本地 AES-GCM 加密，資料零上雲。",
        statusUnlocked: "🔓 保險箱已解鎖",
        lockBtn: "手動鎖定",
        actionCopy: "複製",
        actionView: "顯示",
        actionHide: "隱藏",
        actionDelete: "刪除",
        linkText: "[開啟連結]",
        toastCopied: "密碼已複製！剪貼簿將於 30 秒後清除",
        toastAdded: "憑證已安全儲存！",
        toastDeleted: "憑證已刪除！",
        toastLocked: "因閒置逾時，保險箱已自動鎖定",
        toastPassChanged: "主密碼已順利變更！下次請使用新密碼解鎖。",
        alertEmptyPass: "請輸入主密碼！",
        alertWrongPass: "主密碼錯誤或數據已被損毀！",
        alertFillRequired: "請填寫服務名稱與密碼！",
        alertVerifyExport: "請輸入當前主密碼以驗證匯出：",
        alertSelectFile: "請先選擇要匯入的備份檔案！",
        alertImportConfirm: "⚠️ 警告：匯入將會覆蓋當前所有資料，確定要繼續嗎？",
        alertDeleteConfirm: "確定要永久刪除此憑證嗎？",
        promptNewPass: "請輸入新的主密碼：",
        promptConfirmPass: "請再次輸入新的主密碼以進行確認：",
        alertPassMismatch: "兩次輸入的新密碼不一致！",
        alertNoDataExport: "沒有可匯出的數據！",
        alertCapacityLimit: "⚠️ 保險箱已達上限 (100 條項目)，請先刪除舊憑證。"
    },
    en: {
        slogan: "Safe Offline · Yours Alone",
        unlockTitle: "Unlock Vault",
        masterKeyPlaceholder: "Enter Master Password (Cannot be recovered)",
        unlockBtn: "Unlock Safe Offline",
        resetToggleText: "❓ Forgot Master Password? (Expand reset options)",
        resetWarningText: "⚠️ Disclaimer & Warning: Due to pure local zero-knowledge encryption, data cannot be recovered if the key is lost. Resetting will PERMANENTLY DESTROY all encrypted data in this browser and allow you to set up a new vault.",
        resetBtnText: "🗑️ Clear Local Vault & Start Fresh",
        resetConfirmText: "⚠️ Final Confirmation: Are you sure you want to permanently purge all existing vault data? This operation is IRREVERSIBLE!",
        resetSuccessText: "Existing vault purged successfully! You can now set a new Master Password.",
        addTitle: "Add Credential",
        siteNamePlaceholder: "Service / Website Name (e.g. Google)",
        siteUserPlaceholder: "Username / Email",
        sitePassPlaceholder: "Password",
        siteUrlPlaceholder: "URL (Optional)",
        generateBtn: "Gen Password",
        addBtn: "Securely Save to Vault",
        listTitle: "Saved Credentials",
        searchPlaceholder: "Search site or user...",
        emptyList: "Your vault is empty or no search results.",
        backupTitle: "Data & Security Management",
        changePassBtn: "🔑 Change Master Password",
        exportBtn: "Export Encrypted Backup",
        importTitle: "Restore JSON Backup",
        chooseFileBtn: "📁 Select JSON Backup File",
        importBtn: "Import & Overwrite",
        noticeTitle: "🔒 Governance & Security",
        noticePoint1: "Zero-Knowledge: Local AES-GCM encryption only. Zero cloud transmission.",
        noticePoint2: "Accountability: No password reset. Master Password loss is permanent. Backup often.",
        noticePoint3: "Auto-Lock: Vault locks automatically after 5 minutes of inactivity.",
        footerNotice: "Pure Local AES-GCM Encryption. Zero Cloud Data.",
        statusUnlocked: "🔓 Vault Unlocked",
        lockBtn: "Lock Vault",
        actionCopy: "Copy",
        actionView: "View",
        actionHide: "Hide",
        actionDelete: "Delete",
        linkText: "[Open Link]",
        toastCopied: "Copied! Clipboard will clear in 30s",
        toastAdded: "Credential securely saved!",
        toastDeleted: "Credential deleted!",
        toastLocked: "Vault auto-locked due to inactivity.",
        toastPassChanged: "Master Password successfully changed!",
        alertEmptyPass: "Please enter master password!",
        alertWrongPass: "Incorrect password or corrupted data!",
        alertFillRequired: "Service name and password are required!",
        alertVerifyExport: "Enter Master Password to verify export:",
        alertSelectFile: "Please select a backup file!",
        alertImportConfirm: "⚠️ WARNING: Importing overwrites all current local data. Continue?",
        alertDeleteConfirm: "Are you sure you want to permanently delete this credential?",
        promptNewPass: "Enter your new Master Password:",
        promptConfirmPass: "Confirm your new Master Password:",
        alertPassMismatch: "Passwords do not match!",
        alertNoDataExport: "No data to export!",
        alertCapacityLimit: "⚠️ Vault limit reached (100 items). Please remove old credentials."
    }
};

let currentLang = localStorage.getItem('safe_offline_lang') || 'zh';
let currentKey = null;
let inactivityTimer;
window.vaultData = [];
const LOCK_TIMEOUT = 5 * 60 * 1000;

function t(key) { return i18n[currentLang][key]; }

function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('safe_offline_lang', lang);
    document.getElementById('btn-zh').classList.toggle('active', lang === 'zh');
    document.getElementById('btn-en').classList.toggle('active', lang === 'en');
    
    document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.getAttribute('data-i18n')));
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => el.placeholder = t(el.getAttribute('data-i18n-placeholder')));
    
    const fileInput = document.getElementById('import-file');
    if (!fileInput.files[0]) {
        document.getElementById('file-label').textContent = t('chooseFileBtn');
    }
    if (currentKey) renderList();
}

function updateFileName() {
    const fileInput = document.getElementById('import-file');
    const fileLabel = document.getElementById('file-label');
    if (fileInput.files[0]) {
        fileLabel.textContent = `📄 ${fileInput.files[0].name}`;
    } else {
        fileLabel.textContent = t('chooseFileBtn');
    }
}

function resetTimer() {
    clearTimeout(inactivityTimer);
    if (currentKey) {
        inactivityTimer = setTimeout(() => {
            lockVault();
            showToast(t('toastLocked'));
        }, LOCK_TIMEOUT);
    }
}

function lockVault() {
    currentKey = null;
    window.vaultData = [];
    document.getElementById('master-key').value = '';
    document.getElementById('search-input').value = '';
    document.getElementById('auth-card').style.display = 'block';
    document.getElementById('notice-section').style.display = 'block';
    document.getElementById('vault-content').style.display = 'none';
    clearTimeout(inactivityTimer);
}

function resetVault() {
    if (confirm(t('resetConfirmText'))) {
        localStorage.removeItem('safe_offline_data');
        alert(t('resetSuccessText'));
        location.reload();
    }
}

async function deriveKey(password, salt) {
    const enc = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
        { name: "PBKDF2", salt, iterations: 600000, hash: "SHA-256" },
        keyMaterial, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]
    );
}

async function encryptData(data, password) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveKey(password, salt);
    const ciphertext = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(JSON.stringify(data)));
    return { salt: Array.from(salt), iv: Array.from(iv), cipher: Array.from(new Uint8Array(ciphertext)) };
}

async function decryptData(encryptedObj, password) {
    const salt = new Uint8Array(encryptedObj.salt);
    const iv = new Uint8Array(encryptedObj.iv);
    const cipher = new Uint8Array(encryptedObj.cipher);
    const key = await deriveKey(password, salt);
    const decrypted = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, cipher);
    return JSON.parse(new TextDecoder().decode(decrypted));
}

async function unlockVault() {
    const masterPass = document.getElementById('master-key').value;
    if (!masterPass) return showToast(t('alertEmptyPass'));

    const unlockBtn = document.getElementById('unlock-btn');
    const authCard = document.getElementById('auth-card');
    unlockBtn.textContent = "⌛...";

    try {
        const storedData = localStorage.getItem('safe_offline_data');
        if (storedData) {
            window.vaultData = await decryptData(JSON.parse(storedData), masterPass);
        } else {
            window.vaultData = [];
        }
        currentKey = masterPass;

        // 🟢 解鎖成功視覺回饋：卡片閃爍綠光
        authCard.style.transition = "background 0.2s ease";
        authCard.style.background = "rgba(16, 185, 129, 0.25)";
        
        setTimeout(() => {
            authCard.style.background = "";
            document.getElementById('auth-card').style.display = 'none';
            document.getElementById('notice-section').style.display = 'none';
            document.getElementById('vault-content').style.display = 'block';
            renderList();
            resetTimer();
        }, 250);

    } catch (e) {
        alert(t('alertWrongPass'));
        document.getElementById('master-key').value = ''; // 錯誤時自動重置輸入框
    }
    unlockBtn.textContent = t('unlockBtn');
}

async function changeMasterPassword() {
    const newPass = prompt(t('promptNewPass'));
    if (!newPass) return;

    const confirmPass = prompt(t('promptConfirmPass'));
    if (newPass !== confirmPass) {
        return alert(t('alertPassMismatch'));
    }

    currentKey = newPass;
    await saveToStorage();
    showToast(t('toastPassChanged'));
}

// 密碼學拒絕取樣 (Rejection Sampling) - 消除取模偏差
function generatePassword() {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~|{}[]:;?><,./-=";
    const charLen = chars.length;
    let pass = "";
    const randomVals = new Uint8Array(1);
    const maxValid = 256 - (256 % charLen);
    
    while (pass.length < 16) {
        crypto.getRandomValues(randomVals);
        if (randomVals[0] < maxValid) {
            pass += chars[randomVals[0] % charLen];
        }
    }
    document.getElementById('site-pass').value = pass;
}

async function addEntry() {
    // 📊 記憶體用量監測：上限 100 條項目
    if (window.vaultData.length >= 100) {
        alert(t('alertCapacityLimit'));
        return;
    }

    const site = document.getElementById('site-name').value;
    const user = document.getElementById('site-user').value;
    const pass = document.getElementById('site-pass').value;
    const url = document.getElementById('site-url').value;

    if (!site || !pass) return alert(t('alertFillRequired'));

    window.vaultData.unshift({ site, user, pass, url, id: Date.now() });
    await saveToStorage();
    
    document.getElementById('site-name').value = '';
    document.getElementById('site-user').value = '';
    document.getElementById('site-pass').value = '';
    document.getElementById('site-url').value = '';
    
    renderList();
    showToast(t('toastAdded'));
}

async function deleteEntry(id) {
    if (!confirm(t('alertDeleteConfirm'))) return;
    window.vaultData = window.vaultData.filter(item => item.id !== id);
    await saveToStorage();
    renderList();
    showToast(t('toastDeleted'));
}

async function saveToStorage() {
    const encrypted = await encryptData(window.vaultData, currentKey);
    localStorage.setItem('safe_offline_data', JSON.stringify(encrypted));
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast(t('toastCopied'));
        setTimeout(() => { navigator.clipboard.writeText(''); }, 30000);
    });
}

function el(tag, text, className) {
    const e = document.createElement(tag);
    if (text) e.textContent = text;
    if (className) e.className = className;
    return e;
}

function renderList() {
    if (!currentKey) return;
    const container = document.getElementById('pass-list');
    container.innerHTML = '';
    const searchQ = document.getElementById('search-input').value.toLowerCase();
    
    const filtered = window.vaultData.filter(item => 
        item.site.toLowerCase().includes(searchQ) || 
        item.user.toLowerCase().includes(searchQ)
    );

    if (filtered.length === 0) {
        container.appendChild(el('p', t('emptyList'), 'notice-text'));
        return;
    }

    filtered.forEach(item => {
        const div = el('div', '', 'item');
        
        const header = el('div', '', 'item-header');
        const titleStr = item.user ? `${item.site} (${item.user})` : item.site;
        const title = el('strong', titleStr);
        header.appendChild(title);
        if (item.url) {
            const link = el('a', t('linkText'));
            link.href = item.url; link.target = "_blank"; link.style.color = "var(--accent-color)"; link.style.fontSize = "0.85rem";
            header.appendChild(link);
        }
        
        const actionRow = el('div', '', 'item-header');
        actionRow.style.marginTop = "5px";
        
        const passDisplay = el('code', '••••••••');
        const btnGroup = el('div', '', 'item-actions');
        
        const viewBtn = el('button', t('actionView'));
        viewBtn.setAttribute('aria-label', `顯示 ${item.site} 的密碼`);
        viewBtn.addEventListener('click', () => {
            const isMasked = passDisplay.textContent === '••••••••';
            passDisplay.textContent = isMasked ? item.pass : '••••••••';
            viewBtn.textContent = isMasked ? t('actionHide') : t('actionView');
        });

        const copyBtn = el('button', t('actionCopy'));
        copyBtn.setAttribute('aria-label', `複製 ${item.site} 的密碼`);
        copyBtn.addEventListener('click', () => copyToClipboard(item.pass));
        
        const delBtn = el('button', t('actionDelete'), 'btn-danger');
        delBtn.setAttribute('aria-label', `刪除 ${item.site} 的憑證`);
        delBtn.addEventListener('click', () => deleteEntry(item.id));

        btnGroup.append(viewBtn, " ", copyBtn, " ", delBtn);
        actionRow.append(passDisplay, btnGroup);
        
        div.append(header, actionRow);
        container.appendChild(div);
    });
}

function exportData() {
    const check = prompt(t('alertVerifyExport'));
    if (check !== currentKey) return alert(t('alertWrongPass'));

    const dataStr = localStorage.getItem('safe_offline_data');
    if (!dataStr) return alert(t('alertNoDataExport'));
    const blob = new Blob([dataStr], { type: "application/json" });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `SafeOffline_Backup_${new Date().toISOString().slice(0,10)}.json`;
    a.click();
}

function importData() {
    const fileInput = document.getElementById('import-file');
    if (!fileInput.files[0]) return alert(t('alertSelectFile'));
    if (!confirm(t('alertImportConfirm'))) return;

    const reader = new FileReader();
    reader.onload = async function(e) {
        try {
            const parsed = JSON.parse(e.target.result);
            window.vaultData = await decryptData(parsed, currentKey);
            localStorage.setItem('safe_offline_data', e.target.result);
            renderList();
            alert(t('toastAdded'));
            fileInput.value = '';
            updateFileName();
        } catch (err) {
            alert(t('alertWrongPass'));
        }
    };
    reader.readAsText(fileInput.files[0]);
}

// 綁定事件監聽器與初始化
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('btn-zh').addEventListener('click', () => setLanguage('zh'));
    document.getElementById('btn-en').addEventListener('click', () => setLanguage('en'));
    document.getElementById('unlock-btn').addEventListener('click', unlockVault);
    document.getElementById('btn-reset').addEventListener('click', resetVault);
    document.getElementById('btn-lock').addEventListener('click', lockVault);
    document.getElementById('btn-gen-pass').addEventListener('click', generatePassword);
    document.getElementById('btn-add-entry').addEventListener('click', addEntry);
    document.getElementById('search-input').addEventListener('input', renderList);
    document.getElementById('btn-change-pass').addEventListener('click', changeMasterPassword);
    document.getElementById('btn-export').addEventListener('click', exportData);
    document.getElementById('import-file').addEventListener('change', updateFileName);
    document.getElementById('btn-import').addEventListener('click', importData);

    // ⌨️ 鍵盤支援：主密碼框 Enter 鍵直接解鎖
    document.getElementById('master-key').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') unlockVault();
    });

    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('keydown', resetTimer);

    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js')
            .then(reg => console.log('SW Registered:', reg.scope))
            .catch(err => console.log('SW Registration Failed:', err));
    }

    setLanguage(currentLang);
    lockVault();
});
