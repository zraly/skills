// Playwright page.evaluate argument. Do not collect text, form values or URLs.
selector => {
    const roots = document.querySelectorAll(selector);
    if (roots.length !== 1) throw Error("Expected one audit root, found " + roots.length);
    const root = roots[0];
    const visible = el => {
        const rect = el.getBoundingClientRect();
        const style = getComputedStyle(el);
        return rect.width && rect.height && style.visibility === "visible" && +style.opacity > 0;
    };
    if (!visible(root)) throw Error("Audit root is hidden or empty");
    const findings = [], surfaces = [], controls = [], groups = new Map();
    const round = n => Math.round(n * 10) / 10;
    const elements = [root, ...root.querySelectorAll("*")].filter(visible);
    const paths = new Map([[root, ":scope"]]);
    function path(el) {
        if (!paths.has(el)) {
            const index = Array.prototype.indexOf.call(el.parentElement.children, el) + 1;
            paths.set(el, path(el.parentElement) + " > :nth-child(" + index + ")");
        }
        return paths.get(el);
    }
    function warn(el, issue, details = {}) {
        findings.push({element: path(el), issue, ...details});
    }
    function rgb(value) {
        const match = /^rgb\((\d+), (\d+), (\d+)\)$/.exec(value);
        return match && match.slice(1).map(Number);
    }
    function luminance(color) {
        const [r,g,b] = color.map(n => n / 255).map(v =>
            v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
        return 0.2126*r + 0.7152*g + 0.0722*b;
    }
    const transparent = "rgba(0, 0, 0, 0)";
    let unknownContrast = 0, measuredContrast = 0;
    function contrast(el, style) {
        const fg = rgb(style.color);
        let bg;
        for (let node = el; node; node = node.parentElement) {
            const s = getComputedStyle(node);
            if (+s.opacity < 1 || s.filter !== "none" || s.mixBlendMode !== "normal") return null;
            if (bg) continue;
            if (s.backgroundImage !== "none") return null;
            if (s.backgroundColor !== transparent) {
                bg = rgb(s.backgroundColor);
                if (!bg) return null;
            }
        }
        if (!fg || !bg) return null;
        const a = luminance(fg), b = luminance(bg);
        return (Math.max(a,b) + 0.05) / (Math.min(a,b) + 0.05);
    }
    for (const el of elements) {
        const style = getComputedStyle(el), box = el.getBoundingClientRect();
        for (const [axis, overflow, excess] of [
            ["x", style.overflowX, el.scrollWidth - el.clientWidth],
            ["y", style.overflowY, el.scrollHeight - el.clientHeight]
        ]) {
            if (el.clientWidth && el.clientHeight && excess > 1)
                warn(el, "overflow", {axis, overflow, excess});
        }
        if (el.matches('button,a[href],input,select,textarea,[role="button"],[tabindex="0"]')) {
            if (Math.min(box.width, box.height) < 24)
                warn(el, "small-target", {width: round(box.width), height: round(box.height)});
            controls.push({el, box});
        }
        const rects = [];
        let text = false;
        for (const node of el.childNodes) {
            if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
                text = true;
                const range = document.createRange();
                range.selectNodeContents(node);
                rects.push(...range.getClientRects());
            } else if (node.nodeType === Node.ELEMENT_NODE && visible(node)
                    && !["absolute","fixed"].includes(getComputedStyle(node).position)) {
                rects.push(node.getBoundingClientRect());
            }
        }
        if (text) {
            const ratio = contrast(el, style);
            const size = parseFloat(style.fontSize);
            const minimum = size >= 24 || (size >= 18.67 && +style.fontWeight >= 700) ? 3 : 4.5;
            if (ratio === null) unknownContrast++;
            else {
                measuredContrast++;
                if (ratio < minimum) warn(el, "contrast", {ratio: round(ratio), minimum});
            }
        }
        if (!rects.length) continue;
        const sides = ["Top","Right","Bottom","Left"];
        const insets = [
            Math.min(...rects.map(r => r.top)) - box.top,
            box.right - Math.max(...rects.map(r => r.right)),
            box.bottom - Math.max(...rects.map(r => r.bottom)),
            Math.min(...rects.map(r => r.left)) - box.left
        ].map(round);
        const padding = sides.map(side => parseFloat(style["padding" + side]));
        const bounded = style.backgroundColor !== transparent || style.backgroundImage !== "none"
            || sides.some(side => parseFloat(style["border" + side + "Width"]) > 0);
        if (bounded) {
            surfaces.push({element: path(el), padding, insets});
            if (Math.min(...insets) < 2) warn(el, "edge-contact", {insets});
            if (Math.abs(padding[0]-padding[2]) > 2 || Math.abs(padding[1]-padding[3]) > 2)
                warn(el, "uneven-padding", {padding});
        }
        if (el === root || !el.classList.length) continue;
        const key = el.tagName + "." + el.classList[0];
        if (!groups.has(el.parentElement)) groups.set(el.parentElement, new Map());
        const siblings = groups.get(el.parentElement);
        const first = siblings.get(key);
        if (!first) siblings.set(key, {el, box, padding, insets});
        else {
            const reference = path(first.el);
            if (padding.some((n,i) => Math.abs(n-first.padding[i]) > 1))
                warn(el, "sibling-padding", {reference, padding, expected: first.padding});
            if (box.top >= first.box.bottom && Math.abs(box.left-first.box.left) <= 16) {
                const offset = round(box.left + insets[3] - first.box.left - first.insets[3]);
                if (Math.abs(offset) > 1) warn(el, "left-alignment", {reference, offset});
            }
        }
    }
    controls.sort((a,b) => a.box.top - b.box.top);
    for (let i = 0; i < controls.length; i++) {
        const {el, box} = controls[i];
        for (let j = i+1; j < controls.length && controls[j].box.top < box.bottom; j++) {
            const other = controls[j];
            if (el.contains(other.el) || other.el.contains(el)) continue;
            if (Math.min(box.right,other.box.right) - Math.max(box.left,other.box.left) > 1)
                warn(el, "target-overlap", {other: path(other.el)});
        }
    }
    return {selector, width: innerWidth, height: innerHeight, inspected: elements.length,
        measuredContrast, unknownContrast, surfaces, findings};
}
