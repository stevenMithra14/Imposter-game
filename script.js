/* ── GLOBAL ── */
*{ box-sizing:border-box; margin:0; padding:0; }
body{
  font-family:'Segoe UI',sans-serif;
  background-color: #12001a;
  background-image:
    radial-gradient(ellipse 70% 45% at 8%  15%, rgba(210,30,30,0.15)  0%, transparent 60%),
    radial-gradient(ellipse 55% 50% at 90% 78%, rgba(14,21,58,0.55)   0%, transparent 55%),
    radial-gradient(ellipse 40% 35% at 50% 50%, rgba(10,14,32,0.65)   0%, transparent 70%),
    linear-gradient(160deg, #060810 0%, #0b0e20 35%, #080b1c 65%, #050710 100%);
  color:white;
  display:flex;
  justify-content:center;
  align-items:flex-start;
  min-height:100vh;
  padding:30px 0 60px;
  position:relative;
  overflow-x:hidden;
}

/* Subtle star-like particles */
body::before {
  content:'';
  position:fixed; inset:0; z-index:0; pointer-events:none;
  background-image:
    radial-gradient(circle 1.5px at 20% 30%, rgba(255,180,255,0.35) 0%, transparent 100%),
    radial-gradient(circle 1px  at 75% 15%, rgba(255,200,255,0.28)  0%, transparent 100%),
    radial-gradient(circle 1.5px at 90% 50%, rgba(255,180,255,0.22) 0%, transparent 100%),
    radial-gradient(circle 1px  at 40% 80%, rgba(255,200,255,0.28)  0%, transparent 100%),
    radial-gradient(circle 2px  at 60% 60%, rgba(255,100,255,0.30)  0%, transparent 100%),
    radial-gradient(circle 1px  at 10% 70%, rgba(255,180,255,0.22)  0%, transparent 100%),
    radial-gradient(circle 1.5px at 50% 10%, rgba(255,200,255,0.28) 0%, transparent 100%),
    radial-gradient(circle 1px  at 80% 85%, rgba(255,180,255,0.22)  0%, transparent 100%),
    radial-gradient(circle 1px  at 30% 55%, rgba(255,150,255,0.18)  0%, transparent 100%),
    radial-gradient(circle 2px  at 65% 35%, rgba(255,80,240,0.25)   0%, transparent 100%);
}

body::after {
  content:'';
  position:fixed; inset:0; z-index:0; pointer-events:none;
  background:
    radial-gradient(ellipse 55% 45% at 4%  92%, rgba(240,0,210,0.25)  0%, transparent 60%),
    radial-gradient(ellipse 55% 45% at 96%  8%, rgba(210,0,190,0.22)  0%, transparent 60%),
    radial-gradient(ellipse 50% 40% at 50% 50%, rgba(150,0,130,0.15)  0%, transparent 60%);
}

.screen{ position:relative; z-index:1; width:380px; max-width:95%; }

.hidden{ display:none !important; }

/* ── TITLE ── */
.title{
  text-align:center; font-size:30px; margin-bottom:24px; font-weight:800;
  letter-spacing:-0.5px;
}
.title span{
  color:#ff4040;
  text-shadow: 0 0 20px rgba(255,64,64,0.4);
}

/* ── SETTINGS CARD ── */
.settings-card{
  background:rgba(14,21,58,0.9);
  border:1px solid rgba(124,108,255,0.15);
  border-radius:20px;
  overflow:hidden;
  box-shadow:0 12px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05);
}
.setting-item{
  display:flex; justify-content:space-between; align-items:center;
  padding:17px 20px;
  border-bottom:1px solid rgba(255,255,255,0.05);
  cursor:pointer;
  transition:background 0.15s;
}
.setting-item:last-child{ border-bottom:none; }
.setting-item:hover{ background:rgba(124,108,255,0.08); }
.left{ display:flex; align-items:center; gap:10px; font-size:15px; }
.right{ display:flex; align-items:center; gap:6px; font-size:14px; opacity:0.7; }
.arrow{ opacity:0.5; font-size:18px; }

/* ── BUTTONS ── */
.start-btn{
  width:100%; margin-top:20px; padding:16px;
  border:none; border-radius:14px;
  background:linear-gradient(135deg,#ff4040,#cc2020);
  font-size:17px; font-weight:700;
  color:white; cursor:pointer;
  transition:filter 0.2s, transform 0.1s;
  box-shadow:0 4px 16px rgba(255,60,60,0.35);
  letter-spacing:0.3px;
}
.start-btn:hover{ filter:brightness(1.1); transform:translateY(-1px); }
.start-btn:active{ transform:translateY(0); }

.start-error{
  margin-top:14px; background:#ff3b3b22; border:1px solid #ff3b3b55;
  color:#ff8888; border-radius:10px; padding:10px 14px;
  font-size:13px; text-align:center;
}

/* ── TOP BAR ── */
.top-bar{
  display:flex; align-items:center; gap:10px; margin-bottom:14px;
}
.top-bar button{
  background:rgba(255,255,255,0.07); border:1px solid rgba(255,255,255,0.1);
  border-radius:10px; color:white; font-size:18px; cursor:pointer;
  padding:6px 12px; transition:background 0.15s;
}
.top-bar button:hover{ background:rgba(255,255,255,0.12); }
.top-bar h2{ font-size:20px; font-weight:700; }
.subtitle{ opacity:0.6; font-size:14px; margin-bottom:15px; line-height:1.5; }

/* ── PLAYER LIST ── */
.player-list{ list-style:none; padding:0; margin:0; }
.player-list li{
  background:rgba(14,21,58,0.9);
  border:1px solid rgba(255,255,255,0.06);
  padding:14px 16px; margin-bottom:8px;
  border-radius:12px; display:flex; justify-content:space-between; align-items:center;
  font-size:15px;
}
.delete-btn{ color:#ff4040; cursor:pointer; display:flex; opacity:0.7; transition:opacity 0.15s; }
.delete-btn:hover{ opacity:1; }

/* ── ADD INPUT ── */
.add-player{ display:flex; gap:10px; margin-top:15px; }
.add-player input{
  flex:1; padding:12px 14px; border:1px solid rgba(255,255,255,0.1);
  border-radius:10px; background:rgba(21,28,71,0.9); color:white; font-size:14px;
  outline:none; transition:border-color 0.2s;
}
.add-player input:focus{ border-color:#7c6cff; }
.add-player input::placeholder{ color:rgba(255,255,255,0.3); }
.add-player button{
  background:linear-gradient(135deg,#ff3b3b,#cc2020); border:none; padding:12px 18px;
  border-radius:10px; color:white; cursor:pointer; font-weight:700; font-size:14px;
  transition:filter 0.15s;
}
.add-player button:hover{ filter:brightness(1.1); }

/* ── SWITCH ── */
.switch{ position:relative; display:inline-block; width:42px; height:22px; flex-shrink:0; }
.switch input{ opacity:0; width:0; height:0; }
.slider{ position:absolute; top:0; left:0; right:0; bottom:0; background:#333; border-radius:22px; transition:background .3s; }
.slider:before{
  position:absolute; content:""; height:16px; width:16px;
  left:3px; bottom:3px; background:white; border-radius:50%; transition:.3s;
}
input:checked + .slider{ background:#7c6cff; }
input:checked + .slider:before{ transform:translateX(20px); }

/* ── CATEGORY LIST ── */
#categoriesList{ margin-top:10px; overflow:hidden; }
.category{
  display:flex; justify-content:space-between; align-items:center;
  padding:17px 20px;
  border-bottom:1px solid rgba(255,255,255,0.05);
  cursor:pointer; transition:background 0.15s;
  margin-bottom:0; background:transparent; border-radius:0;
}
.category:last-child{ border-bottom:none; }
.category:hover{ background:rgba(124,108,255,0.08); }
.cat-left{ display:flex; align-items:center; gap:10px; font-size:15px; }
.cat-right{ display:flex; align-items:center; gap:10px; font-size:13px; opacity:0.7; }

/* ── CIRCLE ── */
.circle{
  width:18px; height:18px; border-radius:50%;
  border:2px solid #7c6cff; display:flex; align-items:center; justify-content:center;
  transition:all 0.2s ease; flex-shrink:0;
}
.circle::after{
  content:""; width:8px; height:8px; border-radius:50%;
  background:#7c6cff; transform:scale(0); transition:transform 0.2s ease;
}
.circle.active::after{ transform:scale(1); }

/* ── TIME OPTIONS ── */
#timeOptionsList{ margin-top:10px; }
.time-option{
  display:flex; justify-content:space-between; align-items:center;
  padding:14px 16px; margin-bottom:8px;
  background:rgba(14,21,58,0.9); border:1.5px solid transparent;
  border-radius:14px; cursor:pointer;
  transition:border-color 0.2s, background 0.2s;
}
.time-option:hover{ background:rgba(21,28,71,0.9); }
.time-option.active{ border-color:#7c6cff; background:rgba(21,28,71,0.9); }
.time-option span{ font-size:15px; font-weight:500; }

/* ── IMPOSTORS SCREEN ── */
.impostor-section-label{ display:flex; align-items:center; gap:10px; font-size:17px; font-weight:700; margin:16px 0 10px; }
.impostor-card{ background:rgba(14,21,58,0.9); border-radius:16px; padding:4px 16px; }
.impostor-row{ display:flex; justify-content:space-between; align-items:center; padding:14px 0; }
.impostor-row-label{ font-size:15px; font-weight:500; }
.impostor-row-right{ display:flex; align-items:center; gap:8px; }
.toggle-label{ font-size:14px; opacity:0.65; }
.impostor-row-desc{ font-size:13px; opacity:0.55; padding-bottom:14px; line-height:1.5; }
.impostor-counter-card{
  display:flex; align-items:center; justify-content:space-between;
  background:rgba(7,9,15,0.8); border-radius:14px; padding:14px 20px;
  margin:10px 0 6px; transition:opacity 0.3s;
}
.counter-btn{ background:none; border:none; cursor:pointer; color:rgba(255,255,255,0.35); display:flex; padding:0; }
.counter-btn.active{ color:#7c6cff; }
.counter-value{ font-size:17px; font-weight:600; }
.impostor-hint{ font-size:13px; opacity:0.5; text-align:center; margin-bottom:10px; line-height:1.5; }
.impostor-divider{ height:1px; background:rgba(255,255,255,0.07); margin:16px 0; }
.impostor-divider-thin{ height:1px; background:rgba(255,255,255,0.05); margin:0; }
.chaos-btn{
  background:transparent; border:1.5px solid rgba(255,255,255,0.4);
  border-radius:10px; color:white; padding:8px 14px; font-size:13px; font-weight:600;
  cursor:pointer; white-space:nowrap; transition:border-color 0.15s, background 0.15s;
}
.chaos-btn:hover{ border-color:white; background:rgba(255,255,255,0.05); }
#impostorsScreen{ padding-bottom:20px; }

/* ── CUSTOM WORDS ── */
.word-count-badge{
  margin-left:auto; font-size:12px; background:#7c6cff22; color:#a89fff;
  border:1px solid #7c6cff55; border-radius:20px; padding:3px 10px; font-weight:600;
}
.custom-edit-badge{
  font-size:12px; background:#7c6cff22; color:#a89fff;
  border:1px solid #7c6cff55; border-radius:20px; padding:4px 12px; font-weight:600; white-space:nowrap;
}

/* ── ROLE REVEAL ── */
.reveal-card{
  background:rgba(14,21,58,0.95);
  border:2px solid rgba(124,108,255,0.3);
  border-radius:24px; padding:36px 24px 32px; text-align:center;
  cursor:pointer;
  transition:border-color 0.2s, box-shadow 0.2s, background 0.2s;
  margin-top:10px;
  user-select:none;
  -webkit-user-select:none;
  -webkit-touch-callout:none;
  touch-action:none;
  position:relative;
  overflow:hidden;
  min-height:180px;
  display:flex; flex-direction:column; align-items:center; justify-content:center; gap:14px;
}
.reveal-card:hover{ box-shadow:0 0 20px rgba(124,108,255,0.12); }

/* Pressing state */
.reveal-card.pressing {
  border-color:#7c6cff;
  animation: pressRing 0.35s ease-out forwards;
}
@keyframes pressRing {
  0%   { box-shadow: 0 0 0 0   rgba(124,108,255,0.5); transform:scale(0.985); }
  60%  { box-shadow: 0 0 0 10px rgba(124,108,255,0.15); }
  100% { box-shadow: 0 0 0 18px rgba(124,108,255,0); transform:scale(0.985); }
}

/* Progress bar fill on hold */
.reveal-card::after {
  content:'';
  position:absolute; bottom:0; left:0;
  height:3px; width:0%;
  background:linear-gradient(90deg,#7c6cff,#a89fff);
  border-radius:0 0 24px 24px;
  transition:none;
}
.reveal-card.pressing::after {
  width:100%;
  transition:width 0.35s linear;
}
.reveal-player-name{ font-size:26px; font-weight:800; margin:0; }
.reveal-tap-hint{
  font-size:13px; opacity:0.45; letter-spacing:0.5px;
  padding:8px 16px; background:rgba(255,255,255,0.05);
  border-radius:20px; display:inline-block;
}

.reveal-role-card{
  border-radius:24px; padding:44px 24px; text-align:center; margin-top:10px;
  animation:fadeIn 0.25s ease;
}
.crewmate-card-blue{ background:rgba(14,21,58,0.95); border:2px solid #7c6cff; }
.impostor-card-red{ background:rgba(26,10,10,0.95); border:2px solid #ff3b3b; }

@keyframes fadeIn{ from{opacity:0;transform:scale(0.96)} to{opacity:1;transform:scale(1)} }

.reveal-word{
  font-size:32px; font-weight:900; margin-top:12px; white-space:pre-line; line-height:1.4;
}

/* ── MYSTERY WHEEL ── */
.wheel-subtitle{
  text-align:center; font-size:14px; opacity:0.65; margin:4px 0 16px;
  line-height:1.5;
}
.wheel-wrap{
  display:flex; justify-content:center; align-items:center;
  margin:0 auto 4px;
  filter:drop-shadow(0 8px 24px rgba(124,108,255,0.3));
}
#wheelCanvas{
  border-radius:50%;
  max-width:100%;
}
.wheel-result{
  text-align:center; font-size:18px; font-weight:800;
  min-height:28px; margin:8px 0 4px;
  color:#7c6cff;
  animation:fadeIn 0.3s ease;
}

/* ── DISCUSSION TIMER ── */
.timer-ring-wrap{
  position:relative; width:160px; height:160px;
  margin:24px auto 20px;
  display:flex; align-items:center; justify-content:center;
}
.timer-text-center{
  position:absolute; display:flex; flex-direction:column; align-items:center;
}
#timerDisplay{ font-size:36px; font-weight:800; line-height:1; }
.timer-label{ font-size:11px; opacity:0.5; margin-top:2px; text-transform:uppercase; letter-spacing:1px; }
.voting-hint{ text-align:center; opacity:0.6; font-size:15px; margin-bottom:20px; }

/* ── IMPOSTOR REVEAL ── */
.impostor-reveal-card{
  background:rgba(14,21,58,0.95); border:2px solid #ff3b3b; border-radius:22px;
  padding:32px 24px; text-align:center; margin-top:10px;
  animation:fadeIn 0.3s ease;
}
.ir-label{ font-size:13px; opacity:0.55; margin-bottom:8px; text-transform:uppercase; letter-spacing:1px; }
.ir-name{ font-size:30px; font-weight:900; color:#ff4040; margin-bottom:18px; }
.ir-word-label{ font-size:13px; opacity:0.5; margin-bottom:4px; }
.ir-word{ font-size:26px; font-weight:800; color:#7c6cff; }

.ir-question{ text-align:center; font-size:15px; opacity:0.7; margin:20px 0 12px; }
.ir-btn-row{ display:flex; gap:10px; }
.ir-btn{
  flex:1; background:rgba(14,21,58,0.95); border:2px solid transparent;
  border-radius:16px; padding:18px 10px; cursor:pointer;
  display:flex; flex-direction:column; align-items:center; gap:6px;
  color:white; font-size:14px; font-weight:600; transition:all 0.2s;
}
.ir-btn-crew{ border-color:#7c6cff; }
.ir-btn-imp{ border-color:#ff3b3b; }
.ir-btn:hover{ transform:scale(1.03); }
.ir-pts{ font-size:18px; font-weight:800; }
.ir-btn-crew .ir-pts{ color:#7c6cff; }
.ir-btn-imp .ir-pts{ color:#ff4040; }

/* ── SCOREBOARD ── */
.scoreboard-card{
  background:rgba(14,21,58,0.95); border:1px solid rgba(124,108,255,0.15);
  border-radius:22px; padding:24px 20px;
  box-shadow:0 8px 30px rgba(0,0,0,0.4); margin-top:10px;
}
.sb-title{ font-size:20px; font-weight:800; text-align:center; margin-bottom:18px; }
.scoreboard-row{
  display:flex; align-items:center; gap:10px;
  padding:12px 0; border-bottom:1px solid rgba(255,255,255,0.05);
}
.scoreboard-row:last-child{ border-bottom:none; }
.sb-rank{ font-size:20px; width:30px; text-align:center; }
.sb-name{ flex:1; font-size:16px; font-weight:600; display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
.sb-imp-tag{
  font-size:10px; background:#ff3b3b22; color:#ff6666;
  border:1px solid #ff3b3b55; border-radius:10px; padding:2px 7px; font-weight:700;
}
.sb-pts{ font-size:16px; font-weight:800; color:#7c6cff; }

/* FIX 2: Balanced scoreboard button row */
.score-btn-row{
  display:grid; grid-template-columns:1fr 1fr;
  gap:10px; margin-top:16px;
}
.score-btn{
  padding:16px 10px; border:none; border-radius:14px;
  font-size:16px; font-weight:700; color:white; cursor:pointer;
  transition:filter 0.2s, transform 0.1s;
  text-align:center;
}
.score-btn:hover{ filter:brightness(1.1); transform:translateY(-1px); }
.score-btn:active{ transform:translateY(0); }
.score-btn-play{
  background:linear-gradient(135deg,#7c6cff,#5a4add);
  box-shadow:0 4px 14px rgba(124,108,255,0.3);
}
.score-btn-home{
  background:linear-gradient(135deg,#ff3b3b,#cc2020);
  box-shadow:0 4px 14px rgba(255,60,60,0.3);
}

/* ── NEXT PLAYER BUTTON — always fully red ── */
.next-btn{
  width:100%; margin-top:16px; padding:16px;
  border:none; border-radius:14px;
  background:linear-gradient(135deg,#ff3b3b,#cc2020);
  font-size:17px; font-weight:700;
  color:white; cursor:pointer;
  transition:filter 0.15s, transform 0.1s;
  box-shadow:0 4px 16px rgba(255,60,60,0.4);
  letter-spacing:0.3px;
}
.next-btn:hover{ filter:brightness(1.1); transform:translateY(-1px); }
.next-btn:active{ transform:translateY(0); }

/* ── REVEAL ROLE WORD area ── */
#roleShownArea{ width:100%; }
#roleHiddenArea{ width:100%; }
.reveal-word{
  font-size:32px; font-weight:900; margin-top:8px; white-space:pre-line; line-height:1.4;
}