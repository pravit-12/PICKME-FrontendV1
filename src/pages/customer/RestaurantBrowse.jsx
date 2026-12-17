import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { CalendarDays, ChevronRight, Clock, Heart, MapPin, Search, ShoppingBag, Star, Ticket, } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { catName } from '../../data';
import { useList, useStore } from '../../store';
import { Empty, Heading, Load, Media, Section, Status } from '../../ui';
export function CustomerHome() {
    const browse = useLocation().pathname === '/restaurants';
    const s = useStore();
    const r = useList('/restaurants');
    const list = s.demo ? s.data.restaurants : r.items.filter((x) => x.approve);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('ทั้งหมด');
    const cats = ['ทั้งหมด', ...new Set(list.map(catName))];
    const filtered = list.filter((x) => (category === 'ทั้งหมด' || catName(x) === category) &&
        [x.rest_name, x.rest_description, catName(x)]
            .join(' ')
            .toLowerCase()
            .includes(search.toLowerCase()));
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: browse
                    ? 'สำรวจร้านอาหาร'
                    : s.user?.firstname
                        ? 'สวัสดี ' + s.user.firstname + ' 👋'
                        : 'วันนี้อยากทานอะไรดี?', subtitle: browse ? 'ค้นหาร้านโปรดและเลือกเมนูที่คุณชอบ' : 'สั่งอาหารอร่อย หรือจองโต๊ะร้านโปรดได้ในที่เดียว', children: _jsxs(Link, { className: "secondary", to: "/addresses", children: [_jsx(MapPin, { size: 18 }), " \u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07"] }) }), _jsxs("div", { className: "searchbox", children: [_jsx(Search, { size: 20 }), _jsx("input", { value: search, onChange: (e) => setSearch(e.target.value), placeholder: "\u0E04\u0E49\u0E19\u0E2B\u0E32\u0E23\u0E49\u0E32\u0E19\u0E2D\u0E32\u0E2B\u0E32\u0E23 \u0E2B\u0E23\u0E37\u0E2D\u0E1B\u0E23\u0E30\u0E40\u0E20\u0E17\u0E2D\u0E32\u0E2B\u0E32\u0E23" })] }), !browse && (_jsxs(_Fragment, { children: [_jsxs("div", { className: "hero", children: [_jsxs("div", { children: [_jsx("span", { className: "hero-tag", children: "\u0E21\u0E37\u0E49\u0E2D\u0E2D\u0E23\u0E48\u0E2D\u0E22\u0E02\u0E2D\u0E07\u0E04\u0E38\u0E13" }), _jsxs("h2", { children: ["\u0E2D\u0E34\u0E48\u0E21\u0E2D\u0E23\u0E48\u0E2D\u0E22\u0E17\u0E38\u0E01\u0E27\u0E31\u0E19", _jsx("br", {}), "\u0E2A\u0E48\u0E07\u0E16\u0E36\u0E07\u0E17\u0E35\u0E48 \u0E2B\u0E23\u0E37\u0E2D\u0E08\u0E2D\u0E07\u0E42\u0E15\u0E4A\u0E30"] }), _jsx("p", { children: "\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E23\u0E49\u0E32\u0E19\u0E42\u0E1B\u0E23\u0E14 \u0E41\u0E25\u0E49\u0E27\u0E40\u0E23\u0E34\u0E48\u0E21\u0E2A\u0E31\u0E48\u0E07\u0E2D\u0E32\u0E2B\u0E32\u0E23\u0E44\u0E14\u0E49\u0E40\u0E25\u0E22" }), _jsxs("a", { className: "hero-button", href: "#restaurants", children: ["\u0E04\u0E49\u0E19\u0E2B\u0E32\u0E23\u0E49\u0E32\u0E19\u0E2D\u0E32\u0E2B\u0E32\u0E23 ", _jsx(ChevronRight, { size: 16 })] })] }), _jsxs("div", { className: "hero-food", children: [_jsx("span", { children: "\uD83C\uDF71" }), _jsx("span", { children: "\uD83C\uDF53" }), _jsx("span", { children: "\uD83C\uDF5C" })] })] }), _jsxs("div", { className: "quick-grid", children: [_jsxs(Link, { to: "/reservations", children: [_jsx(CalendarDays, {}), "\u0E08\u0E2D\u0E07\u0E42\u0E15\u0E4A\u0E30"] }), _jsxs(Link, { to: "/coupons", children: [_jsx(Ticket, {}), "\u0E04\u0E39\u0E1B\u0E2D\u0E07"] }), _jsxs(Link, { to: "/favorites", children: [_jsx(Heart, {}), "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E42\u0E1B\u0E23\u0E14"] }), _jsxs(Link, { to: "/orders", children: [_jsx(ShoppingBag, {}), "\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D"] })] })] })), _jsx(Section, { title: "\u0E2B\u0E21\u0E27\u0E14\u0E2B\u0E21\u0E39\u0E48\u0E2D\u0E32\u0E2B\u0E32\u0E23" }), _jsx("div", { className: "chips", children: cats.map((c) => (_jsx("button", { className: c === category ? 'active' : '', onClick: () => setCategory(c), children: c }, c))) }), _jsx("div", { id: "restaurants", children: _jsx(Section, { title: browse ? 'ร้านอาหารทั้งหมด' : 'ร้านอาหารแนะนำ' }) }), _jsx(Load, { ...r }), _jsx("div", { className: "food-grid", children: filtered.map((x) => (_jsx(RestaurantCard, { x: x }, x.id))) }), !filtered.length && !r.loading && _jsx(Empty, { title: "\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E23\u0E49\u0E32\u0E19\u0E2D\u0E32\u0E2B\u0E32\u0E23" })] }));
}
function RestaurantCard({ x }) {
    return (_jsxs(Link, { to: '/restaurants/' + x.id, className: "restaurant-card", children: [_jsx(Media, { item: x, wide: true }), _jsxs("div", { className: "card-body", children: [_jsxs("div", { className: "row-between", children: [_jsx("h3", { children: x.rest_name }), x.rating && (_jsxs("span", { className: "rating", children: [_jsx(Star, { size: 14, fill: "currentColor" }), x.rating] }))] }), _jsx("p", { children: x.rest_description || catName(x) }), _jsxs("div", { className: "row-between", children: [_jsxs("span", { className: "muted", children: [_jsx(Clock, { size: 15 }), " ", x.time || [x.open_time, x.close_time].filter(Boolean).join(' – ')] }), _jsx(Status, { value: x.is_open ? 'เปิดอยู่' : 'ปิดร้าน' })] })] })] }));
}
