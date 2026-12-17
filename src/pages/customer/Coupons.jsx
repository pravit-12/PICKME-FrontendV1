import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Ticket } from 'lucide-react';
import { useState } from 'react';
import { money } from '../../data';
import { errorText } from '../../services/api';
import { useList, useStore } from '../../store';
import { Heading, Load, Section, Status } from '../../ui';
export function Coupons() {
    const s = useStore(), p = useList('/promotions', 'promotions'), r = useList('/coupons', 'coupons');
    const promos = s.demo ? s.data.promotions : p.items;
    const coupons = s.demo ? s.data.coupons : r.items;
    const [code, setCode] = useState('');
    async function save() {
        try {
            if (!code.trim())
                throw new Error('กรุณากรอกรหัสคูปอง');
            if (s.demo) {
                if (code.toUpperCase() !== 'SWEET20')
                    throw new Error('รหัสทดลองคือ SWEET20');
                if (s.data.coupons.some((c) => c.coupon_code === 'SWEET20'))
                    throw new Error('บันทึกคูปองแล้ว');
                s.setData((d) => ({
                    ...d,
                    coupons: [...d.coupons, { id: Date.now(), coupon_code: 'SWEET20' }],
                }));
            }
            else
                await s.mutate('POST', '/coupons', { coupon_code: code });
            setCode('');
            s.toast('บันทึกคูปองแล้ว');
        }
        catch (e) {
            s.toast(errorText(e));
        }
    }
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: "\u0E42\u0E1B\u0E23\u0E42\u0E21\u0E0A\u0E31\u0E19\u0E41\u0E25\u0E30\u0E04\u0E39\u0E1B\u0E2D\u0E07", back: true }), _jsxs("div", { className: "panel", children: [_jsx(Section, { title: "\u0E40\u0E01\u0E47\u0E1A\u0E04\u0E39\u0E1B\u0E2D\u0E07" }), _jsxs("div", { className: "inline-form", children: [_jsx("input", { placeholder: s.demo ? 'เช่น SWEET20' : 'กรอกรหัสคูปอง', value: code, onChange: (e) => setCode(e.target.value) }), _jsx("button", { className: "primary", onClick: save, children: "\u0E40\u0E01\u0E47\u0E1A\u0E04\u0E39\u0E1B\u0E2D\u0E07" })] })] }), _jsx(Section, { title: "\u0E04\u0E39\u0E1B\u0E2D\u0E07\u0E02\u0E2D\u0E07\u0E09\u0E31\u0E19" }), _jsx(Load, { ...r }), coupons.map((x) => (_jsxs("div", { className: "coupon panel", children: [_jsx(Ticket, {}), _jsx("b", { children: x.coupon_code || x.coupon?.coupon_code }), _jsx(Status, { value: "\u0E40\u0E01\u0E47\u0E1A\u0E41\u0E25\u0E49\u0E27" })] }, x.id))), _jsx(Section, { title: "\u0E42\u0E1B\u0E23\u0E42\u0E21\u0E0A\u0E31\u0E19\u0E23\u0E49\u0E32\u0E19\u0E2D\u0E32\u0E2B\u0E32\u0E23" }), _jsx(Load, { ...p }), _jsx("div", { className: "food-grid", children: promos.map((x) => (_jsxs("div", { className: "coupon panel", children: [_jsx(Ticket, { size: 30 }), _jsxs("div", { children: [_jsx("h3", { children: x.promotion_name }), _jsxs("p", { children: ["\u0E02\u0E31\u0E49\u0E19\u0E15\u0E48\u0E33 ", money(x.minimum_order), " \u00B7 \u0E25\u0E14", ' ', x.promotion_type === 'PERCENT' ? x.discount_value + '%' : money(x.discount_value)] }), s.demo && _jsx("small", { children: "\u0E23\u0E2B\u0E31\u0E2A\u0E17\u0E14\u0E25\u0E2D\u0E07: SWEET20" })] })] }, x.id))) })] }));
}
