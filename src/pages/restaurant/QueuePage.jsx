import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { CalendarDays } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useList, useStore } from '../../store';
import { Heading, Load, Section, Status } from '../../ui';
export function QueuePage() {
    const s = useStore(), r = useList('/restaurant/orders', 'orders');
    const [called, setCalled] = useState(null);
    const list = (s.demo ? s.data.orders.filter((o) => o.rest_id === 1) : r.items).filter((o) => o.order_type === 'PICKUP' && ['Not Process', 'Preparing', 'Ready'].includes(o.order_status));
    const ready = list.filter((o) => o.order_status === 'Ready').sort((a, b) => a.id - b.id);
    const current = ready.find((o) => o.id === called) || ready[0];
    function complete() {
        if (!current)
            return;
        if (!s.demo) {
            s.toast('รอ API ยืนยันการรับอาหารหน้าร้าน');
            return;
        }
        s.setData((d) => ({
            ...d,
            orders: d.orders.map((o) => (o.id === current.id ? { ...o, order_status: 'Completed' } : o)),
        }));
        setCalled(null);
        s.toast('ยืนยันการรับอาหารแล้ว');
    }
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: "\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E04\u0E34\u0E27\u0E23\u0E31\u0E1A\u0E2D\u0E32\u0E2B\u0E32\u0E23", subtitle: "\u0E15\u0E34\u0E14\u0E15\u0E32\u0E21\u0E04\u0E34\u0E27\u0E17\u0E35\u0E48\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32\u0E08\u0E30\u0E21\u0E32\u0E23\u0E31\u0E1A\u0E17\u0E35\u0E48\u0E23\u0E49\u0E32\u0E19", children: _jsxs(Link, { to: "/reservations", className: "secondary", children: [_jsx(CalendarDays, { size: 17 }), " \u0E01\u0E32\u0E23\u0E08\u0E2D\u0E07\u0E42\u0E15\u0E4A\u0E30"] }) }), _jsx(Load, { ...r }), !s.demo && _jsx("div", { className: "notice", children: "\u0E40\u0E23\u0E35\u0E22\u0E01\u0E04\u0E34\u0E27\u0E41\u0E25\u0E30\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E23\u0E31\u0E1A\u0E2D\u0E32\u0E2B\u0E32\u0E23\u0E08\u0E23\u0E34\u0E07\u0E15\u0E49\u0E2D\u0E07\u0E21\u0E35 API \u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A QR \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E40\u0E15\u0E34\u0E21" }), _jsxs("div", { className: "split", children: [_jsxs("section", { className: "panel queue-now", children: [_jsx("h2", { children: "\u0E04\u0E34\u0E27\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E23\u0E31\u0E1A\u0E2D\u0E32\u0E2B\u0E32\u0E23" }), _jsx("strong", { children: current?.order_number || '—' }), _jsxs("p", { children: ["\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E23\u0E31\u0E1A ", ready.length, " \u0E04\u0E34\u0E27"] }), _jsx("button", { className: "primary full", disabled: !current || !s.demo, onClick: complete, children: "\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32\u0E23\u0E31\u0E1A\u0E2D\u0E32\u0E2B\u0E32\u0E23\u0E41\u0E25\u0E49\u0E27" }), _jsx("button", { className: "secondary full", disabled: ready.length < 2, onClick: () => {
                                    const i = ready.findIndex((o) => o.id === current?.id);
                                    setCalled(ready[(i + 1) % ready.length].id);
                                }, children: "\u0E40\u0E23\u0E35\u0E22\u0E01\u0E04\u0E34\u0E27\u0E16\u0E31\u0E14\u0E44\u0E1B" })] }), _jsxs("section", { className: "panel", children: [_jsx(Section, { title: "\u0E04\u0E34\u0E27\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14" }), list.map((o) => (_jsxs("div", { className: "money-line", children: [_jsxs(Link, { to: '/orders/' + o.id, children: ["#", o.order_number] }), _jsx(Status, { value: o.order_status }), o.order_status === 'Ready' && (_jsx("button", { className: "secondary", onClick: () => setCalled(o.id), children: "\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E34\u0E27" }))] }, o.id))), !list.length && _jsx("p", { children: "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E04\u0E34\u0E27\u0E23\u0E31\u0E1A\u0E2D\u0E32\u0E2B\u0E32\u0E23" })] })] })] }));
}
