// Generates a self-contained single HTML file (pure HTML/CSS/JS) containing the complete game
// so teachers can run it directly on Chrome/Edge offline without any server or build step.

export function downloadStandaloneHtml(): void {
  const html = `<!doctype html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Nhảy Bao Bố – Ai Nhanh Hơn? | Tin học lớp 3</title>
<style>
  :root{--ink:#1f2a37;--cream:#fffdf7;--orange:#f26419;--blue:#1b7ac9;--green:#1d9b5e;--gold:#facc15;--red:#dc2626;}
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:"Be Vietnam Pro",system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:linear-gradient(180deg,#d8f1ff 0%,#eef9ff 55%,#e8f7df 100%);color:var(--ink);min-height:100vh;padding:14px}
  .wrap{max-width:1280px;margin:0 auto;display:flex;flex-direction:column;gap:12px}
  .top{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;background:var(--cream);border:3px solid var(--ink);border-radius:20px;padding:12px 18px;box-shadow:0 5px 0 rgba(31,42,55,.15)}
  .title{font-size:clamp(1.3rem,2.6vw,2rem);font-weight:900;color:#c2410c;line-height:1.15}
  .sub{font-size:.95rem;color:#475569;margin-top:2px;font-weight:600}
  .top-btns{display:flex;flex-wrap:wrap;gap:8px}
  button{font-family:inherit;cursor:pointer;border:2px solid var(--ink);border-radius:12px;font-weight:800;padding:9px 14px;font-size:.9rem;background:#fff;color:var(--ink);transition:transform .12s ease,opacity .15s ease}
  button:active:not(:disabled){transform:translateY(2px)}
  button:disabled{opacity:.42;cursor:not-allowed}
  .btn-orange{background:var(--orange);color:#fff;box-shadow:0 4px 0 #9a3412}
  .btn-blue{background:var(--blue);color:#fff;box-shadow:0 3px 0 #1e3a8a}
  .btn-green{background:var(--green);color:#fff;box-shadow:0 3px 0 #14532d}
  .btn-gold{background:var(--gold);color:var(--ink);box-shadow:0 3px 0 #a16207}
  .btn-red{background:#fee2e2;color:#b91c1c;border-color:var(--red)}
  .arena{border:3px solid var(--ink);border-radius:24px;overflow:hidden;background:#8fd8ff;box-shadow:0 8px 0 rgba(31,42,55,.16)}
  .sky{position:relative;height:78px;background:linear-gradient(180deg,#74c7ff,#cdeeff);overflow:hidden;display:flex;align-items:flex-end;justify-content:space-around;padding:0 24px}
  .sun{position:absolute;right:26px;top:10px;width:44px;height:44px;border-radius:50%;background:#fde047;box-shadow:0 0 20px rgba(250,204,21,.75)}
  .bunting{position:absolute;top:0;left:0;right:0;height:28px;display:flex;justify-content:space-around;border-top:3px solid var(--ink)}
  .flag{width:0;height:0;border-left:14px solid transparent;border-right:14px solid transparent;border-top:22px solid #ef4444;animation:flutter 2.2s ease-in-out infinite}
  @keyframes flutter{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(4deg)}}
  .turf{background:#6fc254;border-top:3px solid var(--ink);padding:12px 16px 14px}
  .markers{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:.82rem;font-weight:900;color:#fff}
  .tag-start{background:#1e6b3a;padding:4px 10px;border-radius:8px}
  .tag-end{background:var(--red);padding:4px 10px;border-radius:8px}
  .track{position:relative;border:3px solid var(--cream);border-radius:16px;overflow:hidden}
  .start-line{position:absolute;top:0;bottom:0;left:88px;width:5px;background:#fff;z-index:2}
  .finish-line{position:absolute;top:0;bottom:0;right:46px;width:24px;z-index:2;border-left:2px solid var(--ink);border-right:2px solid var(--ink);background:conic-gradient(#1f2a37 90deg,#fff 90deg 180deg,#1f2a37 180deg 270deg,#fff 270deg);background-size:12px 12px}
  .lane{position:relative;height:48px;display:flex;align-items:center;border-bottom:1px dashed rgba(255,255,255,.55)}
  .lane:nth-child(odd){background:#7ed15b}.lane:nth-child(even){background:#6cc24b}.lane:last-child{border-bottom:none}
  .lnum{position:absolute;left:10px;width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.88);display:flex;align-items:center;justify-content:center;font-weight:900;font-size:.82rem;color:#1e6b3a;z-index:3}
  .racer-track{position:relative;width:100%;height:100%;padding-left:92px;padding-right:70px}
  .racer-pos{position:absolute;top:0;bottom:0;left:92px;right:70px;display:flex;align-items:flex-end;will-change:transform}
  .racer{position:relative;display:flex;flex-direction:column;align-items:center;animation:idleHop 1.3s ease-in-out infinite}
  .racer.racing{animation:none}
  .racer.win{animation:winJump .6s ease-in-out infinite}
  @keyframes idleHop{0%,100%{transform:translateY(0)}55%{transform:translateY(-7px)}}
  @keyframes winJump{0%,100%{transform:translateY(0) scale(1.08)}45%{transform:translateY(-15px) scale(1.16)}}
  .rname{position:absolute;left:calc(100% + 4px);top:4px;white-space:nowrap;background:rgba(255,253,247,.95);padding:1px 7px;border-radius:7px;font-size:.78rem;font-weight:900;box-shadow:0 1px 2px rgba(0,0,0,.15)}
  .win .rname{background:var(--gold);border:2px solid var(--ink)}
  .bottom{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;background:var(--cream);border:3px solid var(--ink);border-radius:20px;padding:14px 20px;box-shadow:0 5px 0 rgba(31,42,55,.15)}
  .stats{display:flex;flex-wrap:wrap;gap:18px;font-size:1rem;font-weight:700}
  .stats strong{font-size:1.35rem;font-variant-numeric:tabular-nums}
  .start-cta{font-size:clamp(1.1rem,2vw,1.5rem);padding:14px 30px;border-radius:16px}
  .modal-bg{position:fixed;inset:0;background:rgba(15,23,42,.5);display:none;align-items:center;justify-content:center;padding:14px;z-index:50}
  .modal-bg.open{display:flex}
  .modal{background:var(--cream);border:4px solid var(--ink);border-radius:26px;max-width:780px;width:100%;max-height:92vh;overflow-y:auto;padding:24px;box-shadow:0 12px 0 rgba(31,42,55,.25)}
  .modal h2{font-size:1.7rem;font-weight:900;margin-bottom:8px}
  .opts{display:flex;flex-direction:column;gap:10px;margin:16px 0}
  .opt{display:flex;align-items:center;gap:12px;text-align:left;padding:14px 16px;font-size:1.1rem;border-radius:16px;border-width:3px}
  .opt.A{background:#eff6ff;border-color:#2563eb;color:#1e3a8a}
  .opt.B{background:#fffbeb;border-color:#d97706;color:#78350f}
  .opt.C{background:#fdf2f8;border-color:#db2777;color:#831843}
  .opt.sel{outline:4px solid var(--ink);transform:scale(1.01)}
  .opt.ok{background:#dcfce7;border-color:#15803d;color:#14532d}
  .opt.bad{background:#ffe4e6;border-color:#be123c;color:#881337}
  .feedback{padding:14px;border-radius:16px;border:3px solid;text-align:center;font-size:1.35rem;font-weight:900;margin:12px 0}
  .feedback.ok{background:#dcfce7;border-color:#15803d;color:#14532d}
  .feedback.bad{background:#fef3c7;border-color:#d97706;color:#78350f}
  .list-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px;margin-top:12px}
  .st-item{display:flex;justify-content:space-between;align-items:center;padding:8px 12px;border-radius:12px;border:2px solid #cbd5e1;background:#fff;font-weight:700}
  .st-item.called{background:#dcfce7;border-color:#16a34a;color:#14532d}
  .st-item.uncalled{background:#fffbeb;border-color:#f59e0b;color:#78350f}
  .progress{height:16px;background:#e2e8f0;border:2px solid var(--ink);border-radius:999px;overflow:hidden;margin:8px 0 12px}
  .progress>div{height:100%;background:#16a34a;transition:width .3s}
  textarea,input[type=text]{width:100%;padding:10px;border:2px solid #cbd5e1;border-radius:12px;font:inherit;margin-top:6px}
  .drawer{position:fixed;top:0;right:0;bottom:0;width:300px;background:var(--cream);border-left:4px solid var(--ink);padding:16px;display:none;flex-direction:column;gap:8px;z-index:60;overflow-y:auto;box-shadow:-10px 0 28px rgba(0,0,0,.22)}
  .drawer.open{display:flex}
  .toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:var(--ink);color:#fff;padding:10px 18px;border-radius:12px;font-weight:700;display:none;z-index:80}
  .toast.show{display:block}
  canvas#confetti{position:fixed;inset:0;pointer-events:none;z-index:70}
  .center{text-align:center}
  .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  .empty{padding:48px 16px;text-align:center;color:#fff;font-size:1.15rem;font-weight:800}
</style>
</head>
<body>
<canvas id="confetti"></canvas>
<div class="wrap">
  <header class="top">
    <div>
      <h1 class="title">NHẢY BAO BỐ – AI NHANH HƠN?</h1>
      <p class="sub">“Cùng tham gia cuộc đua nhảy bao bố để xem bạn nào may mắn được chọn nhé!”</p>
    </div>
    <div class="top-btns">
      <button id="btnOpenRoster">Danh sách</button>
      <button id="btnOpenTracking">Theo dõi</button>
      <button id="btnToggleSound">Âm thanh: BẬT</button>
      <button id="btnToggleCtrl" class="btn-blue">Điều khiển</button>
    </div>
  </header>

  <section class="arena">
    <div class="sky">
      <div class="bunting" id="bunting"></div>
      <div class="sun"></div>
      <span style="font-size:28px">🌳</span>
      <span style="font-size:24px">🎈</span>
      <span style="font-size:26px">🧒</span>
      <span style="font-size:26px">👧</span>
      <span style="font-size:26px">👦</span>
      <span style="font-size:24px">🎈</span>
      <span style="font-size:28px">🌳</span>
    </div>
    <div class="turf">
      <div class="markers">
        <span class="tag-start">VẠCH XUẤT PHÁT</span>
        <span id="heatInfo"></span>
        <span class="tag-end">🏁 VẠCH ĐÍCH</span>
      </div>
      <div class="track" id="track"></div>
    </div>
  </section>

  <footer class="bottom">
    <button id="btnStart" class="btn-orange start-cta">BẮT ĐẦU CUỘC ĐUA!</button>
    <div class="stats">
      <div>Chưa gọi: <strong id="statUncalled" style="color:#c2410c">0</strong></div>
      <div>Đã tham gia: <strong id="statCalled" style="color:#15803d">0</strong></div>
      <div>Số lượt đã chơi: <strong id="statRounds" style="color:#1b7ac9">0</strong></div>
    </div>
  </footer>
</div>

<!-- Winner Modal -->
<div class="modal-bg" id="winnerModal">
  <div class="modal center">
    <div style="font-size:58px">🏆🎉</div>
    <p style="font-weight:900;color:#1e6b3a;font-size:1.15rem">CHÚC MỪNG!</p>
    <h2 id="winnerText" style="font-size:2.1rem;color:#c2410c;margin:6px 0 12px"></h2>
    <p style="color:#475569;margin-bottom:18px">Bạn vẫn ở trạng thái <b>chưa được gọi</b> cho đến khi giáo viên bấm <b>XÁC NHẬN ĐÃ GỌI</b>.</p>
    <div class="row" style="justify-content:center">
      <button id="btnOpenQ" class="btn-orange" style="font-size:1.25rem;padding:14px 28px">MỞ CÂU HỎI</button>
    </div>
    <div class="row" style="justify-content:center;margin-top:12px">
      <button id="btnConfirmW" class="btn-green">XÁC NHẬN ĐÃ GỌI</button>
      <button id="btnRepickW" class="btn-gold">CHỌN LẠI</button>
    </div>
  </div>
</div>

<!-- Question Modal -->
<div class="modal-bg" id="questionModal">
  <div class="modal">
    <div class="row" style="justify-content:space-between;margin-bottom:10px">
      <h2 style="font-size:1.3rem;margin:0;color:#1b7ac9" id="qHeader"></h2>
      <button id="btnCloseQ">Đóng</button>
    </div>
    <div id="qBody"></div>
    <div class="row" style="justify-content:space-between;margin-top:18px;border-top:2px dashed #cbd5e1;padding-top:12px">
      <span style="font-size:.88rem;color:#475569;font-weight:600">Xác nhận sau khi học sinh trả lời:</span>
      <div class="row">
        <button id="btnConfirmQ" class="btn-green">XÁC NHẬN ĐÃ GỌI</button>
        <button id="btnRepickQ" class="btn-gold">CHỌN LẠI</button>
      </div>
    </div>
  </div>
</div>

<!-- Roster Modal -->
<div class="modal-bg" id="rosterModal">
  <div class="modal">
    <div class="row" style="justify-content:space-between">
      <h2>Quản lý danh sách học sinh</h2>
      <button id="btnCloseRoster">Đóng</button>
    </div>
    <p id="rosterStats" style="font-weight:700;color:#475569;margin-bottom:10px"></p>
    <label style="font-weight:800">Dán nhiều tên (mỗi tên một dòng, tối đa 50):</label>
    <textarea id="bulkInput" rows="5" placeholder="Nguyễn Minh An&#10;Trần Bảo Châu&#10;..."></textarea>
    <div class="row" style="margin:8px 0 14px">
      <button id="btnBulkReplace" class="btn-orange">Thay toàn bộ</button>
      <button id="btnBulkAppend" class="btn-blue">Thêm vào cuối</button>
      <button id="btnClearAll" class="btn-red">Xóa danh sách</button>
    </div>
    <div class="row">
      <input type="text" id="singleInput" placeholder="Thêm nhanh 1 học sinh..." style="flex:1;margin:0" />
      <button id="btnAddOne" class="btn-green">Thêm</button>
    </div>
    <div class="list-grid" id="rosterList"></div>
  </div>
</div>

<!-- Tracking Modal -->
<div class="modal-bg" id="trackingModal">
  <div class="modal">
    <div class="row" style="justify-content:space-between">
      <h2>Bảng theo dõi học sinh</h2>
      <button id="btnCloseTracking">Đóng</button>
    </div>
    <p id="trackStats" style="font-weight:800;margin-top:6px"></p>
    <div class="progress"><div id="trackBar" style="width:0%"></div></div>
    <div class="list-grid" id="trackList"></div>
    <div class="row" style="justify-content:flex-end;margin-top:16px">
      <button id="btnResetFromTrack" class="btn-gold">Chơi lại từ đầu</button>
    </div>
  </div>
</div>

<!-- Teacher Control Drawer -->
<aside class="drawer" id="drawer">
  <div class="row" style="justify-content:space-between;margin-bottom:6px">
    <h3 style="font-size:1.15rem;font-weight:900">Điều khiển giáo viên</h3>
    <button id="btnCloseDrawer">Đóng</button>
  </div>
  <button id="dStart" class="btn-orange">1. BẮT ĐẦU CUỘC ĐUA!</button>
  <button id="dOpenQ" class="btn-blue">2. MỞ CÂU HỎI</button>
  <button id="dCheck" class="btn-gold">3. KIỂM TRA ĐÁP ÁN</button>
  <button id="dNextQ" class="btn-blue">4. CÂU HỎI TIẾP THEO</button>
  <button id="dConfirm" class="btn-green">5. XÁC NHẬN ĐÃ GỌI</button>
  <button id="dRepick" class="btn-gold">6. CHỌN LẠI</button>
  <button id="dRoster">7. DANH SÁCH HỌC SINH</button>
  <button id="dTrack">8. BẢNG THEO DÕI</button>
  <button id="dSound">9. BẬT/TẮT ÂM THANH</button>
  <button id="dReset" class="btn-red">10. CHƠI LẠI TỪ ĐẦU</button>
</aside>

<div class="toast" id="toast"></div>

<script>
(function(){
  const KEY='nhay_bao_bo_standalone_v1';
  const MAX=50;
  const COLORS=['#f97316','#2563eb','#ec4899','#10b981','#8b5cf6','#eab308','#06b6d4','#ef4444','#14b8a6','#f43f5e'];
  const DEFAULT_NAMES=['Minh An','Bảo Châu','Gia Huy','Khánh Linh','Nhật Minh','Ngọc Hân','Quốc Bảo','Thanh Hà','Tuấn Kiệt','Phương Nhi'];
  const DEFAULT_QS=[
    {id:'q1',prompt:'Máy tính để bàn có những bộ phận cơ bản nào?',options:{A:'Màn hình, bàn phím, thân máy và chuột.',B:'Màn hình, máy in, loa và bàn.',C:'Thân máy, loa, bàn và máy in.'},correct:'A'},
    {id:'q2',prompt:'Bộ phận nào của máy tính dùng để nhập thông tin?',options:{A:'Màn hình.',B:'Bàn phím.',C:'Thân máy.'},correct:'B'},
    {id:'q3',prompt:'Màn hình cảm ứng của điện thoại thông minh có thể dùng để làm gì?',options:{A:'Chỉ để xem hình ảnh.',B:'Chỉ để nghe âm thanh.',C:'Đưa thông tin vào máy bằng cách chạm tay.'},correct:'C'},
    {id:'q4',prompt:'Khi phát hiện dây điện của máy tính bị hở, em nên làm gì?',options:{A:'Tự sửa dây điện.',B:'Thông báo cho người lớn.',C:'Tiếp tục sử dụng máy tính.'},correct:'B'}
  ];

  let state={students:DEFAULT_NAMES.map((n,i)=>({id:'s'+i,name:n,called:false,c:i%10})),questions:DEFAULT_QS,usedQ:[],rounds:0,sound:true,lastSkipped:null};
  try{const raw=localStorage.getItem(KEY);if(raw){const p=JSON.parse(raw);if(Array.isArray(p.students))state=Object.assign(state,p);}}catch{}
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state));}catch{}};

  let phase='IDLE',racers=[],winner=null,currentQ=null,selectedAns=null,qStep='answering',rafId=null,bgm=null,actx=null;

  const $=id=>document.getElementById(id);
  const toast=(m)=>{const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2600);};

  // Bunting flags
  const flagColors=['#ef4444','#facc15','#3b82f6','#10b981','#ec4899','#f97316'];
  $('bunting').innerHTML=Array.from({length:18},(_,i)=>'<div class="flag" style="border-top-color:'+flagColors[i%6]+';animation-delay:'+(i%4*.2)+'s"></div>').join('');

  // Audio helpers
  function ctx(){if(!state.sound)return null;if(!actx)actx=new (window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();return actx;}
  function beep(f,d,type='triangle',vol=.12,delay=0){const c=ctx();if(!c)return;const t=c.currentTime+delay;const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.02);}
  function whistle(){beep(2450,.2,'triangle',.14,0);beep(2680,.28,'triangle',.13,.16);}
  function startBgm(){stopBgm();const m=[523,659,784,659,587,659,784,1046];let i=0;bgm=setInterval(()=>{beep(m[i%m.length],.15,'triangle',.09);i++;},190);}
  function stopBgm(){if(bgm){clearInterval(bgm);bgm=null;}}
  function fanfare(){stopBgm();beep(523,.14,'triangle',.15,0);beep(659,.14,'triangle',.15,.12);beep(784,.14,'triangle',.15,.24);beep(1046,.45,'triangle',.17,.36);}
  function correctFx(){beep(659,.2,'sine',.14,0);beep(784,.2,'sine',.14,.08);beep(988,.25,'sine',.14,.16);beep(1318,.4,'sine',.15,.24);}
  function wrongFx(){beep(392,.24,'sine',.1,0);beep(330,.32,'sine',.1,.2);beep(392,.25,'sine',.1,.42);}

  // Confetti
  function confetti(){
    const cv=$('confetti'),c=cv.getContext('2d');cv.width=innerWidth;cv.height=innerHeight;
    const ps=Array.from({length:90},(_,i)=>({x:innerWidth*(i%2?.65:.35),y:innerHeight*.45,vx:(Math.random()-.5)*14,vy:-8-Math.random()*9,s:6+Math.random()*6,col:COLORS[i%10],l:0,m:120+Math.random()*40}));
    (function loop(){c.clearRect(0,0,cv.width,cv.height);let a=0;ps.forEach(p=>{if(p.l>=p.m)return;a++;p.l++;p.x+=p.vx;p.y+=p.vy;p.vy+=.26;c.globalAlpha=1-p.l/p.m;c.fillStyle=p.col;c.fillRect(p.x,p.y,p.s,p.s*.65);});if(a)requestAnimationFrame(loop);else c.clearRect(0,0,cv.width,cv.height);})();
  }

  function buildHeat(){
    const uncalled=state.students.filter(s=>!s.called);
    racers=uncalled.map((s,i)=>({student:s,num:i+1,p:0,hop:0,win:false}));
  }

  function racerSvg(c,num){
    return '<svg width="36" height="42" viewBox="0 0 80 92"><circle cx="40" cy="26" r="18" fill="#fad3b5" stroke="#1f2a37" stroke-width="3"/><path d="M22 25 C22 10,58 10,58 25 C53 18,45 17,40 19 C35 17,27 18,22 25Z" fill="#2d1e17"/><circle cx="33" cy="27" r="3" fill="#1f2a37"/><circle cx="47" cy="27" r="3" fill="#1f2a37"/><path d="M34 34 Q40 40 46 34" stroke="#1f2a37" stroke-width="2.5" fill="none"/><path d="M16 58 L64 58 C67 74,65 86,56 89 L24 89 C15 86,13 74,16 58Z" fill="'+COLORS[c%10]+'" stroke="#1f2a37" stroke-width="3"/><circle cx="40" cy="73" r="11" fill="#fffdf7" stroke="#1f2a37" stroke-width="2"/><text x="40" y="78" text-anchor="middle" font-weight="900" font-size="14" fill="#1f2a37">'+num+'</text></svg>';
  }

  function render(){
    const total=state.students.length,called=state.students.filter(s=>s.called).length,uncalled=total-called;
    $('statUncalled').textContent=uncalled;
    $('statCalled').textContent=called;
    $('statRounds').textContent=state.rounds;
    $('btnToggleSound').textContent='Âm thanh: '+(state.sound?'BẬT':'TẮT');
    $('dSound').textContent='9. ÂM THANH: '+(state.sound?'BẬT':'TẮT');

    const track=$('track');
    if(total===0){
      track.innerHTML='<div class="empty">Chưa có danh sách học sinh. Hãy bấm “Danh sách” để thêm tên!</div>';
      $('heatInfo').textContent='';
    }else if(uncalled===0 && phase!=='WINNER' && phase!=='QUESTION'){
      phase='ALL_DONE';
      track.innerHTML='<div class="empty" style="color:#1f2a37;background:#fef9c3"><h2>HOAN HÔ! TẤT CẢ CÁC BẠN ĐÃ ĐƯỢC THAM GIA!</h2><p style="margin-top:8px">Cả '+total+' bạn đã hoàn thành lượt chơi.</p><button class="btn-orange" style="margin-top:14px" onclick="window.__resetAll()">CHƠI LẠI TỪ ĐẦU</button></div>';
      $('heatInfo').textContent='';
    }else{
      $('heatInfo').textContent=uncalled>racers.length?'Hiển thị '+racers.length+'/'+uncalled+' bạn chưa gọi':'';
      track.innerHTML='<div class="start-line"></div><div class="finish-line"></div>'+racers.map((r,i)=>
        '<div class="lane"><div class="lnum">'+r.num+'</div><div class="racer-track"><div class="racer-pos" id="rp-'+i+'" style="transform:translate3d('+(r.p*0.86)+'%,0,0)"><div class="racer'+(phase==='RACING'?' racing':'')+(r.win?' win':'')+'" id="rc-'+i+'" style="animation-delay:'+(i*.14)+'s">'+racerSvg(r.student.c,r.num)+'<span class="rname">'+r.student.name+'</span></div></div></div></div>'
      ).join('');
    }

    $('btnStart').disabled=!(phase==='IDLE'&&uncalled>0);
    $('dStart').disabled=!(phase==='IDLE'&&uncalled>0);
    $('dOpenQ').disabled=phase!=='WINNER';
    $('dCheck').disabled=!(phase==='QUESTION'&&qStep==='answering'&&selectedAns);
    $('dNextQ').disabled=!(phase==='QUESTION'&&qStep==='checked'&&state.usedQ.length<state.questions.length);
    $('dConfirm').disabled=!(phase==='WINNER'||phase==='QUESTION');
    $('dRepick').disabled=!(phase==='WINNER'||phase==='QUESTION');
    $('dReset').disabled=total===0;
  }

  function startRace(){
    const uncalled=state.students.filter(s=>!s.called);
    if(uncalled.length===0){toast('Tất cả các bạn đã được gọi!');return;}
    let pool=uncalled;
    if(state.lastSkipped && uncalled.length>1){pool=uncalled.filter(s=>s.id!==state.lastSkipped);}
    winner=pool[Math.floor(Math.random()*pool.length)];
    // Show ALL uncalled students on the race track
    racers=uncalled.map((s,i)=>({student:s,num:i+1,p:0,hop:0,win:false}));
    phase='RACING';
    render();
    whistle();
    startBgm();
    const start=performance.now(),dur=4000;
    const speeds=racers.map(r=>({freq:1.1+Math.random()*.45,seed:Math.random()*6,end:r.student.id===winner.id?100:68+Math.random()*24}));
    function frame(now){
      const t=Math.min(1,(now-start)/dur);
      const ease=1-Math.pow(1-t,2.2);
      racers.forEach((r,i)=>{
        const sp=speeds[i];
        const surge=r.student.id===winner.id&&t>0.65?((t-0.65)/0.35)*10:0;
        const p=Math.min(sp.end,ease*sp.end+Math.sin(t*Math.PI*2+sp.seed)*2*(1-t)+surge*(1-ease*.3));
        r.p=Math.max(0,p);
        const hop=Math.abs(Math.sin(t*Math.PI*8*sp.freq+sp.seed))*18;
        const rp=$('rp-'+i),rc=$('rc-'+i);
        if(rp)rp.style.transform='translate3d('+(r.p*0.86)+'%,0,0)';
        if(rc)rc.style.transform='translate3d(0,'+(-hop)+'px,0) rotate('+(Math.sin(t*22+sp.seed)*5)+'deg)';
      });
      if(t<1){rafId=requestAnimationFrame(frame);}else{
        racers.forEach(r=>{r.win=r.student.id===winner.id;if(r.win)r.p=100;});
        phase='WINNER';
        render();
        fanfare();
        confetti();
        $('winnerText').textContent='BẠN '+winner.name.toUpperCase()+' ĐÃ VỀ ĐÍCH!';
        $('winnerModal').classList.add('open');
      }
    }
    rafId=requestAnimationFrame(frame);
  }

  function pickQuestion(){
    const rem=state.questions.filter(q=>!state.usedQ.includes(q.id));
    if(rem.length===0){currentQ=null;qStep='bank_empty';selectedAns=null;return;}
    currentQ=rem[Math.floor(Math.random()*rem.length)];
    state.usedQ.push(currentQ.id);
    save();
    qStep='answering';
    selectedAns=null;
  }

  function renderQ(){
    $('qHeader').textContent='Bạn trả lời: '+(winner?winner.name:'')+' · Đã mở '+state.usedQ.length+'/'+state.questions.length;
    const body=$('qBody');
    if(qStep==='bank_empty'||!currentQ){
      body.innerHTML='<div class="center" style="padding:24px"><h2>Đã hoàn thành bộ câu hỏi!</h2><p style="margin:8px 0 16px;color:#475569">Cô/thầy có thể xáo trộn để chơi lại.</p><button class="btn-gold" id="btnShuffleQ">XÁO TRỘN & CHƠI LẠI CÂU HỎI</button></div>';
      $('btnShuffleQ').onclick=()=>{state.usedQ=[];save();pickQuestion();renderQ();render();};
      return;
    }
    const opts=['A','B','C'].map(k=>{
      let cls='opt '+k;
      if(qStep==='checked'){if(k===currentQ.correct)cls+=' ok';else if(k===selectedAns)cls+=' bad';}
      else if(k===selectedAns)cls+=' sel';
      return '<button class="'+cls+'" data-k="'+k+'" '+(qStep==='checked'?'disabled':'')+'><b>'+k+'.</b> '+currentQ.options[k]+'</button>';
    }).join('');
    let fb='';
    if(qStep==='checked'){
      const ok=selectedAns===currentQ.correct;
      fb='<div class="feedback '+(ok?'ok':'bad')+'">'+(ok?'🎉 CHÍNH XÁC! GIỎI LẮM!':'💛 CHƯA CHÍNH XÁC! CỐ GẮNG LẦN SAU NHÉ! (Đáp án đúng: '+currentQ.correct+')')+'</div>';
    }
    body.innerHTML='<h3 style="font-size:1.35rem;font-weight:900;line-height:1.4">'+currentQ.prompt+'</h3><div class="opts">'+opts+'</div>'+fb+
      '<div class="row"><button class="btn-orange" id="btnCheckNow" '+(!selectedAns||qStep==='checked'?'disabled':'')+'>KIỂM TRA ĐÁP ÁN</button>'+
      (qStep==='checked'?(state.usedQ.length<state.questions.length?'<button class="btn-blue" id="btnNextNow">CÂU HỎI TIẾP THEO</button>':'<button class="btn-gold" id="btnShuffleQ2">XÁO TRỘN CHƠI LẠI</button>'):'')+'</div>';
    body.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{selectedAns=b.dataset.k;renderQ();render();});
    const cn=$('btnCheckNow');if(cn)cn.onclick=checkAnswer;
    const nn=$('btnNextNow');if(nn)nn.onclick=()=>{pickQuestion();renderQ();render();};
    const sq=$('btnShuffleQ2');if(sq)sq.onclick=()=>{state.usedQ=[];save();pickQuestion();renderQ();render();};
  }

  function openQuestion(){
    if(!winner)return;
    $('winnerModal').classList.remove('open');
    phase='QUESTION';
    pickQuestion();
    renderQ();
    $('questionModal').classList.add('open');
    render();
  }

  function checkAnswer(){
    if(!currentQ||!selectedAns||qStep==='checked')return;
    qStep='checked';
    if(selectedAns===currentQ.correct){correctFx();confetti();}else{wrongFx();}
    renderQ();render();
  }

  function confirmCalled(){
    if(!winner)return;
    state.students=state.students.map(s=>s.id===winner.id?Object.assign({},s,{called:true}):s);
    state.rounds+=1;
    state.lastSkipped=null;
    save();
    $('winnerModal').classList.remove('open');
    $('questionModal').classList.remove('open');
    toast('Đã xác nhận bạn '+winner.name+' đã tham gia!');
    winner=null;phase='IDLE';
    buildHeat();render();
  }

  function repick(){
    if(!winner)return;
    const uncalled=state.students.filter(s=>!s.called);
    state.lastSkipped=winner.id;
    save();
    $('winnerModal').classList.remove('open');
    $('questionModal').classList.remove('open');
    toast(uncalled.length<=1?'Chỉ còn 1 bạn chưa gọi, giữ nguyên trạng thái.':'Đã giữ bạn '+winner.name+' trong danh sách chưa gọi. Lượt sau sẽ bỏ qua bạn này!');
    winner=null;phase='IDLE';
    buildHeat();render();
  }

  function renderRoster(){
    const c=state.students.filter(s=>s.called).length;
    $('rosterStats').textContent='Tổng: '+state.students.length+'/50 · Đã tham gia: '+c+' · Chưa gọi: '+(state.students.length-c);
    $('rosterList').innerHTML=state.students.map((s,i)=>'<div class="st-item '+(s.called?'called':'uncalled')+'"><span>'+(i+1)+'. '+s.name+'</span><button data-del="'+s.id+'" style="padding:3px 8px;font-size:.75rem">Xóa</button></div>').join('')||'<p>Danh sách trống</p>';
    $('rosterList').querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{state.students=state.students.filter(s=>s.id!==b.dataset.del);save();buildHeat();renderRoster();render();});
  }

  function renderTracking(){
    const t=state.students.length,c=state.students.filter(s=>s.called).length,pct=t?Math.round(c/t*100):0;
    $('trackStats').textContent='Tổng: '+t+' · Đã tham gia: '+c+' · Chưa gọi: '+(t-c)+' ('+pct+'%)';
    $('trackBar').style.width=pct+'%';
    $('trackList').innerHTML=state.students.map((s,i)=>'<div class="st-item '+(s.called?'called':'uncalled')+'"><span>'+(i+1)+'. '+s.name+'</span><span>'+(s.called?'✓ Đã tham gia':'○ Chưa gọi')+'</span></div>').join('');
  }

  window.__resetAll=()=>{
    if(!confirm('Đưa tất cả học sinh về trạng thái chưa được gọi và bắt đầu vòng mới?'))return;
    state.students=state.students.map(s=>Object.assign({},s,{called:false}));
    state.usedQ=[];state.rounds=0;state.lastSkipped=null;winner=null;phase='IDLE';
    save();buildHeat();render();toast('Đã đặt lại vòng chơi mới!');
  };

  $('btnStart').onclick=startRace;
  $('dStart').onclick=()=>{$('drawer').classList.remove('open');startRace();};
  $('btnOpenQ').onclick=openQuestion;
  $('dOpenQ').onclick=()=>{$('drawer').classList.remove('open');openQuestion();};
  $('dCheck').onclick=checkAnswer;
  $('dNextQ').onclick=()=>{pickQuestion();renderQ();render();};
  $('btnConfirmW').onclick=confirmCalled;$('btnConfirmQ').onclick=confirmCalled;$('dConfirm').onclick=confirmCalled;
  $('btnRepickW').onclick=repick;$('btnRepickQ').onclick=repick;$('dRepick').onclick=repick;
  $('btnCloseQ').onclick=()=>{$('questionModal').classList.remove('open');if(winner){phase='WINNER';$('winnerModal').classList.add('open');render();}};
  $('btnToggleSound').onclick=$('dSound').onclick=()=>{state.sound=!state.sound;if(!state.sound)stopBgm();save();render();};
  $('btnToggleCtrl').onclick=()=>$('drawer').classList.toggle('open');
  $('btnCloseDrawer').onclick=()=>$('drawer').classList.remove('open');
  $('btnOpenRoster').onclick=$('dRoster').onclick=()=>{$('drawer').classList.remove('open');renderRoster();$('rosterModal').classList.add('open');};
  $('btnCloseRoster').onclick=()=>$('rosterModal').classList.remove('open');
  $('btnOpenTracking').onclick=$('dTrack').onclick=()=>{$('drawer').classList.remove('open');renderTracking();$('trackingModal').classList.add('open');};
  $('btnCloseTracking').onclick=()=>$('trackingModal').classList.remove('open');
  $('btnResetFromTrack').onclick=$('dReset').onclick=()=>{if($('trackingModal').classList.contains('open'))$('trackingModal').classList.remove('open');window.__resetAll();};
  $('btnBulkReplace').onclick=()=>{const ns=$('bulkInput').value.split(/\\r?\\n/).map(s=>s.trim()).filter(Boolean).slice(0,MAX);if(!ns.length)return toast('Hãy dán ít nhất 1 tên!');state.students=ns.map((n,i)=>({id:'u'+Date.now()+i,name:n,called:false,c:i%10}));state.rounds=0;state.lastSkipped=null;winner=null;phase='IDLE';save();buildHeat();renderRoster();render();$('bulkInput').value='';};
  $('btnBulkAppend').onclick=()=>{const ns=$('bulkInput').value.split(/\\r?\\n/).map(s=>s.trim()).filter(Boolean);const rem=MAX-state.students.length;ns.slice(0,rem).forEach((n,i)=>state.students.push({id:'a'+Date.now()+i,name:n,called:false,c:(state.students.length+i)%10}));save();buildHeat();renderRoster();render();$('bulkInput').value='';};
  $('btnAddOne').onclick=()=>{const n=$('singleInput').value.trim();if(!n||state.students.length>=MAX)return;state.students.push({id:'o'+Date.now(),name:n,called:false,c:state.students.length%10});$('singleInput').value='';save();buildHeat();renderRoster();render();};
  $('btnClearAll').onclick=()=>{if(!confirm('Bạn chắc chắn muốn xóa toàn bộ danh sách học sinh?'))return;state.students=[];winner=null;phase='IDLE';save();buildHeat();renderRoster();render();};

  buildHeat();
  render();
})();
</script>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'nhay-bao-bo-tin-hoc-3.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
