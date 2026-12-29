import Link from "next/link";

type Language = "en" | "de" | "vi";
const guides = { en: "/guides", de: "/de/guides", vi: "/vn/guides" };
const linkStyle = "text-emerald-300 underline underline-offset-4 hover:text-emerald-100";
const letter = "https://www.wherewindsmeetgame.com/news/official/1125devletter.html";
const overview = "https://www.wherewindsmeetgame.com/news/official/1126update.html";
const transcription = "https://www.whereguildsmeet.org/news/2026-11-25-1126update";

const copy = {
  en: {
    title: "How to unlock Dual Spears in Kaifeng",
    history: "Bellstrike - Bolt arrived on November 26, 2026. The Armament Drill trial ended on December 3. If its shortcut is gone, use the two locations below.",
    light: "Light spear",
    heavy: "Heavy spear",
    lightRoute: "Find Ding Yuan in Kaifeng’s Martial Fellowship. Win the fight, then stay to hear his friend’s story. If the art is missing after the duel, check that conversation first.",
    heavyRoute: "Explore Fairgrounds - Beast Reverie in Kaifeng. If you already have Trialedge, look here for the other half of the pair instead of repeating the duel.",
    lightUse: "Chase a retreating enemy with Heavenfall Surge. You move to the spot where the spear lands.",
    heavyUse: "When you can read the next hit, enter Iron Phalanx. A successful parry starts the counterattack.",
    diagram: "Practice diagram. The light spear closes the gap. The heavy spear intercepts a strike and counters.",
    caption: "Practice cues only. Arrows show actions, not range or timing.",
    build: "Which moves start each combo?",
    unlock: "Find both spears in Kaifeng",
    comparison: "Spear fundamentals",
    notice: "Update overview",
    text: "Community transcript",
    moves: "Developer letter",
    drill: "Dual Spears build practice",
    choice: "Equip Trialedge Spear and Peakwane Spear together. Pick the problem you want to solve and try one sequence against the same target before changing gear.",
    late: "My target keeps getting away",
    early: "I get hit while attacking",
    lateFix: "Use Heavenfall Surge to close the gap. Once in reach, try the sequence below. Watch where the target lands after the knockback from Golden Edict. If the thrust misses, adjust your starting distance.",
    earlyFix: "Practise Iron Phalanx against a predictable attack until you can counter. In a separate opening, try the sequence below. Wait for room to finish the turning strike.",
    lightEnd: "Three quick hits, then a thrust. Other starters include a Heavy Charged Skill or Dual-Weapon Skill.",
    heavyEnd: "A sweep, then a turning strike. Other starters include a Light Charged Skill or Dual-Weapon Skill.",
    resource: "Both spears share Spear Momentum. Varied Combos and certain skills fill it. At full momentum, trigger a Varied Combo to enter Lethal. If you cannot pick the other spear’s follow-up, check your Inner Ways. That choice requires the matching effect.",
    distinguish: "Looking for Dual Spears? Bellstrike - Bolt pairs two martial arts. Start with Trialedge for pursuit or Peakwane for parries. The general spear notes below cover other playstyles too.",
  },
  de: {
    title: "So schaltest du die Doppelspeere in Kaifeng frei",
    history: "Bellstrike - Bolt erschien am 26. November 2026. Die Testphase im Event Armament Drill endete am 3. Dezember. Beide Kampfkünste findest du in Kaifeng.",
    light: "Leichter Speer",
    heavy: "Schwerer Speer",
    lightRoute: "Besiege Ding Yuan bei der Martial Fellowship in Kaifeng. Hör dir danach die Geschichte seines Freundes an. Fehlt dir die Kampfkunst nach dem Duell, prüfe zuerst dieses Gespräch.",
    heavyRoute: "Erkunde in Kaifeng das Gebiet Fairgrounds - Beast Reverie. Hast du Trialedge schon, such hier nach dem zweiten Speer. Ein weiteres Duell mit Ding Yuan hilft dir dabei nicht.",
    lightUse: "Verfolge fliehende Gegner mit Heavenfall Surge. Du springst an die Stelle, an der dein Speer landet.",
    heavyUse: "Erkennst du den nächsten Schlag, geh mit Iron Phalanx in die Abwehrhaltung. Eine gelungene Parade leitet den Konter ein.",
    diagram: "Übungsskizze. Der leichte Speer überbrückt die Distanz. Der schwere Speer fängt den Angriff ab und kontert.",
    caption: "Die Pfeile zeigen den Ablauf. Reichweite und Zeitfenster sind nicht dargestellt.",
    build: "Welche Angriffe leiten die Kombos ein?",
    unlock: "Beide Speere in Kaifeng finden",
    comparison: "Grundlagen zum Speer",
    notice: "Update-Übersicht",
    text: "Abschrift der Community",
    moves: "Entwicklerbrief",
    drill: "Training für den Doppelspeer-Build",
    choice: "Rüste Trialedge Spear und Peakwane Spear zusammen aus. Wähle dein Problem und übe eine Abfolge am selben Ziel, bevor du deine Ausrüstung änderst.",
    late: "Mein Ziel entkommt mir",
    early: "Ich werde beim Angriff getroffen",
    lateFix: "Schließ mit Heavenfall Surge auf. Versuche dann die folgende Kombo. Achte darauf, wie weit Golden Edict dein Ziel zurückstößt. Geht der Stoß ins Leere, ändere den Abstand beim Einstieg.",
    earlyFix: "Übe Iron Phalanx gegen einen vorhersehbaren Angriff, bis der Konter gelingt. Probiere die folgende Kombo in einer eigenen Angriffspause des Gegners. Plane genug Zeit für den Drehschlag ein.",
    lightEnd: "Drei schnelle Treffer, dann ein Stoß. Als Einstieg eignen sich auch ein schwerer aufgeladener Angriff oder eine Doppelwaffenfähigkeit.",
    heavyEnd: "Ein Schwung, dann ein Drehschlag. Als Einstieg eignen sich auch ein leichter aufgeladener Angriff oder eine Doppelwaffenfähigkeit.",
    resource: "Beide Speere teilen sich Spear Momentum. Varied Combos und bestimmte Fähigkeiten füllen die Leiste. Ist sie voll, löst eine Varied Combo den Zustand Lethal aus. Fehlt die Wahl zwischen beiden Folgeangriffen, prüfe deine Inner Ways. Du brauchst dafür den passenden Effekt.",
    distinguish: "Suchst du die Doppelspeere? Bellstrike - Bolt verbindet zwei Kampfkünste. Trialedge hilft beim Verfolgen, Peakwane beim Parieren. Die allgemeinen Speertipps unten gelten auch für andere Spielweisen.",
  },
  vi: {
    title: "Cách mở song thương tại Khai Phong (Kaifeng)",
    history: "Bellstrike - Bolt ra mắt ngày 26/11/2026. Đợt dùng thử Armament Drill đã kết thúc ngày 3/12. Bạn có thể tìm hai môn thương pháp ở hai địa điểm dưới đây.",
    light: "Khinh thương",
    heavy: "Trọng thương",
    lightRoute: "Đánh bại Ding Yuan tại Martial Fellowship ở Khai Phong rồi nghe câu chuyện của bạn anh ấy. Nếu thắng trận mà chưa nhận được võ học, hãy kiểm tra đoạn hội thoại này trước.",
    heavyRoute: "Khám phá khu Fairgrounds - Beast Reverie ở Khai Phong. Nếu đã có Trialedge, hãy tới đây tìm cây thương thứ hai thay vì đấu lại với Ding Yuan.",
    lightUse: "Dùng Heavenfall Surge để đuổi theo đối thủ. Bạn sẽ dịch chuyển đến điểm cây thương rơi xuống.",
    heavyUse: "Khi đoán được đòn tiếp theo, dùng Iron Phalanx vào thế thủ. Đỡ đòn thành công sẽ mở chuỗi phản công.",
    diagram: "Sơ đồ luyện tập. Khinh thương áp sát mục tiêu. Trọng thương đỡ đòn rồi phản công.",
    caption: "Mũi tên minh họa thao tác, không thể hiện tầm đánh hay thời gian ra chiêu.",
    build: "Chiêu nào mở đầu từng chuỗi đòn?",
    unlock: "Tìm cả hai cây thương ở Khai Phong",
    comparison: "Cách dùng thương cơ bản",
    notice: "Thông báo cập nhật",
    text: "Bản chép lại của cộng đồng",
    moves: "Thư nhà phát triển",
    drill: "Cách phối và luyện song thương",
    choice: "Trang bị cả Trialedge Spear và Peakwane Spear. Chọn vấn đề bạn đang gặp rồi luyện một chuỗi đòn trên cùng mục tiêu trước khi đổi trang bị.",
    late: "Đối thủ cứ thoát khỏi tầm đánh",
    early: "Tôi thường trúng đòn khi đang tấn công",
    lateFix: "Dùng Heavenfall Surge áp sát rồi thử chuỗi đòn dưới đây. Quan sát vị trí đối thủ sau khi bị Golden Edict đẩy lùi. Nếu cú đâm cuối hụt, hãy điều chỉnh khoảng cách lúc mở đầu.",
    earlyFix: "Luyện Iron Phalanx với đòn dễ đoán cho tới khi phản công được. Chọn một khoảng trống khác để thử chuỗi đòn dưới đây. Chờ lúc có đủ thời gian hoàn tất cú xoay người đánh.",
    lightEnd: "Ba đòn nhanh rồi một cú đâm. Bạn cũng có thể mở đầu bằng đòn nặng tích lực hoặc kỹ năng song vũ khí.",
    heavyEnd: "Quét ngang rồi xoay người đánh. Bạn cũng có thể mở đầu bằng đòn nhẹ tích lực hoặc kỹ năng song vũ khí.",
    resource: "Hai cây thương dùng chung thanh Spear Momentum. Varied Combo và một số kỹ năng giúp tích thanh này. Khi thanh đầy, dùng Varied Combo để vào trạng thái Lethal. Nếu không chọn được chiêu nối của thương còn lại, hãy kiểm tra xem đã trang bị Inner Ways có hiệu ứng tương ứng chưa.",
    distinguish: "Bạn đang tìm song thương? Bellstrike - Bolt kết hợp hai môn võ học. Chọn Trialedge để truy đuổi hoặc Peakwane để đỡ đòn. Phần cơ bản bên dưới còn áp dụng cho các lối chơi thương khác.",
  },
};

function SpearDiagram({ label }: { label: string }) {
  return (
    <svg role="img" aria-label={label} viewBox="0 0 308 94" className="mx-auto w-full max-w-lg">
      <g strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M154 8v78" stroke="#334155" />
        <g stroke="#6ee7b7">
          <circle cx="22" cy="40" r="7" />
          <path d="M12 62l14-13 10 13m-10-13 12-10M28 42h67m-12-6 12 6-12 6M41 73h64l-8-7m8 7-8 7" />
          <path d="M45 23h18m-10 7h18" opacity=".6" />
        </g>
        <g stroke="#fbbf24">
          <circle cx="184" cy="40" r="7" />
          <path d="M174 62l10-13 10 13m-10-13 17-6M195 62l18-41m-9 4 9-4 2 10" />
          <path d="M226 19q22 23 0 45M206 77h59l-8-7m8 7-8 7" />
        </g>
        <g stroke="#cbd5e1">
          <circle cx="123" cy="42" r="12" /><circle cx="123" cy="42" r="4" />
          <path d="M289 40h-40l8-7m-8 7 8 7" />
        </g>
      </g>
    </svg>
  );
}

const routes = [
  { name: "Trialedge Spear", role: "light", route: "lightRoute", action: "lightUse" },
  { name: "Peakwane Spear", role: "heavy", route: "heavyRoute", action: "heavyUse" },
] as const;

export function BellstrikeGuide({ language }: { language: Language }) {
  const t = copy[language];
  return (
    <>
      <h2 className="text-xl font-semibold text-slate-50 sm:text-2xl">{t.title}</h2>
      <p>{t.history}</p>
      <figure className="mx-auto max-w-lg rounded-2xl bg-slate-950 p-3">
        <div className="grid grid-cols-2 gap-2 text-center text-sm font-semibold">
          <span className="text-emerald-200">{t.light}</span>
          <span className="text-amber-200">{t.heavy}</span>
        </div>
        <SpearDiagram label={t.diagram} />
        <figcaption className="text-center text-xs leading-5 text-slate-400">{t.caption}</figcaption>
      </figure>
      <div className="grid gap-4 md:grid-cols-2">
        {routes.map(({ name, role, route, action }) => (
          <div key={name} className="space-y-2 rounded-2xl border border-slate-700 bg-slate-950 p-4">
            <h3 className="text-base font-semibold text-slate-50">{name} · {t[role]}</h3>
            <p>{t[route]}</p>
            <p className="text-slate-300">{t[action]}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-3">
        <Link className={linkStyle} href={guides[language] + "/builds#dual-spears"}>{t.build}</Link>
        <Link className={linkStyle} href={guides[language] + "/weapons/spear"}>{t.comparison}</Link>
      </div>
      <p className="text-xs leading-6 text-slate-400">
        EN · 2026-11-25 · <a className={linkStyle} href={overview}>{t.notice}</a>
        {" · "}<a className={linkStyle} href={transcription}>{t.text}</a>
        {" · "}<a className={linkStyle} href={letter}>{t.moves}</a>
      </p>
    </>
  );
}

const exercises = [
  { question: "late", tip: "lateFix", name: "Trialedge Spear", starter: "Golden Edict", finish: "Rainhush Verdict", result: "lightEnd" },
  { question: "early", tip: "earlyFix", name: "Peakwane Spear", starter: "Dragonheart Rush", finish: "Windcalm Plunder", result: "heavyEnd" },
] as const;

export function BellstrikePractice({ language }: { language: Language }) {
  const t = copy[language];
  return (
    <section id="dual-spears" className="scroll-mt-24 space-y-4 rounded-3xl border border-emerald-400/30 bg-slate-950/90 p-5 text-sm leading-6 text-slate-200 sm:p-7">
      <h2 className="text-xl font-semibold text-slate-50">{t.drill} · Bellstrike - Bolt</h2>
      <p>{t.choice}</p>
      <div className="grid items-start gap-3 md:grid-cols-2">
        {exercises.map(({ question, tip, name, starter, finish, result }) => (
          <details key={name} className="rounded-2xl border border-slate-700 bg-slate-900 p-4">
            <summary className="cursor-pointer text-base font-semibold text-emerald-200">
              {t[question]} <span className="block pl-5 text-sm text-slate-200">{name}</span>
            </summary>
            <p className="mt-3">{t[tip]}</p>
            <ol className="my-3 space-y-1 text-center text-base font-semibold text-amber-200">
              <li className="rounded-xl bg-slate-950 p-2">{starter}</li>
              <li><span className="block" aria-hidden="true">↓</span><span className="block rounded-xl bg-slate-950 p-2">{finish}</span></li>
            </ol>
            <p>{t[result]}</p>
          </details>
        ))}
      </div>
      <p>{t.resource}</p>
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        <Link className={linkStyle} href={guides[language] + "/martial-arts-weapons#dual-spears-announced"}>{t.unlock}</Link>
        <a className={linkStyle} href={letter}>{t.moves} (EN, 2026-11-25)</a>
      </div>
    </section>
  );
}

export function SpearPathLink({ language }: { language: Language }) {
  const t = copy[language];
  return (
    <aside className="space-y-3 rounded-2xl border border-emerald-400/30 bg-slate-950/90 p-5 text-sm leading-6 text-slate-200">
      <p>{t.distinguish}</p>
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        <Link className={linkStyle} href={guides[language] + "/martial-arts-weapons#dual-spears-announced"}>{t.unlock}</Link>
        <Link className={linkStyle} href={guides[language] + "/builds#dual-spears"}>{t.build}</Link>
      </div>
    </aside>
  );
}
