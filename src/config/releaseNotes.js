// src/config/releaseNotes.js
//
// What changed, in the player's words, newest first.
//
// README carries the full release notes, and a player does not read the README.
// She opens the game. So the same history lives here in one or two sentences per
// release, and the Help Center's More Info tab renders it above the contact
// details — which is where someone who wants the long version will find the
// repository link anyway.
//
// ONE array, three languages side by side, because the alternative is three
// copies in `src/i18n/*.js` where a missing translation is invisible until a
// Korean player opens the tab. Smoke asserts every entry carries all three.
//
// A version number here is HISTORY, not state — the same rule as README's
// "What's New in vX" headings and CLAUDE.md's post-mortems. `npm run bump` only
// rewrites a `src/` line containing `desc:`, so nothing in this file moves when
// the version does. What the bump DOES force is the entry itself: smoke fails
// until the newest entry's version matches package.json, so a release cannot
// ship without telling the player what is in it.
//
// Keep each entry to one or two sentences, and write what the player can SEE.
// "The prompt cache survives between rounds" belongs here; "buildSystemPrompt is
// a pure function of the save" does not.

export const RELEASE_NOTES = [
  {
    version: "1.4.6",
    zh: "修复版：读取自定义阵容的存档后回到封面、再选择一个团体开始新游戏时，设置页会错误地显示你的自定义成员；在那里开始的游戏存下的阵容无法再读取。现在每次选择团体都会载入该团体的成员，之前因此无法读取的存档也能重新读取（前提是该自定义成员还在）。",
    en: "Hotfix: after loading a custom-cast save, choosing a group on the cover opened Setup on your custom member, and a game started there saved a cast that could not be loaded. A group's door now always loads that group's members, and saves broken this way load again, as long as the custom member is still in your list.",
    ko: "핫픽스: 커스텀 캐스트 저장을 불러온 뒤 표지에서 그룹을 고르면 설정 화면에 커스텀 멤버가 나타났고, 거기서 시작한 게임은 불러올 수 없는 캐스트로 저장되었습니다. 이제 그룹을 고를 때마다 그 그룹의 멤버를 불러오며, 이렇게 망가진 저장도 커스텀 멤버가 목록에 남아 있다면 다시 불러올 수 있습니다.",
  },
  {
    version: "1.4.5",
    zh: "修复版：每个存档旁新增「导出」按钮，可以把这个存档、你的自定义成员、设置和错误日志导出成一个文件发给开发者，文件里不包含 API key，照片只记录大小。存档读取失败时，提示会说明是哪一步出了问题；自定义身份的输入框改为多行，换行不会再被吞掉。",
    en: "Hotfix: every save slot has an Export button that downloads that save, your custom members, your settings and the error log as one file you can send to the developer, with no API key in it and photos listed by size only. A save that fails to load now says which step failed, and the custom identity box is multi-line, so your line breaks are kept.",
    ko: "핫픽스: 저장 슬롯마다 내보내기 버튼이 생겼어요. 그 저장, 커스텀 멤버, 설정, 오류 로그를 파일 하나로 내려받아 개발자에게 보낼 수 있고, API 키는 들어가지 않으며 사진은 크기만 기록돼요. 저장을 불러오지 못하면 어느 단계에서 실패했는지 알려주고, 커스텀 정체성 입력란은 여러 줄로 바뀌어 줄바꿈이 사라지지 않아요.",
  },
  {
    version: "1.4.4",
    zh: "故事放慢了脚步，也知道自己写到了哪里：成员对你的称呼会随着关系从敬称慢慢变成名字，每个关系阶段都有它的分寸，剧情按起承转合四章推进，开头的好感涨得最慢。校园、职场和财阀世界里不再有人是偶像，财阀卡司是以主线成员姓氏为名的一家人，路人配角也不会再被起名字。第一回合由旁白的序章开场，每一幕先用一句平实的话写你听到或看到的东西，再写她今天的样子；新回合从开头显示。所有世界的设定文字都由母语者重写，选现成女团开局时也能上传头像和壁纸了。",
    en: "The story takes its time and knows where it is: what a member calls you climbs from a title to her name as you grow close, each relationship stage says what it allows, the story follows four chapters (起承转合), and affection rises slowest at the start. In the campus, office and chaebol worlds nobody is an idol any more, the chaebol cast is one family named for your main member, and strangers are never given names. Round 1 opens with a narrator's prologue, each scene opens on one plain thing you hear or see and then shows how she looks, and a new round opens at its beginning. Every world's text was rewritten by a native speaker, and ready-made groups can now be given photos on the New Game page.",
    ko: "이야기가 천천히 흘러가고, 지금 어디쯤인지 알게 되었어요. 멤버가 당신을 부르는 호칭은 가까워질수록 직함에서 이름으로 바뀌고, 관계 단계마다 허용되는 선이 정해져 있으며, 이야기는 기승전결 네 장으로 흘러가고, 호감은 초반에 가장 천천히 올라요. 캠퍼스·직장·재벌 세계에서는 더 이상 아무도 아이돌이 아니고, 재벌 출연진은 메인 멤버의 성을 딴 한 가족이며, 지나가는 인물에게는 이름이 붙지 않아요. 첫 라운드는 내레이터의 프롤로그로 시작하고, 장면마다 당신이 듣거나 보는 담백한 한 줄로 시작해 그녀의 오늘 모습을 보여주며, 새 라운드는 처음부터 보여요. 모든 세계의 설정 문장을 원어민이 다시 썼고, 기존 그룹으로 시작할 때도 새 게임 화면에서 사진을 올릴 수 있어요.",
  },
  {
    version: "1.4.3",
    zh: "文字更像一本用中文写成的言情小说，而不是翻译过来的：每一回合从一个人开始——她在做什么、说什么——不再先描写光线、天气和走廊。第一回合从你的身份所在的地方开场，世界里的地点描述和固定开场已删除；初见的设定改写得更直白；成员的「习惯」字段也已移除。",
    en: "The writing reads like a romance novel written in your language rather than a translation: each round opens on a person doing or saying something instead of on the light, the weather or the corridor. Round 1 opens where your identity puts you, the worlds' place descriptions and scripted opening are gone, the first meeting is rewritten in plainer words, and the members' habit field has been removed.",
    ko: "이제 문장이 번역문이 아니라 그 언어로 쓰인 로맨스 소설처럼 읽힙니다. 각 라운드는 빛이나 날씨, 복도 묘사가 아니라 무언가를 하거나 말하는 사람에게서 시작합니다. 첫 라운드는 당신의 정체성이 있는 곳에서 열리고, 세계의 장소 설명과 고정된 오프닝은 삭제되었으며, 첫 만남 설정은 더 담백하게 다시 쓰였고, 멤버의 습관 항목은 제거되었습니다.",
  },
  {
    version: "1.4.2",
    zh: "非偶像世界里，卡司的设定会在开始时按世界重写：她在这里的身份、对外形象、说话方式都重新生成，五个人一次生成，所以彼此不冲突。点任何一位已选成员的头像就能打开她的资料卡（包括预设成员），分为「她是谁」和「在这个世界」两页。经典开局恢复为一页，自定义卡司变成团体旁边的一个按钮，页面顶部也不再被状态栏逄住。",
    en: "In the non-idol worlds the cast is rewritten for the setting when you press Start — her position here, her public image and how she talks are all regenerated, in one call for the whole cast so they agree with each other. Tapping any chosen member's face opens her profile, prebuilt members included, with one tab for who she is and one for who she is in this world. The classic start is one page again, the custom cast is a chip beside the groups, and the top of the page no longer sits under the clock.",
    ko: "아이돌이 아닌 세계에서는 시작을 누를 때 출연진 설정이 그 세계에 맞게 다시 쓰입니다. 여기서의 위치, 대외적 이미지, 말투가 모두 새로 생성되며, 한 번의 호출로 출연진 전체를 배치하기 때문에 서로 충돌하지 않습니다. 선택한 멤버의 얼굴을 누르면 프로필이 열리고(기본 멤버도 포함), 「그녀는 누구인가」와 「이 세계에서」 두 탭으로 나뉘어집니다. 클래식 시작은 다시 한 페이지가 되었고, 커스텀 출연진은 그룹 옆의 버튼이 되었으며, 페이지 상단이 상태표시줄에 가려지지 않습니다.",
  },
  {
    version: "1.4.1",
    zh: "新增三个世界：校园、职场、财阀家族。同一批成员可以换一个世界重新开始——每个世界有自己的开场、十个地点、专属身份和社交平台。剧情模式从角色设定移到了设置里，随时可改；输入框旁新增 📍 按钮，可以直接去某个地方（移动会消耗一个回合）。",
    en: "Three new worlds — campus, office and chaebol houses. The same cast can start again somewhere else, and each world has its own opening scene, its own ten places, its own identities for you and its own social platforms. Story Mode has moved out of character setup and into Settings, so it can be changed mid-run, and a 📍 button beside the input row takes you straight to a place — moving costs a round.",
    ko: "새로운 세계 세 개가 추가되었습니다: 캠퍼스, 오피스, 재벌가. 같은 출연진으로 다른 세계에서 다시 시작할 수 있으며, 각 세계는 고유한 오프닝과 열 개의 장소, 전용 정체성, 자체 소셜 플랫폼을 가집니다. 스토리 모드는 캐릭터 설정에서 설정 메뉴로 옮겨져 플레이 도중에도 바꿀 수 있고, 입력창 옆 📍 버튼으로 원하는 장소로 바로 이동할 수 있습니다(이동은 한 라운드를 소모합니다).",
  },
  {
    version: "1.4.0",
    zh: "现在可以自己组建卡司：从任意一个或多个团里挑主线、副线和背景成员，也可以用一句话描述、让 AI 生成一位并不存在的成员。任何成员都能上传头像和壁纸，裁剪由你决定，并会跟着她出现在游戏和四个社交面板里；角色设定改为直接选择出生年份，第十一个存档也不会再顶掉第一个。",
    en: "You can now build your own cast — pick a main, subs and background faces from one group or several, or describe a member who does not exist in one line and let the model write her card. Anyone can be given a photo and a wallpaper, cropped the way you choose, which follow her into the game and all four social panels; setup asks for your birth year directly, and the eleventh save no longer deletes the first.",
    ko: "이제 출연진을 직접 구성할 수 있습니다. 한 그룹 또는 여러 그룹에서 메인·서브·배경 멤버를 고르거나, 한 줄 설명만으로 존재하지 않는 멤버를 만들어낼 수도 있습니다. 모든 멤버에게 직접 자른 사진과 배경화면을 줄 수 있고 게임과 네 개의 소셜 패널에 그대로 따라옵니다. 캐릭터 설정은 출생 연도를 직접 고르는 방식으로 바뀌었고, 열한 번째 저장이 첫 번째를 지우는 일도 없어졌습니다.",
  },
  {
    version: "1.3.9",
    zh: "设置里新增用量面板：本次游玩的 token、缓存命中率、生成速度和估算花费一目了然。好感度每回合最多变动 8 点，剧情不会再因为换了模型而忽快忽慢。",
    en: "Settings now shows what this session has cost: tokens, cache-hit rate, generation speed and an estimated price. Affection changes are capped at 8 points a round, so the story no longer speeds up or slows down depending on which model served it.",
    ko: "설정에 사용량 패널이 생겼습니다. 이번 플레이의 토큰, 캐시 적중률, 생성 속도와 예상 비용을 볼 수 있습니다. 호감도는 한 라운드에 최대 8점까지만 움직이므로, 어떤 모델이 응답했는지에 따라 전개 속도가 달라지지 않습니다.",
  },
  {
    version: "1.3.8",
    zh: "GPT 线路换成 GPT-6 Luna：按钮没变，模型更新，每回合成本约为原来的 1/4.5。",
    en: "GPT-6 Luna replaces GPT-5.6 Luna — same button, newer model, about 4.5x cheaper per round.",
    ko: "GPT 제공자가 GPT-6 Luna로 교체되었습니다. 버튼은 그대로이고 모델만 새것이며, 라운드당 비용은 약 4.5배 저렴합니다.",
  },
  {
    version: "1.3.7",
    zh: "成员终于会按真实年龄差来称呼你。v1.3.6 的敬语修复此前一直没有生效，因为生日数据在送进模型前就被丢掉了。",
    en: "Members finally address you by your real age difference. The honorific fix in v1.3.6 had been doing nothing, because birthdays were dropped before they ever reached the model.",
    ko: "이제 멤버들이 실제 나이 차이에 맞춰 호칭을 씁니다. v1.3.6의 존칭 수정은 생일 정보가 모델에 닿기 전에 버려지고 있어 그동안 아무 효과가 없었습니다.",
  },
  {
    version: "1.3.6",
    zh: "写作质量修复：成员不再搞混“我”和“你”，欧尼只会往一个方向叫，好感度不够的成员不会再发来根本不存在的 Kakao，你改过的剧情也真的会被模型读到。",
    en: "A writing-quality release: members stop mixing up \"I\" and \"you\", unnie only ever points one way, a member below the affection threshold no longer texts you a Kakao that never arrives, and the story edits you make actually reach the model.",
    ko: "문장 품질 개선: 멤버가 '나'와 '너'를 헷갈리지 않고, 언니 호칭이 한 방향으로만 향하며, 호감도가 낮은 멤버가 오지도 않은 카톡을 보냈다고 말하는 일이 없어졌습니다. 직접 수정한 이야기도 이제 모델에 제대로 전달됩니다.",
  },
  {
    version: "1.3.5",
    zh: "所有镜像站都能正常加载全部九个团，从任意镜像添加到主屏幕也能正常启动。",
    en: "All nine groups load on every mirror again, and install-to-home-screen works from whichever mirror you used.",
    ko: "모든 미러에서 아홉 개 그룹이 다시 정상적으로 불러와지고, 어느 미러에서 홈 화면에 추가해도 정상 실행됩니다.",
  },
  {
    version: "1.3.4",
    zh: "维护更新：帮助中心里的两个游玩链接都已更新到当前地址。",
    en: "A maintenance release: both play links in the Help Center now point at the current addresses.",
    ko: "유지보수 업데이트: 도움말의 플레이 링크 두 개가 모두 현재 주소로 갱신되었습니다.",
  },
  {
    version: "1.3.3",
    zh: "维护更新：镜像站改为从源码构建，修复一次即可同步到所有站点。",
    en: "A maintenance release: the mirrors build from source, so one fix reaches all of them in a single step.",
    ko: "유지보수 업데이트: 미러가 소스에서 빌드되도록 바뀌어, 한 번의 수정이 모든 사이트에 반영됩니다.",
  },
  {
    version: "1.3.2",
    zh: "阿里云免费额度自动路由（28 个模型用完自动换），付费模型选择器和费用说明，全部报错都有中英韩可读提示，还能修改或重玩刚刚那一回合。",
    en: "Aliyun free-credit auto-routing across 28 models, a paid model picker with a cost guide, readable localized errors for every provider, and the ability to edit or replay the round you just played.",
    ko: "알리윤 무료 크레딧 자동 라우팅(28개 모델), 비용 안내가 있는 유료 모델 선택기, 모든 제공자의 오류를 읽을 수 있는 안내로 번역, 그리고 방금 플레이한 라운드를 수정하거나 다시 돌릴 수 있는 기능이 추가되었습니다.",
  },
  {
    version: "1.3.1",
    zh: "Qwen 成为默认线路，深度思考可以关闭，另外新增时间流速、日夜模式、字号调节、剧情导出和这个帮助中心。",
    en: "Qwen becomes the default provider, Deep Thinking can be switched off, and Time Speed, day/night mode, text size, story export and this Help Center all arrive.",
    ko: "Qwen이 기본 제공자가 되고 딥 씽킹을 끌 수 있게 되었으며, 시간 흐름 속도, 주야간 모드, 글자 크기, 이야기 내보내기와 이 도움말이 추가되었습니다.",
  },
  {
    version: "1.3.0",
    zh: "记忆改为只追加的历史账本，让提示缓存能在回合之间保留下来；所有模型也统一走同一套接口。",
    en: "Memory was rebuilt as an append-only ledger so the prompt cache survives between rounds, and every provider now goes through one shared API layer.",
    ko: "메모리가 덧붙이기 전용 기록으로 재구성되어 라운드 사이에도 프롬프트 캐시가 유지되며, 모든 제공자가 하나의 공통 API 계층을 거칩니다.",
  },
  {
    version: "1.2.0",
    zh: "每回合的生成时间从两分钟降到 30 秒以内，token 消耗也只有原来的一小部分。",
    en: "Rounds generate in under 30 seconds instead of two minutes, at a fraction of the token cost.",
    ko: "한 라운드 생성 시간이 2분에서 30초 이내로 줄었고, 토큰 소모도 이전의 일부 수준입니다.",
  },
];

/** The version the player is running, per this file. */
export const LATEST_VERSION = RELEASE_NOTES[0].version;
