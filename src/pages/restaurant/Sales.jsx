import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { ShoppingBag, Wallet } from 'lucide-react';
import { useState } from 'react';
import { money } from '../../data';
import { useList, useStore } from '../../store';
import { Heading, Load, Section } from '../../ui';
import { Stats } from '../shared/Stats';
export function Sales() {
    const s = useStore(), r = useList('/restaurant/orders', 'orders');
    const [range, setRange] = useState('7');
    const all = s.demo ? s.data.orders.filter((x) => x.rest_id === 1) : r.items;
    const orders = all.filter((x) => x.order_status === 'Completed' &&
        Date.now() - new Date(x.created_at).getTime() < Number(range) * 86400000);
    const total = orders.reduce((n, o) => n + Number(o.total), 0);
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: "\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u0E22\u0E2D\u0E14\u0E02\u0E32\u0E22", subtitle: "\u0E40\u0E09\u0E1E\u0E32\u0E30\u0E2D\u0E2D\u0E40\u0E14\u0E2D\u0E23\u0E4C\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08\u0E08\u0E32\u0E01\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E17\u0E35\u0E48\u0E41\u0E2A\u0E14\u0E07", children: _jsxs("select", { value: range, onChange: (e) => setRange(e.target.value), children: [_jsx("option", { value: "1", children: "\u0E27\u0E31\u0E19\u0E19\u0E35\u0E49 (24 \u0E0A\u0E21.)" }), _jsx("option", { value: "7", children: "7 \u0E27\u0E31\u0E19" }), _jsx("option", { value: "30", children: "30 \u0E27\u0E31\u0E19" })] }) }), _jsx(Load, { ...r }), _jsx(Stats, { items: [
                    ['ยอดขาย', money(total), Wallet],
                    ['ออเดอร์สำเร็จ', orders.length, ShoppingBag],
                    ['ยอดเฉลี่ย', money(orders.length ? total / orders.length : 0), Wallet],
                ] }), _jsxs("section", { className: "panel", children: [_jsx(Section, { title: "\u0E22\u0E2D\u0E14\u0E41\u0E22\u0E01\u0E15\u0E32\u0E21\u0E27\u0E34\u0E18\u0E35\u0E23\u0E31\u0E1A\u0E2D\u0E32\u0E2B\u0E32\u0E23" }), ['DELIVERY', 'PICKUP'].map((t) => {
                        const n = orders
                            .filter((o) => o.order_type === t)
                            .reduce((a, x) => a + Number(x.total), 0);
                        return (_jsxs("div", { className: "bar-row", children: [_jsx("span", { children: t === 'DELIVERY' ? 'จัดส่ง' : 'รับที่ร้าน' }), _jsx("div", { className: "bar-track", children: _jsx("div", { style: { width: (total ? (n / total) * 100 : 0) + '%' } }) }), _jsx("b", { children: money(n) })] }, t));
                    })] })] }));
}
