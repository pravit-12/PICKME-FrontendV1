import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { ChevronRight, Minus, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { money } from '../../data';
import { errorText } from '../../services/api';
import { useStore } from '../../store';
import { Empty, Heading, Load, Media, MoneyLine, Section } from '../../ui';
import { useCart } from './CartState';
export function CartPage() {
    const s = useStore(), c = useCart();
    const items = c.items;
    const [busy, setBusy] = useState(false);
    const sub = items.reduce((n, i) => n + Number(i.price) * i.quantity, 0);
    async function change(i, delta) {
        if (busy)
            return;
        if (i.quantity + delta > i.stock)
            return s.toast('สินค้าคงเหลือไม่เพียงพอ');
        setBusy(true);
        try {
            if (s.demo)
                s.setData((d) => ({
                    ...d,
                    cart: d.cart
                        .map((x) => (x.id === i.id ? { ...x, quantity: x.quantity + delta } : x))
                        .filter((x) => x.quantity > 0),
                }));
            else if (delta > 0)
                await s.mutate('POST', '/user/cart', { cart: [{ id: i.id, count: delta, note: i.note }] });
        }
        catch (e) {
            s.toast(errorText(e));
        }
        finally {
            setBusy(false);
        }
    }
    async function clear() {
        if (!window.confirm('ล้างตะกร้าทั้งหมดหรือไม่?'))
            return;
        setBusy(true);
        try {
            if (s.demo)
                s.setData((d) => ({ ...d, cart: [] }));
            else
                await s.mutate('DELETE', '/user/cart');
            s.toast('ล้างตะกร้าแล้ว');
        }
        catch (e) {
            s.toast(errorText(e));
        }
        finally {
            setBusy(false);
        }
    }
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: "\u0E15\u0E30\u0E01\u0E23\u0E49\u0E32\u0E2D\u0E32\u0E2B\u0E32\u0E23", subtitle: items.length + ' รายการ', back: true, children: items.length > 0 && (_jsxs("button", { className: "secondary", disabled: busy, onClick: clear, children: [_jsx(Trash2, { size: 17 }), " \u0E25\u0E49\u0E32\u0E07\u0E15\u0E30\u0E01\u0E23\u0E49\u0E32"] })) }), _jsx(Load, { ...c }), items.length === 0 ? (_jsx(Empty, { title: "\u0E15\u0E30\u0E01\u0E23\u0E49\u0E32\u0E22\u0E31\u0E07\u0E27\u0E48\u0E32\u0E07\u0E2D\u0E22\u0E39\u0E48", description: "\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E40\u0E21\u0E19\u0E39\u0E2D\u0E23\u0E48\u0E2D\u0E22\u0E08\u0E32\u0E01\u0E23\u0E49\u0E32\u0E19\u0E42\u0E1B\u0E23\u0E14\u0E01\u0E48\u0E2D\u0E19\u0E19\u0E30", children: _jsx(Link, { className: "primary", to: "/restaurants", children: "\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E23\u0E49\u0E32\u0E19\u0E2D\u0E32\u0E2B\u0E32\u0E23" }) })) : (_jsxs("div", { className: "split", children: [_jsxs("section", { className: "panel", children: [_jsx(Section, { title: "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E2D\u0E32\u0E2B\u0E32\u0E23" }), items.map((i) => (_jsxs("div", { className: "cart-row", children: [_jsx(Media, { item: i }), _jsxs("div", { className: "grow", children: [_jsx("h3", { children: i.menu_name }), _jsx("p", { children: i.note || 'ไม่มีหมายเหตุ' }), _jsx("b", { children: money(i.price * i.quantity) })] }), _jsxs("div", { className: "stepper", children: [_jsx("button", { "aria-label": "\u0E25\u0E14\u0E08\u0E33\u0E19\u0E27\u0E19", disabled: !s.demo || busy, onClick: () => change(i, -1), children: _jsx(Minus, { size: 16 }) }), _jsx("b", { children: i.quantity }), _jsx("button", { "aria-label": "\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E08\u0E33\u0E19\u0E27\u0E19", disabled: busy || i.quantity >= i.stock, onClick: () => change(i, 1), children: _jsx(Plus, { size: 16 }) })] }), s.demo && (_jsx("button", { className: "icon-button", "aria-label": "\u0E25\u0E1A\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23", onClick: () => change(i, -i.quantity), children: _jsx(Trash2, { size: 18 }) }))] }, i.id))), !s.demo && (_jsx("div", { className: "notice", children: "API \u0E1B\u0E31\u0E08\u0E08\u0E38\u0E1A\u0E31\u0E19\u0E23\u0E2D\u0E07\u0E23\u0E31\u0E1A\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E08\u0E33\u0E19\u0E27\u0E19\u0E41\u0E25\u0E30\u0E25\u0E49\u0E32\u0E07\u0E15\u0E30\u0E01\u0E23\u0E49\u0E32\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14\u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19 \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E23\u0E2D\u0E07\u0E23\u0E31\u0E1A\u0E25\u0E1A\u0E2B\u0E23\u0E37\u0E2D\u0E41\u0E01\u0E49\u0E08\u0E33\u0E19\u0E27\u0E19\u0E23\u0E32\u0E22\u0E40\u0E21\u0E19\u0E39" })), _jsxs(Link, { to: '/restaurants/' + items[0].rest_id, className: "secondary", children: [_jsx(Plus, { size: 16 }), " \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E40\u0E21\u0E19\u0E39"] })] }), _jsxs("section", { className: "panel summary", children: [_jsx("h2", { children: "\u0E2A\u0E23\u0E38\u0E1B\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D" }), _jsx(MoneyLine, { label: "\u0E22\u0E2D\u0E14\u0E2D\u0E32\u0E2B\u0E32\u0E23", value: sub }), _jsx("p", { className: "muted", children: "\u0E04\u0E48\u0E32\u0E2A\u0E48\u0E07\u0E41\u0E25\u0E30\u0E2A\u0E48\u0E27\u0E19\u0E25\u0E14\u0E08\u0E30\u0E04\u0E33\u0E19\u0E27\u0E13\u0E43\u0E19\u0E02\u0E31\u0E49\u0E19\u0E15\u0E2D\u0E19\u0E15\u0E48\u0E2D\u0E44\u0E1B" }), _jsx(MoneyLine, { total: true, label: "\u0E22\u0E2D\u0E14\u0E40\u0E1A\u0E37\u0E49\u0E2D\u0E07\u0E15\u0E49\u0E19", value: sub }), _jsxs(Link, { className: "primary full", to: "/checkout", children: ["\u0E14\u0E33\u0E40\u0E19\u0E34\u0E19\u0E01\u0E32\u0E23\u0E15\u0E48\u0E2D ", _jsx(ChevronRight, { size: 18 })] })] })] }))] }));
}
