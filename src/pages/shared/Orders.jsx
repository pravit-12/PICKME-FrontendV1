import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Check, ChevronRight, MapPin, RefreshCw, ShoppingBag, Star } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { date, money, statusText } from '../../data';
import { errorText } from '../../services/api';
import { useList, useResource, useStore } from '../../store';
import { Empty, Heading, Load, MoneyLine, Section, Status } from '../../ui';
export function OrdersPage() {
    const s = useStore(), r = useList(s.role === 'restaurant' ? '/restaurant/orders' : '/user/order', 'orders');
    const list = s.demo
        ? s.data.orders.filter((o) => (s.role === 'restaurant' ? o.rest_id === 1 : !o.demoSeed))
        : r.items;
    const [filter, setFilter] = useState('ทั้งหมด');
    const filtered = list.filter((o) => filter === 'ทั้งหมด' || o.order_status === filter);
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: s.role === 'restaurant' ? 'จัดการออเดอร์' : 'ประวัติการสั่งอาหาร', subtitle: "\u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E41\u0E25\u0E30\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E25\u0E48\u0E32\u0E2A\u0E38\u0E14", children: _jsxs("button", { className: "secondary", onClick: r.reload, children: [_jsx(RefreshCw, { size: 16 }), " \u0E23\u0E35\u0E40\u0E1F\u0E23\u0E0A"] }) }), _jsx("div", { className: "chips", children: ['ทั้งหมด', 'Not Process', 'Preparing', 'Ready', 'Delivering', 'Completed', 'Cancel'].map((t) => (_jsx("button", { className: filter === t ? 'active' : '', onClick: () => setFilter(t), children: statusText[t] || t }, t))) }), _jsx(Load, { ...r }), !filtered.length ? (_jsx(Empty, { title: "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E2D\u0E2D\u0E40\u0E14\u0E2D\u0E23\u0E4C", children: _jsx(Link, { className: "secondary", to: s.role === 'customer' ? '/restaurants' : '/', children: "\u0E01\u0E25\u0E31\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E2B\u0E25\u0E31\u0E01" }) })) : (_jsx("div", { className: "list-stack", children: filtered.map((o) => (_jsxs(Link, { className: "panel order-row", to: '/orders/' + o.id, children: [_jsx("div", { className: "order-icon", children: _jsx(ShoppingBag, {}) }), _jsxs("div", { className: "grow", children: [_jsxs("b", { children: ["#", o.order_number] }), _jsxs("p", { children: [o.restaurant?.rest_name || 'ร้านอาหาร', " \u00B7 ", date(o.created_at)] })] }), _jsx(Status, { value: o.order_status }), _jsx("b", { children: money(o.total) }), _jsx(ChevronRight, { size: 18 })] }, o.id))) }))] }));
}
export function OrderDetail() {
    const { id } = useParams(), s = useStore(), r = useResource(s.role === 'restaurant' ? '/restaurant/orders' : '/orders/' + id, s.role === 'restaurant' ? 'orders' : 'order');
    const o = s.demo
        ? s.data.orders.find((o) => o.id === Number(id))
        : s.role === 'restaurant'
            ? Array.isArray(r.data)
                ? r.data.find((order) => order.id === Number(id))
                : null
            : r.data;
    const [busy, setBusy] = useState(false);
    const [rating, setRating] = useState(5), [comment, setComment] = useState('');
    const steps = ['Not Process', 'Preparing', 'Ready', 'Delivering', 'Completed'];
    async function change(status) {
        setBusy(true);
        try {
            if (s.demo)
                s.setData((d) => ({
                    ...d,
                    orders: d.orders.map((x) => (x.id === o.id ? { ...x, order_status: status } : x)),
                }));
            else
                await s.mutate('PUT', '/user/order/' + o.id + '/status', { status });
            s.toast('อัปเดตสถานะแล้ว');
        }
        catch (e) {
            s.toast(errorText(e));
        }
        finally {
            setBusy(false);
        }
    }
    async function review() {
        try {
            if (s.demo)
                s.setData((d) => ({
                    ...d,
                    orders: d.orders.map((x) => (x.id === o.id ? { ...x, review: { rating, comment } } : x)),
                }));
            else
                await s.mutate('POST', '/reviews', { order_id: o.id, rating, comment });
            s.toast('ส่งรีวิวแล้ว');
        }
        catch (e) {
            s.toast(errorText(e));
        }
    }
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { back: true, title: o ? 'ออเดอร์ #' + o.order_number : 'รายละเอียดออเดอร์', children: _jsxs("button", { className: "secondary", onClick: r.reload, children: [_jsx(RefreshCw, { size: 16 }), " \u0E2D\u0E31\u0E1B\u0E40\u0E14\u0E15"] }) }), _jsx(Load, { ...r }), o ? (_jsxs("div", { className: "split", children: [_jsxs("div", { className: "list-stack", children: [_jsxs("section", { className: "panel", children: [_jsxs("div", { className: "row-between", children: [_jsx("h2", { children: "\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D" }), _jsx(Status, { value: o.order_status })] }), o.order_status === 'Cancel' ? (_jsx("p", { children: "\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D\u0E16\u0E39\u0E01\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01" })) : (_jsx("div", { className: "timeline", children: steps.map((t, i) => (_jsxs("div", { className: 'timeline-item ' + (i <= steps.indexOf(o.order_status) ? 'done' : ''), children: [_jsx("span", { children: i < steps.indexOf(o.order_status) ? _jsx(Check, { size: 16 }) : i + 1 }), _jsxs("div", { children: [_jsx("b", { children: statusText[t] }), i === steps.indexOf(o.order_status) && _jsx("small", { children: "\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E1B\u0E31\u0E08\u0E08\u0E38\u0E1A\u0E31\u0E19" })] })] }, t))) })), ' ', s.role === 'restaurant' &&
                                        s.demo &&
                                        o.order_type === 'PICKUP' &&
                                        o.order_status === 'Ready' && (_jsx("button", { className: "primary full", onClick: () => change('Completed'), children: "\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32\u0E23\u0E31\u0E1A\u0E2D\u0E32\u0E2B\u0E32\u0E23\u0E41\u0E25\u0E49\u0E27" })), s.role === 'restaurant' && ['Not Process', 'Preparing'].includes(o.order_status) && (_jsx("button", { className: "primary full", disabled: busy, onClick: () => change(o.order_status === 'Not Process' ? 'Preparing' : 'Ready'), children: o.order_status === 'Not Process' ? 'รับออเดอร์' : 'พร้อมส่ง / พร้อมรับ' })), ['customer', 'restaurant'].includes(s.role) && o.order_status === 'Not Process' && (_jsx("button", { className: "secondary full", disabled: busy, onClick: () => {
                                            if (confirm('ยกเลิกออเดอร์นี้?'))
                                                change('Cancel');
                                        }, children: "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01\u0E2D\u0E2D\u0E40\u0E14\u0E2D\u0E23\u0E4C" }))] }), _jsxs("section", { className: "panel", children: [_jsx(Section, { title: "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E2D\u0E32\u0E2B\u0E32\u0E23" }), (o.menu_items || []).map((i, j) => (_jsxs("div", { className: "money-line", children: [_jsxs("span", { children: [i.quantity, " \u00D7 ", i.menu_items?.menu_name || i.menu_name || 'อาหาร', ' ', i.note && _jsxs("small", { children: ["(", i.note, ")"] })] }), _jsx("b", { children: money(Number(i.price) * i.quantity) })] }, j))), _jsx(MoneyLine, { label: "\u0E22\u0E2D\u0E14\u0E23\u0E27\u0E21", value: o.total, total: true }), _jsx(Status, { value: o.payment_status }), s.demo && o.payment_method && (_jsxs("p", { children: ["\u0E27\u0E34\u0E18\u0E35\u0E0A\u0E33\u0E23\u0E30\u0E40\u0E07\u0E34\u0E19\u0E17\u0E14\u0E25\u0E2D\u0E07: ", o.payment_method.replace('DEMO_', '')] }))] }), o.order_status === 'Completed' && s.role === 'customer' && (_jsxs("section", { className: "panel", children: [_jsx("h2", { children: "\u0E23\u0E35\u0E27\u0E34\u0E27\u0E23\u0E49\u0E32\u0E19\u0E2D\u0E32\u0E2B\u0E32\u0E23" }), o.review ? (_jsxs("p", { children: ["\u0E23\u0E35\u0E27\u0E34\u0E27\u0E41\u0E25\u0E49\u0E27 \u00B7 ", o.review.rating, " \u0E14\u0E32\u0E27"] })) : (_jsxs(_Fragment, { children: [_jsx("div", { className: "stars", children: [1, 2, 3, 4, 5].map((n) => (_jsx("button", { "aria-label": n + ' ดาว', onClick: () => setRating(n), children: _jsx(Star, { fill: n <= rating ? '#f7b74b' : 'none', color: "#f7b74b" }) }, n))) }), _jsx("textarea", { value: comment, onChange: (e) => setComment(e.target.value), placeholder: "\u0E40\u0E02\u0E35\u0E22\u0E19\u0E23\u0E35\u0E27\u0E34\u0E27" }), _jsx("button", { className: "primary", onClick: review, children: "\u0E2A\u0E48\u0E07\u0E23\u0E35\u0E27\u0E34\u0E27" })] }))] }))] }), _jsxs("div", { className: "list-stack", children: [_jsxs("section", { className: "panel", children: [_jsx("h2", { children: "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E01\u0E32\u0E23\u0E23\u0E31\u0E1A\u0E2D\u0E32\u0E2B\u0E32\u0E23" }), _jsx("p", { children: o.order_type === 'PICKUP' ? 'รับที่ร้าน' : 'จัดส่งถึงที่' }), _jsx("h3", { children: o.restaurant?.rest_name }), _jsxs("p", { children: [o.address?.receiver_name, " \u00B7 ", o.address?.phone] }), _jsxs("p", { children: [_jsx(MapPin, { size: 16 }), " ", o.address?.address || '—'] }), _jsx("p", { children: date(o.created_at) })] }), o.order_type === 'PICKUP' && (_jsxs("section", { className: "panel qr", children: [_jsx("h2", { children: "QR \u0E23\u0E31\u0E1A\u0E2D\u0E32\u0E2B\u0E32\u0E23" }), s.demo ? (_jsxs(_Fragment, { children: [_jsx(QRCodeSVG, { value: 'DEMO-PICKUP:' + o.order_number, size: 150 }), _jsx("b", { children: o.order_number }), _jsx("p", { children: "QR \u0E15\u0E31\u0E27\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E17\u0E14\u0E2A\u0E2D\u0E1A UI \u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19" })] })) : (_jsx("p", { children: "\u0E23\u0E2D API \u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A QR \u0E23\u0E31\u0E1A\u0E2D\u0E32\u0E2B\u0E32\u0E23" }))] }))] })] })) : (!r.loading && _jsx(Empty, { title: "\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E2D\u0E2D\u0E40\u0E14\u0E2D\u0E23\u0E4C" }))] }));
}
