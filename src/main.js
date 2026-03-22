const properties = {
    text: "color",
    align: "textAlign",
    fs: "fontSize",
    fw: "fontWeight",
    ff: "fontFamily",
    bg: "backgroundColor",

    p: "padding",
    pt: "paddingTop",
    pb: "paddingBottom",
    pl: "paddingLeft",
    pr: "paddingRight",

    m: "margin",
    mt: "marginTop",
    mb: "marginBottom",
    ml: "marginLeft",
    mr: "marginRight",

    h: "height",
    w: "width",

    border: "border",

    flexDisplay: "display",
    flexWrap: "flexWrap",
    flex: "flexDirection",
    justify: "justifyContent",
    items: "alignItems",
    gap: "gap",

    gridDisplay: "display",
    gridCols: "gridTemplateColumns",
    gridRows: "gridTemplateRows",
};

const BORDER_STYLES = new Set([
    "solid",
    "dashed",
    "dotted",
    "double",
    "groove",
    "ridge",
    "inset",
    "outset",
    "none",
    "hidden",
]);

function handleBorder(segments) {
    let width = "1px";
    let style = "solid";
    let color = "currentColor";

    if (segments.length === 0) return [null, null];

    const widthRaw = segments[0];
    if (widthRaw.startsWith("[") && widthRaw.endsWith("]")) {
        width = getTextBetweenBrackets(widthRaw);
    } else {
        const num = Number(widthRaw);
        width = isNaN(num) ? widthRaw : `${num}px`;
    }

    if (segments[1] && BORDER_STYLES.has(segments[1])) {
        style = segments[1];
        if (segments[2]) {
            color = segments[2].startsWith("[")
                ? getTextBetweenBrackets(segments[2])
                : segments[2];
        }
    } else if (segments[1]) {
        color = segments[1].startsWith("[")
            ? getTextBetweenBrackets(segments[1])
            : segments[1];
    }

    return ["border", `${width} ${style} ${color}`];
}

const classesWithPixel = new Set([
    "p",
    "px",
    "py",
    "pt",
    "pb",
    "pl",
    "pr",
    "m",
    "mx",
    "my",
    "mt",
    "mb",
    "ml",
    "mr",
    "fs",
    "h",
    "w",
    "gap",
]);

const flexType = {
    col: "column",
    row: "row",
    "row-reverse": "row-reverse",
    "col-reverse": "column-reverse",
};
const justifyType = {
    start: "flex-start",
    between: "space-between",
    center: "center",
    end: "flex-end",
    around: "space-around",
    evenly: "space-evenly",
};
const flexItemsType = {
    start: "flex-start",
    stretch: "stretch",
    center: "center",
    end: "flex-end",
};

function getTextBetweenBrackets(text) {
    return text.slice(1, text.length - 1).replace(/_/g, " ");
}

function handleFlex(val) {
    if (val === "") return ["flexDisplay", "flex"];
    if (val === "wrap" || val === "nowrap") return ["flexWrap", val];
    return ["flex", flexType[val] ?? val];
}

function handleGrid(val) {
    if (val === "") return ["gridDisplay", "grid"];

    const dashIdx = val.indexOf("-");
    if (dashIdx === -1) return [null, null];

    const text = val.slice(0, dashIdx);
    let nums = val.slice(dashIdx + 1);

    if (nums.startsWith("[") && nums.endsWith("]")) {
        nums = getTextBetweenBrackets(nums);
    } else {
        let n = Number(nums);
        if (!isNaN(n)) {
            if (text === "cols") n = Math.min(12, Math.max(1, n));
            if (text === "rows") n = Math.min(6, Math.max(1, n));
            nums = String(n);
        }
    }

    if (text === "cols") return ["gridCols", `repeat(${nums}, 1fr)`];
    if (text === "rows") return ["gridRows", `repeat(${nums}, 1fr)`];
    return [null, null];
}

function handleClass(clas) {
    const withoutPrefix = clas.slice("chai-".length);
    const segments = withoutPrefix.split("-");
    const property = segments[0];
    const rest = segments.slice(1);
    const value = rest.join("-");

    if (property === "flex") return handleFlex(value);
    if (property === "justify") return ["justify", justifyType[value] ?? value];
    if (property === "items") return ["items", flexItemsType[value] ?? value];
    if (property === "grid") return handleGrid(value);
    if (property === "border") return handleBorder(rest);

    return [property, value];
}

function resolvePixelValue(prop, val) {
    if (val.startsWith("[") && val.endsWith("]")) {
        return getTextBetweenBrackets(val);
    }
    return `${Number(val) * 5}px`;
}

function applyStyle(element) {
    element.classList.forEach((clas) => {
        if (!clas.toLowerCase().startsWith("chai-")) return;

        let [prop, val] = handleClass(clas.toLowerCase());
        if (prop === null || val === null) return;

        if (classesWithPixel.has(prop)) {
            val = resolvePixelValue(prop, val);
        } else if (
            typeof val === "string" &&
            val.startsWith("[") &&
            val.endsWith("]")
        ) {
            val = getTextBetweenBrackets(val);
        }

        if (prop === "px") {
            element.style.paddingLeft = val;
            element.style.paddingRight = val;
            return;
        }
        if (prop === "py") {
            element.style.paddingTop = val;
            element.style.paddingBottom = val;
            return;
        }
        if (prop === "mx") {
            element.style.marginLeft = val;
            element.style.marginRight = val;
            return;
        }
        if (prop === "my") {
            element.style.marginTop = val;
            element.style.marginBottom = val;
            return;
        }

        const cssProp = properties[prop];
        if (!cssProp) {
            console.warn(
                `[ChaiCSS] Unknown property: "${prop}" from class "${clas}"`,
            );
            return;
        }

        try {
            element.style[cssProp] = val;
        } catch (err) {
            console.error(
                `[ChaiCSS] Failed to apply "${cssProp}: ${val}"`,
                err,
            );
        }
    });

    for (const child of element.children) {
        applyStyle(child);
    }
}

for (const element of document.documentElement.children) {
    applyStyle(element);
}
