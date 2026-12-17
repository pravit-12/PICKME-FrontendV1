import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Image as Picture, ChevronRight, ArrowLeft, AlertCircle, ShoppingBag, RefreshCw, } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { imgUrl, statusText, money } from './data';
export function Heading({ title, subtitle, children, back = false, }) {
    const nav = useNavigate();
    return (_jsxs("div", { className: "heading", children: [_jsxs("div", { children: [back && (_jsxs("button", { className: "back", onClick: () => nav(-1), children: [_jsx(ArrowLeft, { size: 17 }), " \u0E22\u0E49\u0E2D\u0E19\u0E01\u0E25\u0E31\u0E1A"] })), _jsx("h1", { children: title }), subtitle && _jsx("p", { children: subtitle })] }), children && _jsx("div", { className: "heading-actions", children: children })] }));
}
export function Section({ title, to, children, }) {
    return (_jsxs("div", { className: "section-title", children: [_jsx("h2", { children: title }), to && (_jsxs(Link, { to: to, children: ["\u0E14\u0E39\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14 ", _jsx(ChevronRight, { size: 16 })] })), children] }));
}
export function Media({ item, wide = false }) {
    const source = imgUrl(item);
    return (_jsx("div", { className: 'media ' + (item.tone || 'pink') + (wide ? ' wide' : ''), children: source ? (_jsx("img", { src: source, alt: item.menu_name || item.rest_name || 'ภาพประกอบ', onError: (e) => {
                e.currentTarget.style.display = 'none';
            } })) : item.emoji ? (_jsx("span", { className: "food-emoji", children: item.emoji })) : (_jsx(Picture, { size: 35 })) }));
}
export function Status({ value }) {
    return (_jsx("span", { className: 'status ' +
            (['Completed', 'COMPLETED', 'CONFIRMED', 'DELIVERED', 'PAID', 'ONLINE'].includes(value)
                ? 'green'
                : ['Cancel', 'CANCELLED', 'REJECTED', 'OFFLINE'].includes(value)
                    ? 'gray'
                    : ''), children: statusText[value] || value || '—' }));
}
export function Empty({ title = 'ยังไม่มีรายการ', description, children, }) {
    return (_jsxs("div", { className: "empty panel", children: [_jsx(ShoppingBag, { size: 35 }), _jsx("h3", { children: title }), description && _jsx("p", { children: description }), children] }));
}
export function Load({ loading, error, reload, }) {
    return loading ? (_jsx("div", { className: "notice", children: "\u0E01\u0E33\u0E25\u0E31\u0E07\u0E42\u0E2B\u0E25\u0E14\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u2026" })) : error ? (_jsxs("div", { className: "notice error", children: [_jsx(AlertCircle, { size: 18 }), _jsx("span", { children: error }), reload && (_jsxs("button", { className: "secondary", onClick: reload, children: [_jsx(RefreshCw, { size: 14 }), " \u0E25\u0E2D\u0E07\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07"] }))] })) : null;
}
export function MoneyLine({ label, value, total = false, }) {
    return (_jsxs("div", { className: 'money-line ' + (total ? 'total' : ''), children: [_jsx("span", { children: label }), _jsx("b", { children: money(value) })] }));
}
export function Modal({ title, children, onClose, }) {
    return (_jsx("div", { className: "overlay", onMouseDown: (e) => {
            if (e.target === e.currentTarget)
                onClose();
        }, children: _jsxs("section", { className: "modal", children: [_jsxs("header", { children: [_jsx("h2", { children: title }), _jsx("button", { className: "icon-button", onClick: onClose, "aria-label": "\u0E1B\u0E34\u0E14", children: "\u00D7" })] }), children] }) }));
}
export function Field({ label, children }) {
    return (_jsxs("label", { className: "field", children: [_jsx("span", { children: label }), children] }));
}
export const formData = (e) => Object.fromEntries(new FormData(e.currentTarget).entries());
