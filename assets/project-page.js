const projects = {
  ko: {
    back: "← 전체 프로젝트",
    overview: "소개",
    points: "주요 내용",
    usage: "시작하기",
    source: "GitHub 저장소 열기 ↗",
    footer: "프로젝트 모음으로 돌아가기",
    items: {
      "server-up-ndot": {
        tag: "Node.js · npm",
        summary: "템플릿을 사용해 서버 프로젝트를 만들고 개발 및 실행 흐름을 돕는 Node.js CLI 도구입니다.",
        points: ["템플릿 기반 프로젝트 생성", "파일 변경 감시 개발 모드", "개발 및 프로덕션 실행 명령"],
        code: "npm install server-up-ndot\nnpx server-up-ndot create myserver\nnpx server-up-ndot dev --watch\nnpx server-up-ndot start"
      },
      supervim: {
        tag: "C · Python",
        summary: "C 편집 엔진과 Python UI를 결합한 Vim 스타일 텍스트 에디터 프로젝트입니다.",
        points: ["Gap Buffer 기반 편집 엔진", "비동기 저장과 Undo / Redo", "Visual Mode, Yank / Delete / Paste", "ARM64 Linux 환경 지원"],
        code: "sh conf.sh\npython run.py [filenames]"
      },
      xlang: {
        tag: "Python · XVM",
        summary: "전용 가상 머신 XVM에서 실행되는 실험적인 컴파일 언어입니다. 컴파일러와 VM을 분리한 구조로 개발되고 있습니다.",
        points: ["사람이 읽을 수 있는 .x 소스", "컴파일러가 .xbin 또는 .xrun 바이트코드 생성", "변수, 수식, 조건문과 반복문 지원"],
        code: "X source (.x)\n  → X Compiler\n  → XVM bytecode (.xbin / .xrun)\n  → XVM"
      },
      "_NDOT-als": {
        tag: "Python · Terminal",
        summary: "메모리 사용량과 프로세스 목록을 터미널에 갱신해 표시하는 작은 시스템 모니터 실험입니다.",
        points: ["Python 단일 파일 프로토타입", "메모리 및 프로세스 정보 표시", "가벼운 터미널 기반 실험"]
      },
      packages: {
        tag: "HTML · Portfolio",
        summary: "공개 저장소와 개인 프로젝트를 소개하는 다국어 정적 웹사이트입니다.",
        points: ["한국어, 영어, 일본어 소개", "저장소별 독립 상세 페이지", "반응형 정적 페이지"]
      },
      repo: {
        tag: "Python",
        summary: "Python 언어 저장소입니다. 현재 확인 가능한 설명만 표시하며, 공개된 목적이나 기능은 추측하지 않습니다.",
        points: ["언어: Python", "세부 프로젝트 설명은 아직 없음"]
      },
      "server-up-ndot-py": {
        tag: "Python",
        summary: "저장소는 만들어져 있지만 현재 공개된 파일이 없어 소개할 구현 내용은 없습니다.",
        points: ["언어 분류: Python", "공개 소스 파일 없음"]
      },
      "my-project": {
        tag: "In progress",
        summary: "현재 공개된 파일이나 프로젝트 설명이 없는 저장소입니다.",
        points: ["공개 소스 파일 없음", "프로젝트 설명 없음"]
      }
    }
  },
  en: {
    back: "← All projects",
    overview: "Overview",
    points: "Highlights",
    usage: "Get started",
    source: "Open GitHub repository ↗",
    footer: "Back to project collection",
    items: {
      "server-up-ndot": {
        tag: "Node.js · npm",
        summary: "A Node.js CLI for creating server projects from templates and helping manage their development and run workflow.",
        points: ["Scaffold projects from templates", "Watch mode for development", "Commands for development and production"],
        code: "npm install server-up-ndot\nnpx server-up-ndot create myserver\nnpx server-up-ndot dev --watch\nnpx server-up-ndot start"
      },
      supervim: {
        tag: "C · Python",
        summary: "A Vim-style text editor project combining a C editing engine with a Python UI.",
        points: ["Gap-buffer editing engine", "Async save and Undo / Redo", "Visual Mode, Yank / Delete / Paste", "ARM64 Linux support"],
        code: "sh conf.sh\npython run.py [filenames]"
      },
      xlang: {
        tag: "Python · XVM",
        summary: "An experimental compiled language designed to run on its own virtual machine, XVM, with a separate compiler and VM.",
        points: ["Human-readable .x source", "Compiler emits .xbin or .xrun bytecode", "Variables, expressions, conditionals, and loops"],
        code: "X source (.x)\n  → X Compiler\n  → XVM bytecode (.xbin / .xrun)\n  → XVM"
      },
      "_NDOT-als": {
        tag: "Python · Terminal",
        summary: "A small system-monitor experiment that refreshes memory usage and process information in the terminal.",
        points: ["Single-file Python prototype", "Displays memory and process information", "Lightweight terminal experiment"]
      },
      packages: {
        tag: "HTML · Portfolio",
        summary: "A multilingual static website introducing public repositories and personal projects.",
        points: ["Korean, English, and Japanese", "Independent detail pages for repositories", "Responsive static pages"]
      },
      repo: {
        tag: "Python",
        summary: "A Python repository. Only verifiable information is shown; its purpose and features are not guessed.",
        points: ["Language: Python", "No detailed project description available"]
      },
      "server-up-ndot-py": {
        tag: "Python",
        summary: "The repository exists, but it has no public files to describe yet.",
        points: ["Language classification: Python", "No public source files"]
      },
      "my-project": {
        tag: "In progress",
        summary: "This repository has no public files or project description yet.",
        points: ["No public source files", "No project description"]
      }
    }
  },
  ja: {
    back: "← プロジェクト一覧",
    overview: "概要",
    points: "主な内容",
    usage: "使い始める",
    source: "GitHubリポジトリを開く ↗",
    footer: "プロジェクト一覧に戻る",
    items: {
      "server-up-ndot": {
        tag: "Node.js · npm",
        summary: "テンプレートからサーバープロジェクトを作成し、開発と実行の流れを支援するNode.js CLIです。",
        points: ["テンプレートからプロジェクトを生成", "変更監視付きの開発モード", "開発・本番向けの実行コマンド"],
        code: "npm install server-up-ndot\nnpx server-up-ndot create myserver\nnpx server-up-ndot dev --watch\nnpx server-up-ndot start"
      },
      supervim: {
        tag: "C · Python",
        summary: "Cの編集エンジンとPython UIを組み合わせたVim風テキストエディターです。",
        points: ["Gap Bufferによる編集エンジン", "非同期保存とUndo / Redo", "Visual Mode、Yank / Delete / Paste", "ARM64 Linux対応"],
        code: "sh conf.sh\npython run.py [filenames]"
      },
      xlang: {
        tag: "Python · XVM",
        summary: "専用VMのXVMで動作する実験的なコンパイル言語です。コンパイラーとVMを分離した構成です。",
        points: ["人が読める.xソース", "コンパイラーが.xbinまたは.xrunを生成", "変数、式、条件分岐、ループ"],
        code: "X source (.x)\n  → X Compiler\n  → XVM bytecode (.xbin / .xrun)\n  → XVM"
      },
      "_NDOT-als": {
        tag: "Python · Terminal",
        summary: "メモリ使用量とプロセス情報をターミナルに更新表示する、小さなシステムモニターの実験です。",
        points: ["単一ファイルのPythonプロトタイプ", "メモリとプロセス情報を表示", "軽量なターミナル実験"]
      },
      packages: {
        tag: "HTML · Portfolio",
        summary: "公開リポジトリと個人プロジェクトを紹介する多言語の静的サイトです。",
        points: ["韓国語・英語・日本語", "リポジトリごとの詳細ページ", "レスポンシブな静的ページ"]
      },
      repo: {
        tag: "Python",
        summary: "Pythonリポジトリです。確認できる情報のみ掲載し、目的や機能は推測していません。",
        points: ["言語: Python", "詳細なプロジェクト説明は未掲載"]
      },
      "server-up-ndot-py": {
        tag: "Python",
        summary: "リポジトリはありますが、紹介できる公開ファイルはまだありません。",
        points: ["言語分類: Python", "公開ソースファイルなし"]
      },
      "my-project": {
        tag: "In progress",
        summary: "公開ファイルやプロジェクト説明がまだないリポジトリです。",
        points: ["公開ソースファイルなし", "プロジェクト説明なし"]
      }
    }
  }
};

const slug = document.body.dataset.project;
const labels = { overview: "overview", points: "points", usage: "usage" };
let language = "ko";

function render(code) {
  language = code;
  const locale = projects[code];
  const item = locale?.items[slug];
  if (!item) return;
  document.documentElement.lang = code;
  document.querySelectorAll("[data-lang]").forEach(button => {
    const active = button.dataset.lang === code;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll("[data-label]").forEach(node => {
    node.textContent = locale[node.dataset.label];
  });
  document.getElementById("project-tag").textContent = item.tag;
  document.getElementById("project-title").textContent = slug;
  document.getElementById("project-summary").textContent = item.summary;
  const list = document.getElementById("project-points");
  list.replaceChildren(...item.points.map(text => {
    const li = document.createElement("li");
    li.textContent = text;
    return li;
  }));
  const example = document.getElementById("project-example");
  const exampleHeading = document.getElementById("usage-heading");
  example.hidden = !item.code;
  exampleHeading.hidden = !item.code;
  if (item.code) example.textContent = item.code;
  document.getElementById("project-source").href = `https://github.com/ppccpcpcpc-byte/${slug}`;
  document.title = `${slug} — ppccpcpcpc-byte`;
  document.querySelector('meta[name="description"]').content = item.summary;
  try { localStorage.setItem("projects-lang", code); } catch {}
}

document.querySelectorAll("[data-lang]").forEach(button => {
  button.addEventListener("click", () => render(button.dataset.lang));
});
try { language = localStorage.getItem("projects-lang") || language; } catch {}
render(language);
