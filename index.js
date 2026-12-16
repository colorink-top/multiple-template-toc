const mockData = window.globalMockData;

const escapeHTML = (str) => {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
};

const generatorTocHtmlFn = (outlines) => {
  if (!outlines || outlines.length === 0) return "";
  let indent = 0;
  const list = outlines.map((outline) => {
    const level = outline.sectionLevel;
    const title = outline.title;
    const pageNum = outline.page;
    const targetLink = outline.link;

    let i = 0;
    let ldiff = 0;
    let res = [];
    if (level > indent) {
      ldiff = level - indent;
      i = 0;
      while (i < ldiff) {
        i++;
        res.push("<ul>");
        indent++;
      }
    } else if (level < indent) {
      ldiff = indent - level;
      i = 0;
      while (i < ldiff) {
        i++;
        res.push("</ul>");
        indent--;
      }
    }
    res = res.concat([
      `<li><div class="toc-item-text"><a href="${targetLink}">`,
      escapeHTML(title),
      `</a><span class="toc-item-page">${pageNum}</span></div>`,
    ]);
    return res.join("");
    return ``;
  });
  return list.join("") + new Array(indent + 1).join("</ul>");
};

const getDefaultMargin = (val) => val || 60;
const getMargin = (margin)=>{
  return ['top', 'right', 'bottom', 'left'].map((key)=> getDefaultMargin(margin[key]) + 'px').join(' ')
}

window.joppInit = async (opts = mockData) => {
  const { documentInfo, pdfInfo } = opts;
  const { headerTitle = "Table of Contents", outlines, width, height, margin } = pdfInfo;
  const container = document.querySelector('.toc-container')
  container.style.padding = getMargin(margin)
  const tocHtml = generatorTocHtmlFn(outlines);
  const htmlStr = `
       <div class="toc-title">${headerTitle}</div>
       <div class="toc-content">
       ${tocHtml}
       </div>
  `;
  container.innerHTML = htmlStr;
};

joppInit();
