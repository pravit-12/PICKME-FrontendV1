import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export function Stats({ items }) {
    return (_jsx("div", { className: "stats-grid", children: items.map(([label, value, Icon]) => (_jsxs("div", { className: "stat", children: [_jsxs("div", { className: "row-between", children: [_jsx("span", { children: label }), _jsx(Icon, { size: 20 })] }), _jsx("strong", { children: value })] }, label))) }));
}
