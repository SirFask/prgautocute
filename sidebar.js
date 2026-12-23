(function() {
    const ICONS = {
        note: (typeof GOLD_ICONS !== 'undefined' && GOLD_ICONS.note) ? GOLD_ICONS.note : `<svg viewBox="0 0 24 24" width="1.15em" height="1.15em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
        close: `<svg viewBox="0 0 24 24" width="1.15em" height="1.15em" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
        copy: `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
        trash: `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
        book: `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`
    };

    const style = document.createElement('style');
    style.innerHTML = `
        .sb-toggle {
            position: fixed; top: 15px; left: 20px; z-index: 1001;
            background: linear-gradient(135deg, #d4a656, #b58333); color: #fff;
            border: none; width: 42px; height: 42px; border-radius: 10px;
            font-size: 1.2rem; cursor: pointer; display: flex; align-items: center; justify-content: center;
            box-shadow: 0 4px 12px rgba(181, 131, 51, 0.3);
            transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), background 0.3s;
        }
        .sb-toggle:hover { transform: scale(1.08); }
        .sb-backdrop {
            position: fixed; inset: 0; background: rgba(61, 50, 34, 0.25);
            backdrop-filter: blur(3px); z-index: 999; opacity: 0; visibility: hidden;
            transition: opacity 0.6s ease, visibility 0.6s ease;
        }
        .sb-backdrop.open { opacity: 1; visibility: visible; }
        .sb-drawer {
            position: fixed; top: 0; left: 0; width: 330px; height: 100vh;
            background: linear-gradient(180deg, #fffcf5 0%, #f4ebd9 100%);
            border-right: 2px solid #d4a656; z-index: 1000;
            padding: 72px 18px 18px; display: flex; flex-direction: column; justify-content: space-between;
            transform: translateX(-105%);
            box-shadow: 0 0 0 rgba(138, 108, 62, 0);
            transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.75s ease-out;
        }
        .sb-drawer.open {
            transform: translateX(0);
            box-shadow: 25px 0 60px rgba(92, 70, 40, 0.28), 8px 0 25px rgba(212, 166, 86, 0.22);
        }
        .sb-header-row { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #e6d5b8; padding-bottom: 8px; margin-bottom: 10px; }
        .sb-title { font-size: 0.9rem; font-weight: 700; color: #8f6420; display: inline-flex; align-items: center; gap: 6px; }
        .sb-status { font-size: 0.75rem; color: #b58333; font-weight: 600; }
        .sb-body { flex: 1; display: flex; flex-direction: column; overflow: hidden; margin-bottom: 12px; }
        .sb-note {
            width: 100%; flex: 1; resize: none; padding: 12px;
            background-color: #fffdf9;
            background-image: linear-gradient(transparent 27px, #ebd9b4 28px);
            background-size: 100% 28px;
            line-height: 28px; font-size: 0.92rem; color: #3d3222;
            border: 1.5px solid #d4a656; border-radius: 10px; outline: none;
        }
        .sb-guide {
            display: none; flex: 1; overflow-y: auto; padding: 10px;
            background: #fffdf9; border: 1.5px solid #d4a656; border-radius: 10px;
            font-size: 0.8rem; color: #4a371c; line-height: 1.45;
        }
        .sb-guide::-webkit-scrollbar { width: 4px; }
        .sb-guide::-webkit-scrollbar-thumb { background: #d4a656; border-radius: 4px; }
        .sb-file-item { padding: 7px 8px; border-bottom: 1px dashed #e6d5b8; }
        .sb-file-item:last-child { border-bottom: none; }
        .sb-file-item strong { color: #8f6420; display: block; font-size: 0.84rem; }
        .sb-actions { display: flex; gap: 8px; margin-bottom: 10px; }
        .sb-btn {
            flex: 1; padding: 7px; border-radius: 6px; font-size: 0.8rem; font-weight: 600;
            cursor: pointer; border: 1px solid #d4a656; background: #f4ebd9; color: #5c4628;
            display: inline-flex; align-items: center; justify-content: center; gap: 5px; transition: 0.2s;
        }
        .sb-btn:hover { background: #b58333; color: #fff; }
        .sb-footer { text-align: center; border-top: 1px solid #e6d5b8; padding-top: 10px; }
        .sb-doc-btn {
            width: 100%; padding: 6px 10px; border-radius: 6px; font-size: 0.76rem; font-weight: 600;
            background: #ebd9b4; color: #5c4628; border: 1px solid #c99846; cursor: pointer;
            display: inline-flex; align-items: center; justify-content: center; gap: 6px; transition: 0.2s;
        }
        .sb-doc-btn:hover { background: #c99846; color: #fff; }
    `;
    document.head.appendChild(style);
    const btn = document.createElement('button');
    btn.className = 'sb-toggle';
    btn.innerHTML = ICONS.note;
    btn.title = 'เปิด/ปิดกระดานจดรายละเอียด';

    const backdrop = document.createElement('div');
    backdrop.className = 'sb-backdrop';

    const drawer = document.createElement('aside');
    drawer.className = 'sb-drawer';
    drawer.innerHTML = `
        <div class="sb-body">
            <div class="sb-header-row">
                <span class="sb-title" id="sbTitle">${ICONS.note} รายละเอียดเขียน / โน้ตงาน</span>
                <span class="sb-status" id="sbStatus">บันทึกอัตโนมัติ</span>
            </div>
            <textarea id="sbTextarea" class="sb-note" placeholder="พิมพ์รายละเอียดงาน ขนาดห้อง สเปควัสดุ หรือบันทึกช่วยจำที่นี่..."></textarea>
            <div id="sbGuide" class="sb-guide">
                <div class="sb-file-item"><strong>1. index.html</strong>หน้าหลักศูนย์รวมระบบ พื้นหลังแบ่งเฉียง 2 โซน และปุ่มสไลด์เลือก 4 หมวดหมู่</div>
                <div class="sb-file-item"><strong>2. gold.css</strong>ไฟล์ตกแต่งธีมทองไข่ ขยายพื้นที่เต็มจอ 100% และเอฟเฟกต์แสงวิ่งวนรอบกรอบ</div>
                <div class="sb-file-item"><strong>3. icons.js</strong>คลังไอคอนลายเส้น Vector SVG คมชัดทุกหน้าจอ ไม่พึ่งฟอนต์หรือ Emoji</div>
                <div class="sb-file-item"><strong>4. sidebar.js</strong>แถบสไลด์สมุดโน้ตบันทึกอัตโนมัติ พร้อมคู่มือโครงสร้างไฟล์ระบบด้านล่าง</div>
                <div class="sb-file-item"><strong>5. crop.html</strong>หมวดตัดภาพ & แต่งรูป 30 ฟีเจอร์ รองรับลากไฟล์มาวางและกด Ctrl+V</div>
                <div class="sb-file-item"><strong>6. blueprint.html</strong>หมวดเขียนแบบแปลน 30 ฟีเจอร์ มีสัญลักษณ์ประตู เฟอร์นิเจอร์ และเลเยอร์ภาพร่าง</div>
                <div class="sb-file-item"><strong>7. viewer3d.html</strong>หมวดจำลอง 3D 30 ฟีเจอร์ ขึ้นทรงอาคาร หมุน 360° นำเข้า/ส่งออก .OBJ</div>
                <div class="sb-file-item"><strong>8. boq.html</strong>หมวดคำนวณพื้นที่ ปริมาณวัสดุ ประเมินงบประมาณ และส่งออกใบราคา .PNG</div>
            </div>
        </div>
        <div>
            <div class="sb-actions" id="sbNoteActions">
                <button class="sb-btn" id="sbCopyBtn">${ICONS.copy} คัดลอก</button>
                <button class="sb-btn" id="sbClearBtn">${ICONS.trash} ล้างกระดาน</button>
            </div>
            <div class="sb-footer">
                <button class="sb-doc-btn" id="sbDocToggle">${ICONS.book} คู่มือโครงสร้างไฟล์ระบบ (8 ไฟล์)</button>
            </div>
        </div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);
    document.body.appendChild(btn);

    const textarea = document.getElementById('sbTextarea');
    const guide = document.getElementById('sbGuide');
    const titleEl = document.getElementById('sbTitle');
    const status = document.getElementById('sbStatus');
    const noteActions = document.getElementById('sbNoteActions');
    const docToggle = document.getElementById('sbDocToggle');

    textarea.value = localStorage.getItem('gold_studio_notes') || '';

    textarea.oninput = () => {
        localStorage.setItem('gold_studio_notes', textarea.value);
        status.innerText = 'กำลังบันทึก...';
        clearTimeout(window.sbTimer);
        window.sbTimer = setTimeout(() => { status.innerText = 'บันทึกแล้ว'; }, 500);
    };

    document.getElementById('sbCopyBtn').onclick = () => {
        navigator.clipboard.writeText(textarea.value);
        status.innerText = 'คัดลอกแล้ว';
    };

    document.getElementById('sbClearBtn').onclick = () => {
        if (confirm('ต้องการล้างข้อความทั้งหมดใช่ไหมครับ?')) {
            textarea.value = '';
            localStorage.removeItem('gold_studio_notes');
            status.innerText = 'ล้างข้อมูลแล้ว';
        }
    };

    let isGuideMode = false;
    docToggle.onclick = () => {
        isGuideMode = !isGuideMode;
        textarea.style.display = isGuideMode ? 'none' : 'block';
        noteActions.style.display = isGuideMode ? 'none' : 'flex';
        guide.style.display = isGuideMode ? 'block' : 'none';
        titleEl.innerHTML = isGuideMode ? `${ICONS.book} คู่มือดูแลระบบ (8 ไฟล์)` : `${ICONS.note} รายละเอียดเขียน / โน้ตงาน`;
        status.innerText = isGuideMode ? 'GOLD STUDIO' : 'บันทึกอัตโนมัติ';
        docToggle.innerHTML = isGuideMode ? '← กลับไปหน้าเขียนโน้ต' : `${ICONS.book} คู่มือโครงสร้างไฟล์ระบบ (8 ไฟล์)`;
    };

    let isOpen = false;
    function toggleMenu(state) {
        isOpen = typeof state === 'boolean' ? state : !isOpen;
        drawer.classList.toggle('open', isOpen);
        backdrop.classList.toggle('open', isOpen);
        btn.innerHTML = isOpen ? ICONS.close : ICONS.note;
    }

    btn.onclick = () => toggleMenu();
    backdrop.onclick = () => toggleMenu(false);
})();
