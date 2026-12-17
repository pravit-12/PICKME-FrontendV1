import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Bike, Clock, Wallet } from 'lucide-react';
import { money } from '../../data';
import { useList, useResource, useStore } from '../../store';
import { Heading, Load, Section, Status } from '../../ui';
import { Stats } from '../shared/Stats';
export function Earnings() {
    const s = useStore(), r = useResource('/my-earnings'), p = useList('/my-penalties', 'penalties');
    const demo = s.data.deliveries.filter((d) => d.delivery_status === 'DELIVERED');
    const items = s.demo
        ? demo.map((d) => ({
            id: d.id,
            total_amount: d.fee,
            delivery: { order: s.data.orders.find((o) => o.id === d.order_id) },
            earning_status: 'PENDING',
        }))
        : r.data?.earnings || [];
    const total = s.demo
        ? demo.reduce((n, d) => n + Number(d.fee), 0)
        : r.data?.summary?.total_earnings;
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: "\u0E23\u0E32\u0E22\u0E44\u0E14\u0E49\u0E02\u0E2D\u0E07\u0E09\u0E31\u0E19" }), _jsx(Load, { ...r }), _jsx(Stats, { items: [
                    ['รายได้รวม', money(total), Wallet],
                    ['จำนวนรายการ', items.length, Bike],
                    ['รอจ่าย', money(s.demo ? total : r.data?.summary?.pending_earnings), Clock],
                ] }), _jsxs("section", { className: "panel", children: [_jsx(Section, { title: "\u0E1B\u0E23\u0E30\u0E27\u0E31\u0E15\u0E34\u0E23\u0E32\u0E22\u0E44\u0E14\u0E49" }), items.length ? (items.map((x) => (_jsxs("div", { className: "money-line", children: [_jsxs("b", { children: ["#", x.delivery?.order?.order_number || x.id] }), _jsx(Status, { value: x.earning_status }), _jsx("b", { children: money(x.total_amount) })] }, x.id)))) : (_jsx("p", { children: "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E23\u0E32\u0E22\u0E44\u0E14\u0E49" }))] }), _jsxs("section", { className: "panel", children: [_jsx(Section, { title: "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E04\u0E48\u0E32\u0E1B\u0E23\u0E31\u0E1A" }), _jsx(Load, { ...p }), p.items.map((x) => (_jsxs("div", { className: "money-line", children: [_jsx("span", { children: x.reason || x.penalty_reason || 'ค่าปรับ' }), _jsx("b", { children: money(x.amount || x.penalty_amount) })] }, x.id))), !p.items.length && _jsx("p", { children: "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23" })] })] }));
}
