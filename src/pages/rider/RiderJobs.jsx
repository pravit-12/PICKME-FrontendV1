import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Bike, MapPin, ShoppingBag, Wallet } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { money } from '../../data';
import { useStore } from '../../store';
import { Empty, Heading, MoneyLine, Status } from '../../ui';
import { Stats } from '../shared/Stats';
export function RiderJobs() {
    const s = useStore(), nav = useNavigate();
    const [tab, setTab] = useState('new');
    const available = s.data.orders.filter((o) => o.order_status === 'Ready' && o.order_type !== 'PICKUP');
    const active = s.data.deliveries.filter((d) => d.delivery_status !== 'DELIVERED' && d.delivery_status !== 'CANCELLED');
    const history = s.data.deliveries.filter((d) => d.delivery_status === 'DELIVERED');
    const list = tab === 'new' ? available : tab === 'active' ? active : history;
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: "\u0E07\u0E32\u0E19\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07", subtitle: "\u0E23\u0E31\u0E1A\u0E07\u0E32\u0E19\u0E41\u0E25\u0E30\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07\u0E2D\u0E32\u0E2B\u0E32\u0E23\u0E43\u0E2B\u0E49\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32", children: s.demo && (_jsx("button", { className: 'toggle ' + (s.data.riderOnline ? 'on' : ''), onClick: () => s.setData((d) => ({ ...d, riderOnline: !d.riderOnline })), children: s.data.riderOnline ? 'ออนไลน์' : 'ออฟไลน์' })) }), !s.demo ? (_jsxs("div", { className: "notice", children: ["API \u0E17\u0E35\u0E21\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E07\u0E32\u0E19\u0E27\u0E48\u0E32\u0E07\u0E41\u0E25\u0E30\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E07\u0E32\u0E19\u0E02\u0E2D\u0E07\u0E44\u0E23\u0E40\u0E14\u0E2D\u0E23\u0E4C\u0E17\u0E35\u0E48\u0E43\u0E0A\u0E49\u0E44\u0E14\u0E49\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E1A\u0E31\u0E0D\u0E0A\u0E35\u0E44\u0E23\u0E40\u0E14\u0E2D\u0E23\u0E4C \u0E08\u0E36\u0E07\u0E44\u0E21\u0E48\u0E41\u0E2A\u0E14\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E2A\u0E21\u0E21\u0E15\u0E34\u0E43\u0E19\u0E42\u0E2B\u0E21\u0E14\u0E08\u0E23\u0E34\u0E07", ' ', _jsx(Link, { to: "/notifications", children: "\u0E14\u0E39\u0E01\u0E32\u0E23\u0E41\u0E08\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19\u0E02\u0E2D\u0E07\u0E09\u0E31\u0E19" })] })) : (_jsxs(_Fragment, { children: [_jsx(Stats, { items: [
                            ['งานใหม่', available.length, Bike],
                            ['กำลังจัดส่ง', active.length, ShoppingBag],
                            ['รายได้จากงานสำเร็จ', money(history.reduce((n, d) => n + Number(d.fee), 0)), Wallet],
                        ] }), _jsx("div", { className: "chips", children: [
                            ['new', 'งานใหม่'],
                            ['active', 'กำลังจัดส่ง'],
                            ['history', 'ประวัติการส่ง'],
                        ].map(([v, label]) => (_jsx("button", { className: tab === v ? 'active' : '', onClick: () => setTab(v), children: label }, v))) }), !list.length ? (_jsx(Empty, { title: "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E07\u0E32\u0E19\u0E43\u0E19\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E19\u0E35\u0E49" })) : (_jsx("div", { className: "food-grid", children: list.map((x) => {
                            const o = tab === 'new' ? x : s.data.orders.find((o) => o.id === x.order_id);
                            return (_jsxs("article", { className: "panel job", children: [_jsxs("div", { className: "row-between", children: [_jsxs("h3", { children: ["#", o?.order_number] }), _jsx(Status, { value: tab === 'new' ? 'งานใหม่' : x.delivery_status })] }), _jsx("h3", { children: o?.restaurant?.rest_name }), _jsxs("p", { children: [_jsx(MapPin, { size: 16 }), " ", o?.address?.address] }), _jsx(MoneyLine, { label: "\u0E23\u0E32\u0E22\u0E44\u0E14\u0E49\u0E15\u0E48\u0E2D\u0E40\u0E17\u0E35\u0E48\u0E22\u0E27 (\u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07)", value: x.fee || o?.delivery_fee || 25 }), _jsx("button", { className: "primary full", disabled: tab === 'new' && !s.data.riderOnline, onClick: () => nav(tab === 'new' ? '/job/' + x.id : '/delivery/' + x.id), children: tab === 'new' ? 'ดูรายละเอียดงาน' : 'ดูรายละเอียดการส่ง' })] }, x.id));
                        }) }))] }))] }));
}
