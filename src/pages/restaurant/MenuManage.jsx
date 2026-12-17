import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Edit3, Plus, Search, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { catName, money } from '../../data';
import { errorText } from '../../services/api';
import { useList, useStore } from '../../store';
import { Field, formData, Heading, Load, Media, Modal } from '../../ui';
import { useRestaurant } from './useRestaurant';
export function MenuManage() {
    const s = useStore(), rr = useRestaurant(), rest = rr.restaurant;
    const r = useList(rest ? '/restaurants/' + rest.id + '/menus' : null, 'menus');
    const list = s.demo ? s.data.menus.filter((x) => x.rest_id === rest?.id) : r.items;
    const [edit, setEdit] = useState(null), [q, setQ] = useState(''), [busy, setBusy] = useState(false);
    async function save(e) {
        e.preventDefault();
        setBusy(true);
        const f = formData(e), body = {
            menu_name: f.menu_name,
            menu_description: f.menu_description,
            price: Number(f.price),
            stock: Number(f.stock),
            menu_cate_name: f.category,
            status: f.status === 'on',
            options: [],
            images: edit?.images || [],
        };
        try {
            if (s.demo)
                s.setData((d) => ({
                    ...d,
                    menus: [
                        ...d.menus.filter((x) => x.id !== edit?.id),
                        {
                            ...edit,
                            ...body,
                            id: edit?.id || Date.now(),
                            rest_id: rest?.id,
                            category: { menu_cate_name: f.category },
                            emoji: edit?.emoji || '🍽️',
                            tone: edit?.tone || 'pink',
                        },
                    ],
                }));
            else
                await s.mutate(edit?.id ? 'PUT' : 'POST', '/menus/' + (edit?.id || rest?.id), body);
            setEdit(null);
            s.toast('บันทึกเมนูแล้ว');
        }
        catch (e) {
            s.toast(errorText(e));
        }
        finally {
            setBusy(false);
        }
    }
    async function change(x, remove = false) {
        if (remove && !confirm('ลบเมนูนี้?'))
            return;
        try {
            if (s.demo)
                s.setData((d) => ({
                    ...d,
                    menus: remove
                        ? d.menus.filter((m) => m.id !== x.id)
                        : d.menus.map((m) => (m.id === x.id ? { ...m, status: !m.status } : m)),
                }));
            else
                await s.mutate(remove ? 'DELETE' : 'PUT', '/menus/' + x.id + (remove ? '' : '/status'), remove ? undefined : { status: !x.status });
            s.toast('อัปเดตเมนูแล้ว');
        }
        catch (e) {
            s.toast(errorText(e));
        }
    }
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: "\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E40\u0E21\u0E19\u0E39\u0E2D\u0E32\u0E2B\u0E32\u0E23", subtitle: rest?.rest_name, children: _jsxs("button", { className: "primary", disabled: !rest, onClick: () => setEdit({ status: true }), children: [_jsx(Plus, { size: 18 }), " \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E40\u0E21\u0E19\u0E39"] }) }), _jsx(Load, { ...rr }), _jsx(Load, { ...r }), _jsxs("div", { className: "searchbox", children: [_jsx(Search, { size: 18 }), _jsx("input", { placeholder: "\u0E04\u0E49\u0E19\u0E2B\u0E32\u0E40\u0E21\u0E19\u0E39", value: q, onChange: (e) => setQ(e.target.value) })] }), _jsxs("div", { className: "panel table-wrap", children: [_jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "\u0E40\u0E21\u0E19\u0E39" }), _jsx("th", { children: "\u0E2B\u0E21\u0E27\u0E14\u0E2B\u0E21\u0E39\u0E48" }), _jsx("th", { children: "\u0E23\u0E32\u0E04\u0E32" }), _jsx("th", { children: "\u0E04\u0E07\u0E40\u0E2B\u0E25\u0E37\u0E2D" }), _jsx("th", { children: "\u0E2A\u0E16\u0E32\u0E19\u0E30" }), _jsx("th", { children: "\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23" })] }) }), _jsx("tbody", { children: list
                                    .filter((x) => x.menu_name.toLowerCase().includes(q.toLowerCase()))
                                    .map((x) => (_jsxs("tr", { children: [_jsx("td", { children: _jsxs("div", { className: "table-food", children: [_jsx(Media, { item: x }), _jsx("b", { children: x.menu_name })] }) }), _jsx("td", { children: catName(x) }), _jsx("td", { children: money(x.price) }), _jsx("td", { children: x.stock }), _jsx("td", { children: _jsx("button", { className: 'toggle ' + (x.status ? 'on' : ''), onClick: () => change(x), "aria-label": "\u0E40\u0E1B\u0E34\u0E14\u0E1B\u0E34\u0E14\u0E40\u0E21\u0E19\u0E39", children: x.status ? 'เปิดขาย' : 'ปิดขาย' }) }), _jsx("td", { children: _jsxs("div", { className: "actions", children: [_jsx("button", { className: "icon-button", onClick: () => setEdit(x), "aria-label": "\u0E41\u0E01\u0E49\u0E44\u0E02\u0E40\u0E21\u0E19\u0E39", children: _jsx(Edit3, { size: 18 }) }), _jsx("button", { className: "icon-button", onClick: () => change(x, true), "aria-label": "\u0E25\u0E1A\u0E40\u0E21\u0E19\u0E39", children: _jsx(Trash2, { size: 18 }) })] }) })] }, x.id))) })] }), !list.length && _jsx("p", { children: "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E40\u0E21\u0E19\u0E39" })] }), edit && (_jsx(Modal, { title: edit.id ? 'แก้ไขเมนู' : 'เพิ่มเมนูอาหาร', onClose: () => setEdit(null), children: _jsxs("form", { className: "form", onSubmit: save, children: [_jsx(Field, { label: "\u0E0A\u0E37\u0E48\u0E2D\u0E40\u0E21\u0E19\u0E39", children: _jsx("input", { name: "menu_name", required: true, defaultValue: edit.menu_name }) }), _jsx(Field, { label: "\u0E23\u0E32\u0E22\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14", children: _jsx("textarea", { name: "menu_description", defaultValue: edit.menu_description }) }), _jsx(Field, { label: "\u0E2B\u0E21\u0E27\u0E14\u0E2B\u0E21\u0E39\u0E48", children: _jsx("input", { name: "category", required: true, defaultValue: edit.id ? catName(edit) : '' }) }), _jsxs("div", { className: "form-grid", children: [_jsx(Field, { label: "\u0E23\u0E32\u0E04\u0E32 (\u0E1A\u0E32\u0E17)", children: _jsx("input", { name: "price", type: "number", min: "0", step: "0.01", required: true, defaultValue: edit.price }) }), _jsx(Field, { label: "\u0E2A\u0E15\u0E47\u0E2D\u0E01", children: _jsx("input", { name: "stock", type: "number", min: "0", required: true, defaultValue: edit.stock }) })] }), _jsxs("label", { children: [_jsx("input", { name: "status", type: "checkbox", defaultChecked: edit.status }), " \u0E40\u0E1B\u0E34\u0E14\u0E02\u0E32\u0E22"] }), _jsx("button", { className: "primary", disabled: busy, children: "\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E40\u0E21\u0E19\u0E39" })] }) }))] }));
}
