// 본문에 `#`(h1) 제목을 쓴 글의 제목 단계를 한 단계씩 내리는 remark 플러그인.
//
// Nextra 목차(TOC)는 `##`(h2) 이하만 모으고, `#`은 페이지 제목으로 보고 빼 버린다.
// 페이지 제목은 page.tsx 가 frontmatter 의 title 로 따로 그리므로, 본문의 `#`은 사실상 대단원이다.
// 그래서 본문에 `#`이 대단원으로 쓰였으면  # → ##, ## → ###, ... 로 내려
// 목차에 `##`과 똑같은 모양(굵기·색)으로 나오게 한다. `#`을 안 쓰는 글은 건드리지 않는다.
//
// 단, 글 맨 앞에 `#`이 딱 하나만 있는 글(예: `# Front 로드맵` 다음에 `## 0.`, `## 1.` …)은
// 그 `#`이 대단원이 아니라 글 제목이다. 이때 단계를 내리면 `## 0.` 같은 대단원이 목차에서
// 하위 항목으로 밀려나므로, 단계를 그대로 두어 `##`이 목차 최상위가 되게 한다.
// (코드블록 속 `# 주석`은 heading 노드가 아니므로 영향 없음)
export function remarkShiftHeadings() {
  return (tree) => {
    const headings = []
    const walk = (node) => {
      if (node.type === 'heading') headings.push(node)
      node.children?.forEach(walk)
    }
    walk(tree)
    const h1Count = headings.filter((h) => h.depth === 1).length
    if (h1Count === 0) return
    if (h1Count === 1 && headings[0].depth === 1) return
    for (const h of headings) h.depth = Math.min(h.depth + 1, 6)
  }
}
