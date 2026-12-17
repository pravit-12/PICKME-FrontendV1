import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Plus, Ticket, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { money } from '../../data';
import { errorText } from '../../services/api';
import { useList, useStore } from '../../store';
import { Empty, Field, formData, Heading, Load, Modal } from '../../ui';
import { useRestaurant } from './useRestaurant';
export function PromotionsManage() {
    const s = useStore(), rr = useRestaurant(), rest = rr.restaurant, r = useList(rest ? '/promotions?rest_id=' + rest.id : null, 'promotions');
    const list = s.demo ? s.data.promotions.filter((x) => x.rest_id === rest?.id) : r.items;
    const [edit, setEdit] = useState(null), [busy, setBusy] = useState(false);
    async function save(e) {
        e.preventDefault();
        setBusy(true);
        const f = formData(e), body = {
            ...f,
            discount_value: Number(f.discount_value),
            minimum_order: Number(f.minimum_order),
            max_discount: Number(f.max_discount),
            usage_limit: Number(f.usage_limit),
            start_date: new Date(String(f.start_date)).toISOString(),
            end_date: new Date(String(f.end_date)).toISOString(),
            status: f.status === 'on',
        };
        try {
            if (s.demo)
                s.setData((d) => ({
                    ...d,
                    promotions: [
                        ...d.promotions.filter((x) => x.id !== edit?.id),
                        { ...edit, ...body, id: edit?.id || Date.now(), rest_id: rest?.id },
                    ],
                }));
            else
                await s.mutate(edit?.id ? 'PUT' : 'POST', '/promotions' + (edit?.id ? '/' + edit.id : ''), body);
            setEdit(null);
            s.toast('บันทึกโปรโมชันแล้ว');
        }
        catch (e) {
            s.toast(errorText(e));
        }
        finally {
            setBusy(false);
        }
    }
    async function del(x) {
        if (!confirm('ลบโปรโมชันนี้?'))
            return;
        try {
            if (s.demo)
                s.setData((d) => ({ ...d, promotions: d.promotions.filter((p) => p.id !== x.id) }));
            else
                await s.mutate('DELETE', '/promotions/' + x.id);
            s.toast('ลบแล้ว');
        }
        catch (e) {
            s.toast(errorText(e));
        }
    }
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: "\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E42\u0E1B\u0E23\u0E42\u0E21\u0E0A\u0E31\u0E19", children: _jsxs("button", { className: "primary", disabled: !rest, onClick: () => setEdit({ status: true }), children: [_jsx(Plus, { size: 18 }), " \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E42\u0E1B\u0E23\u0E42\u0E21\u0E0A\u0E31\u0E19"] }) }), _jsx(Load, { ...r }), _jsx("div", { className: "list-stack", children: list.map((x) => (_jsxs("div", { className: "panel coupon", children: [_jsx(Ticket, { size: 30 }), _jsxs("div", { className: "grow", children: [_jsx("h3", { children: x.promotion_name }), _jsxs("p", { children: ["\u0E25\u0E14 ", x.discount_value, x.promotion_type === 'PERCENT' ? '%' : ' บาท', " \u00B7 \u0E02\u0E31\u0E49\u0E19\u0E15\u0E48\u0E33 ", money(x.minimum_order)] })] }), _jsx("button", { className: "secondary", onClick: () => setEdit(x), children: "\u0E41\u0E01\u0E49\u0E44\u0E02" }), _jsx("button", { className: "icon-button", "aria-label": "\u0E25\u0E1A", onClick: () => del(x), children: _jsx(Trash2, { size: 18 }) })] }, x.id))) }), !list.length && _jsx(Empty, {}), edit && (_jsx(Modal, { title: "\u0E23\u0E32\u0E22\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14\u0E42\u0E1B\u0E23\u0E42\u0E21\u0E0A\u0E31\u0E19", onClose: () => setEdit(null), children: _jsxs("form", { className: "form", onSubmit: save, children: [_jsx(Field, { label: "\u0E0A\u0E37\u0E48\u0E2D\u0E42\u0E1B\u0E23\u0E42\u0E21\u0E0A\u0E31\u0E19", children: _jsx("input", { name: "promotion_name", required: true, defaultValue: edit.promotion_name }) }), _jsx(Field, { label: "\u0E0A\u0E19\u0E34\u0E14\u0E2A\u0E48\u0E27\u0E19\u0E25\u0E14", children: _jsxs("select", { name: "promotion_type", defaultValue: edit.promotion_type || 'PERCENT', children: [_jsx("option", { value: "PERCENT", children: "\u0E40\u0E1B\u0E2D\u0E23\u0E4C\u0E40\u0E0B\u0E47\u0E19\u0E15\u0E4C" }), _jsx("option", { value: "FIXED", children: "\u0E08\u0E33\u0E19\u0E27\u0E19\u0E40\u0E07\u0E34\u0E19" })] }) }), _jsx("div", { className: "form-grid", children: [
                                ['discount_value', 'มูลค่าส่วนลด', 20],
                                ['minimum_order', 'ยอดขั้นต่ำ', 100],
                                ['max_discount', 'ส่วนลดสูงสุด', 50],
                                ['usage_limit', 'จำนวนครั้ง', 100],
                            ].map(([key, label, v]) => (_jsx(Field, { label: String(label), children: _jsx("input", { name: String(key), type: "number", min: "0", required: true, defaultValue: edit[String(key)] ?? v }) }, key))) }), _jsxs("div", { className: "form-grid", children: [_jsx(Field, { label: "\u0E40\u0E23\u0E34\u0E48\u0E21", children: _jsx("input", { name: "start_date", type: "date", required: true, defaultValue: edit.start_date?.slice(0, 10) || new Date().toISOString().slice(0, 10) }) }), _jsx(Field, { label: "\u0E2A\u0E34\u0E49\u0E19\u0E2A\u0E38\u0E14", children: _jsx("input", { name: "end_date", type: "date", required: true, defaultValue: edit.end_date?.slice(0, 10) || '' }) })] }), _jsxs("label", { children: [_jsx("input", { name: "status", type: "checkbox", defaultChecked: edit.status }), " \u0E40\u0E1B\u0E34\u0E14\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19"] }), _jsx("button", { className: "primary", disabled: busy, children: "\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01" })] }) }))] }));
}
