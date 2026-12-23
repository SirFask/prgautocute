(function() {
    const style = document.createElement('style');
    style.innerHTML = `
        /* ปุ่ม 3 ขีด มุมซ้ายบน */
        .sb-toggle {
            position: fixed; top: 15px; left: 20px; z-index: 1001;
            background: linear-gradient(135deg, #d4a656, #b58333); color: #fff;
            border: none; width: 42px; height: 42px; border-radius: 10px;
            font-size: 1.3rem; cursor: pointer; display: flex; align-items: center; justify-content: center;
            box-shadow: 0 4px 12px rgba(181, 131, 51, 0.3);
            transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), background 0.3s;
        }
        .sb-toggle:hover { transform: scale(1.08); }

        /* พื้นหลังเงาเบลอ (ค่อยๆ จางเข้าและออกช้าๆ) */
        .sb-backdrop {
            position: fixed; inset: 0; background: rgba(61, 50, 34, 0.25);
            backdrop-filter: blur(3px); z-index: 999;
            opacity: 0; visibility: hidden;
            transition: opacity 0.6s ease, visibility 0.6s ease;
        }
        .sb-backdrop.open { opacity: 1; visibility: visible; }

        /* ตัวแถบเมนูสไลด์ด้านซ้าย + เอฟเฟกต์เงาตามช้าๆ ทั้งเข้าและออก */
        .sb-drawer {
            position: fixed; top: 0; left: 0; width: 280px; height: 100vh;
            background: linear-gradient(180deg, #fffcf5 0%, #f4ebd9 100%);
            border-right: 2px solid #d4a656; z-index: 1000;
            padding: 80px 22px 30px; display: flex; flex-direction: column; justify-content: space-between;
            transform: translateX(-105%);
            box-shadow: 0 0 0 rgba(138, 108, 62, 0);
            transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.75s ease-out;
        }
        .sb-drawer.open {
            transform: translateX(0);
            box-shadow: 25px 0 60px rgba(92, 70, 40, 0.28), 8px 0 25px rgba(212, 166, 86, 0.22);
        }

        .sb-title { font-size: 0.82rem; font-weight: 700; color: #8f6420; margin-bottom: 12px; letter-spacing: 0.5px; border-bottom: 1px solid #e6d5b8; padding-bottom: 6px; }
        .sb-menu { display: flex; flex-direction: column; gap: 10px; }
        .sb-link {
            display: flex; align-items: center; gap: 12px; padding: 12px 16px;
            background: #fffcf5; border: 1px solid #e6d5b8; border-radius: 10px;
            text-decoration: none; color: #4a371c; font-weight: 600; font-size: 0.95rem;
            transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
            box-shadow: 0 2px 8px rgba(138, 108, 62, 0.04);
        }
        .sb-link:hover {
            transform: translateX(6px); background: linear-gradient(135deg, #d4a656, #b58333);
            color: #fff; border-color: #b58333; box-shadow: 0 6px 18px rgba(181, 131, 51, 0.25);
        }
        .sb-footer { font-size: 0.8rem; color: #857052; text-align: center; border-top: 1px solid #e6d5b8; padding-top: 15px; }
    `;
    document.head.appendChild(style);

    // สร้างปุ่ม 3 ขีด และตัวแถบสไลด์
    const btn = document.createElement('button');
    btn.className = 'sb-toggle';
    btn.innerHTML = '☰';
    btn.title = 'เปิด/ปิดเมนูด้านข้าง';

    const backdrop = document.createElement('div');
    backdrop.className = 'sb-backdrop';

    const drawer = document.createElement('aside');
    drawer.className = 'sb-drawer';
    drawer.innerHTML = `
        <div>
            <div class="sb-title">✨ เมนูระบบงานออกแบบ</div>
            <div class="sb-menu">
                <a href="index.html" class="sb-link">🏠 หน้าหลักสตูดิโอ</a>
                <a href="crop.html" class="sb-link">✂️ 1. ระบบตัดภาพ & แต่งรูป</a>
                <a href="blueprint.html" class="sb-link">📐 2. ระบบเขียนแบบ Blueprint</a>
                <a href="viewer3d.html" class="sb-link">🧊 3. ระบบจำลองโมเดล 3D</a>
            </div>
        </div>
        <div class="sb-footer">GOLD DESIGN STUDIO<br>Workspace ครบวงจร</div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);
    document.body.appendChild(btn);

    let isOpen = false;
    function toggleMenu(state) {
        isOpen = typeof state === 'boolean' ? state : !isOpen;
        drawer.classList.toggle('open', isOpen);
        backdrop.classList.toggle('open', isOpen);
        btn.innerHTML = isOpen ? '✕' : '☰';
    }

    btn.onclick = () => toggleMenu();
    backdrop.onclick = () => toggleMenu(false);
})();
