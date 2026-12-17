import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { CalendarDays, Clock, Heart, MapPin, Minus, Plus, Search, ShoppingBag, Star, } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { catName, money } from '../../data';
import { errorText } from '../../services/api';
import { useList, useResource, useStore } from '../../store';
import { Field, Heading, Load, Media, Modal, Section, Status } from '../../ui';
import { useCart } from './CartState';
export function RestaurantDetail() {
    const { id } = useParams(), restId = Number(id);
    const s = useStore(), nav = useNavigate();
    const rr = useResource('/restaurants/' + restId);
    const mr = useList('/restaurants/' + restId + '/menus', 'menus');
    const reviews = useList('/restaurants/' + restId + '/reviews', 'reviews');
    const cart = useCart();
    const x = s.demo ? s.data.restaurants.find((r) => r.id === restId) : rr.data;
    const menus = s.demo ? s.data.menus.filter((m) => m.rest_id === restId) : mr.items;
    const [q, setQ] = useState(''), [cat, setCat] = useState('ทั้งหมด'), [selected, setSelected] = useState(null), [qty, setQty] = useState(1), [note, setNote] = useState(''), [busy, setBusy] = useState(false);
    const add = async () => {
        if (!selected)
            return;
        setBusy(true);
        try {
            if (cart.items.some((i) => i.rest_id !== restId))
                throw new Error('กรุณาเคลียร์ตะกร้าร้านเดิมก่อนสั่งจากร้านใหม่');
            const existing = cart.items.find((i) => i.id === selected.id);
            if (qty + Number(existing?.quantity || 0) > Number(selected.stock))
                throw new Error('จำนวนเกินสินค้าคงเหลือ');
            if (s.demo)
                s.setData((d) => ({
                    ...d,
                    cart: existing
                        ? d.cart.map((i) => i.id === selected.id ? { ...i, quantity: i.quantity + qty, note } : i)
                        : [...d.cart, { ...selected, quantity: qty, note }],
                }));
            else
                await s.mutate('POST', '/user/cart', { cart: [{ id: selected.id, count: qty, note }] });
            setSelected(null);
            s.toast('เพิ่มอาหารลงตะกร้าแล้ว');
        }
        catch (e) {
            s.toast(errorText(e));
        }
        finally {
            setBusy(false);
        }
    };
    const favorite = async (m) => {
        try {
            if (s.demo)
                s.setData((d) => ({
                    ...d,
                    favorites: d.favorites.includes(m.id)
                        ? d.favorites.filter((i) => i !== m.id)
                        : [...d.favorites, m.id],
                }));
            else
                await s.mutate('POST', '/favorites/menus', { menu_id: m.id });
            s.toast('อัปเดตรายการโปรดแล้ว');
        }
        catch (e) {
            s.toast(errorText(e));
        }
    };
    return (_jsxs(_Fragment, { children: [_jsxs(Heading, { back: true, title: x?.rest_name || 'ร้านอาหาร', subtitle: x?.rest_description, children: [_jsxs(Link, { className: "secondary", to: '/reservations?restaurant=' + restId, children: [_jsx(CalendarDays, { size: 18 }), " \u0E08\u0E2D\u0E07\u0E42\u0E15\u0E4A\u0E30"] }), _jsxs(Link, { className: "primary", to: "/cart", children: [_jsx(ShoppingBag, { size: 18 }), " \u0E15\u0E30\u0E01\u0E23\u0E49\u0E32 (", cart.items.reduce((n, i) => n + i.quantity, 0), ")"] })] }), _jsx(Load, { ...rr }), x && (_jsxs("div", { className: "restaurant-banner", children: [_jsx(Media, { wide: true, item: x }), _jsxs("div", { children: [_jsx("h2", { children: x.rest_name }), _jsxs("p", { children: [_jsx(MapPin, { size: 16 }), " ", x.rest_address || 'ไม่ระบุที่อยู่'] }), _jsxs("p", { children: [_jsx(Clock, { size: 16 }), " ", x.open_time, " \u2013 ", x.close_time] }), _jsx(Status, { value: x.is_open ? 'เปิดอยู่' : 'ปิดร้าน' })] })] })), _jsxs("div", { className: "searchbox", children: [_jsx(Search, { size: 18 }), _jsx("input", { placeholder: "\u0E04\u0E49\u0E19\u0E2B\u0E32\u0E40\u0E21\u0E19\u0E39", value: q, onChange: (e) => setQ(e.target.value) })] }), _jsx("div", { className: "chips", children: ['ทั้งหมด', ...new Set(menus.map(catName))].map((c) => (_jsx("button", { className: cat === c ? 'active' : '', onClick: () => setCat(c), children: c }, c))) }), _jsx(Load, { ...mr }), _jsx("div", { className: "menu-grid", children: menus
                    .filter((m) => (cat === 'ทั้งหมด' || catName(m) === cat) &&
                    m.menu_name.toLowerCase().includes(q.toLowerCase()))
                    .map((m) => (_jsxs("article", { className: "menu-card", children: [_jsx(Media, { item: m }), _jsxs("div", { className: "menu-info", children: [_jsxs("div", { className: "row-between", children: [_jsx("h3", { children: m.menu_name }), _jsx("button", { className: "icon-button", "aria-label": "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E42\u0E1B\u0E23\u0E14", onClick: () => favorite(m), children: _jsx(Heart, { size: 18, fill: s.demo && s.data.favorites.includes(m.id) ? '#ee4b89' : 'none' }) })] }), _jsx("p", { children: m.menu_description }), _jsxs("div", { className: "row-between", children: [_jsx("b", { children: money(m.price) }), _jsx("button", { className: "round-add", disabled: !m.status || m.stock <= 0 || (!s.demo && (cart.loading || !!cart.error)), "aria-label": 'เพิ่ม' + m.menu_name, onClick: () => {
                                                setSelected(m);
                                                setQty(1);
                                                setNote('');
                                            }, children: _jsx(Plus, { size: 20 }) })] })] })] }, m.id))) }), !s.demo && (_jsxs("section", { className: "panel", children: [_jsx(Section, { title: "\u0E23\u0E35\u0E27\u0E34\u0E27\u0E23\u0E49\u0E32\u0E19\u0E2D\u0E32\u0E2B\u0E32\u0E23" }), _jsx(Load, { ...reviews }), reviews.items.map((v) => (_jsxs("div", { className: "money-line", children: [_jsx("span", { children: v.comment || 'ไม่มีความคิดเห็น' }), _jsxs("span", { className: "rating", children: [_jsx(Star, { size: 15, fill: "currentColor" }), v.rating] })] }, v.id))), !reviews.items.length && !reviews.loading && _jsx("p", { children: "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E23\u0E35\u0E27\u0E34\u0E27" })] })), selected && (_jsxs(Modal, { title: selected.menu_name, onClose: () => setSelected(null), children: [_jsx(Media, { item: selected, wide: true }), _jsx("p", { children: selected.menu_description }), _jsx(Field, { label: "\u0E2B\u0E21\u0E32\u0E22\u0E40\u0E2B\u0E15\u0E38\u0E16\u0E36\u0E07\u0E23\u0E49\u0E32\u0E19", children: _jsx("textarea", { value: note, onChange: (e) => setNote(e.target.value), placeholder: "\u0E40\u0E0A\u0E48\u0E19 \u0E44\u0E21\u0E48\u0E40\u0E1C\u0E47\u0E14" }) }), _jsxs("div", { className: "row-between", children: [_jsxs("div", { className: "stepper", children: [_jsx("button", { disabled: qty <= 1, onClick: () => setQty(qty - 1), children: _jsx(Minus, { size: 16 }) }), _jsx("b", { children: qty }), _jsx("button", { disabled: qty >= selected.stock, onClick: () => setQty(qty + 1), children: _jsx(Plus, { size: 16 }) })] }), _jsxs("button", { className: "primary", disabled: busy, onClick: add, children: ["\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E25\u0E07\u0E15\u0E30\u0E01\u0E23\u0E49\u0E32 \u00B7 ", money(selected.price * qty)] })] })] })), _jsxs("button", { className: "floating-cart", onClick: () => nav('/cart'), children: [_jsx(ShoppingBag, { size: 20 }), " \u0E44\u0E1B\u0E17\u0E35\u0E48\u0E15\u0E30\u0E01\u0E23\u0E49\u0E32 (", cart.items.reduce((n, i) => n + i.quantity, 0), ")", ' ', _jsx("b", { children: money(cart.items.reduce((n, i) => n + i.price * i.quantity, 0)) })] })] }));
}
