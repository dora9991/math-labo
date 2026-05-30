// ============================================================
// UnitTestSelect.jsx — 単元テストの章を選ぶ画面（7章）
// ============================================================
import Header from "../components/Header.jsx";
import { CHAPTERS } from "../data/index.js";

export default function UnitTestSelect({ player, onStart, onBack }) {
  return (
    <div className="app">
      <Header player={player} back="ホーム" onBack={onBack} />
      <div className="content">
        <div className="pg-ttl">📝 単元テスト</div>
        <div className="pg-sub">章を選ぶと、その章の全単元から出題されます（文字入力で回答）</div>
        {CHAPTERS.map((c) => (
          <button
            key={c.id}
            className="chap-card"
            style={{ background: `linear-gradient(135deg, ${c.color}cc, ${c.color}88)` }}
            onClick={() => onStart(c)}
          >
            <div className="chap-em">{c.emoji}</div>
            <div style={{ flex: 1 }}>
              <div className="chap-nm">{c.name}</div>
              <div className="chap-sub">中学{c.grade}年 ・ {c.units.length}単元 × 標準/発展</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
