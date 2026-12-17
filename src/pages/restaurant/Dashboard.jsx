import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { CalendarDays, Check, ShoppingBag, Store as StoreIcon, Ticket, Utensils, Wallet, } from 'lucide-react';
import { Link } from 'react-router-dom';
import { date, money } from '../../data';
import { useList, useStore } from '../../store';
import { Heading, Load, Section, Status } from '../../ui';
import { Stats } from '../shared/Stats';
export function RestaurantDashboard() {
    const s = useStore(), r = useList('/restaurant/orders', 'orders');
    const orders = s.demo ? s.data.orders.filter((x) => x.rest_id === 1) : r.items;
    const today = orders.filter((x) => new Date(x.created_at).toDateString() === new Date().toDateString());
    const done = today.filter((x) => x.order_status === 'Completed');
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: "\u0E20\u0E32\u0E1E\u0E23\u0E27\u0E21\u0E23\u0E49\u0E32\u0E19\u0E2D\u0E32\u0E2B\u0E32\u0E23", subtitle: "\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E23\u0E49\u0E32\u0E19\u0E41\u0E25\u0E30\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D\u0E08\u0E32\u0E01\u0E2B\u0E19\u0E49\u0E32\u0E08\u0E2D\u0E40\u0E14\u0E35\u0E22\u0E27", children: _jsx(Link, { className: "primary", to: "/orders", children: "\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E2D\u0E2D\u0E40\u0E14\u0E2D\u0E23\u0E4C" }) }), _jsx(Load, { ...r }), _jsx(Stats, { items: [
                    ['ออเดอร์วันนี้', today.length, ShoppingBag],
                    ['กำลังทำอาหาร', today.filter((x) => x.order_status === 'Preparing').length, Utensils],
                    ['สำเร็จแล้ว', done.length, Check],
                    ['ยอดขายสำเร็จวันนี้', money(done.reduce((n, x) => n + Number(x.total), 0)), Wallet],
                ] }), _jsxs("div", { className: "split", children: [_jsxs("section", { className: "panel", children: [_jsx(Section, { title: "\u0E2D\u0E2D\u0E40\u0E14\u0E2D\u0E23\u0E4C\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14", to: "/orders" }), orders.slice(0, 6).map((o) => (_jsxs(Link, { className: "order-row", to: '/orders/' + o.id, children: [_jsx("div", { className: "order-icon", children: _jsx(ShoppingBag, {}) }), _jsxs("div", { className: "grow", children: [_jsxs("b", { children: ["#", o.order_number] }), _jsx("p", { children: date(o.created_at) })] }), _jsx(Status, { value: o.order_status }), _jsx("b", { children: money(o.total) })] }, o.id))), !orders.length && _jsx("p", { children: "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E2D\u0E2D\u0E40\u0E14\u0E2D\u0E23\u0E4C" })] }), _jsxs("section", { className: "panel", children: [_jsx(Section, { title: "\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E23\u0E49\u0E32\u0E19" }), _jsxs("div", { className: "action-list", children: [_jsxs(Link, { to: "/menus", children: [_jsx(Utensils, {}), " \u0E40\u0E21\u0E19\u0E39\u0E2D\u0E32\u0E2B\u0E32\u0E23"] }), _jsxs(Link, { to: "/reservations", children: [_jsx(CalendarDays, {}), " \u0E04\u0E34\u0E27\u0E41\u0E25\u0E30\u0E01\u0E32\u0E23\u0E08\u0E2D\u0E07\u0E42\u0E15\u0E4A\u0E30"] }), _jsxs(Link, { to: "/promotions", children: [_jsx(Ticket, {}), " \u0E42\u0E1B\u0E23\u0E42\u0E21\u0E0A\u0E31\u0E19"] }), _jsxs(Link, { to: "/reports", children: [_jsx(Wallet, {}), " \u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u0E22\u0E2D\u0E14\u0E02\u0E32\u0E22"] }), _jsxs(Link, { to: "/settings", children: [_jsx(StoreIcon, {}), " \u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32\u0E23\u0E49\u0E32\u0E19"] })] })] })] })] }));
}
