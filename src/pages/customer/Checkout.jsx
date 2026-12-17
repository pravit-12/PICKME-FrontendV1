import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { ShieldCheck, Store as StoreIcon, Truck, Wallet } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { money } from '../../data';
import { TestPayment } from '../../Payment';
import { errorText, request } from '../../services/api';
import { verifiedPrivateLists } from '../../services/features';
import { parseCheckoutSummary } from '../../services/contracts';
import { useList, useStore } from '../../store';
import { Empty, Heading, Load, MoneyLine, Section } from '../../ui';
import { useCart } from './CartState';
export function Checkout() {
    const s = useStore(), c = useCart(), a = useList(verifiedPrivateLists() ? '/user/address' : null), nav = useNavigate();
    const addresses = s.demo
        ? s.data.addresses
        : a.items.filter((x) => Number(x.user_id) === s.user?.id);
    const [addressId, setAddressId] = useState(0), [type, setType] = useState('DELIVERY'), [promo, setPromo] = useState(''), [discount, setDiscount] = useState(0), [summary, setSummary] = useState(null), [busy, setBusy] = useState(false), [payment, setPayment] = useState(false), [demoMethod, setDemoMethod] = useState('CARD'), [message, setMessage] = useState('');
    const sub = c.items.reduce((n, i) => n + Number(i.price) * i.quantity, 0);
    const address = addresses.find((x) => x.id === addressId) || addresses.find((x) => x.is_default) || addresses[0];
    const addressKey = address?.id;
    const currentSummary = s.demo
        ? {
            subtotal: sub,
            delivery_fee: type === 'DELIVERY' ? 25 : 0,
            service_fee: 0,
            discount,
            total: Math.max(0, sub + (type === 'DELIVERY' ? 25 : 0) - discount),
        }
        : summary;
    useEffect(() => {
        setSummary(null);
        setPayment(false);
        if (s.demo || !addressKey || !c.items.length)
            return;
        let active = true;
        setMessage('กำลังคำนวณยอดจาก API…');
        request('POST', '/checkout/summary', { address_id: addressKey })
            .then((x) => {
            if (active) {
                setSummary(parseCheckoutSummary(x, Number(addressKey)));
                setMessage('');
            }
        })
            .catch((e) => {
            if (active)
                setMessage(errorText(e));
        });
        return () => {
            active = false;
        };
    }, [s.demo, addressKey, sub, c.items.length, s.refresh]);
    async function apply() {
        if (!promo.trim())
            return;
        if (s.demo) {
            const p = s.data.promotions.find((p) => String(p.id) === promo || promo.toUpperCase() === 'SWEET20');
            if (!p || p.rest_id !== c.items[0]?.rest_id || sub < Number(p.minimum_order))
                return s.toast('ไม่สามารถใช้โปรโมชันนี้กับตะกร้าได้');
            setDiscount(Math.min(Number(p.max_discount), p.promotion_type === 'FIXED'
                ? Number(p.discount_value)
                : (sub * Number(p.discount_value)) / 100));
            s.toast('ใช้ส่วนลดตัวอย่างแล้ว');
        }
        else {
            s.toast('API checkout ยังไม่รวมส่วนลดที่เลือกในยอดชำระจริง');
        }
    }
    function finish(order) {
        nav('/orders/' + order.id);
    }
    function demoPay() {
        if (!address || !currentSummary || !c.items.length || busy)
            return;
        setBusy(true);
        const id = Date.now();
        const order = {
            ...currentSummary,
            id,
            order_number: 'DEMO-' + String(id).slice(-6),
            rest_id: c.items[0].rest_id,
            restaurant: s.data.restaurants.find((r) => r.id === c.items[0].rest_id),
            order_status: 'Not Process',
            payment_status: 'PAID',
            payment_method: 'DEMO_' + demoMethod,
            order_type: type,
            estimated_time: 30,
            created_at: new Date().toISOString(),
            address,
            menu_items: c.items.map((i) => ({
                menu_items: i,
                price: i.price,
                quantity: i.quantity,
                note: i.note,
            })),
        };
        s.setData((d) => ({
            ...d,
            cart: [],
            orders: [order, ...d.orders],
            notifications: [
                {
                    id,
                    title: 'สั่งอาหารสำเร็จ (ทดลอง)',
                    message: 'ออเดอร์ ' + order.order_number,
                    is_read: false,
                    created_at: new Date().toISOString(),
                },
                ...d.notifications,
            ],
        }));
        finish(order);
    }
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { back: true, title: "\u0E40\u0E0A\u0E47\u0E01\u0E40\u0E2D\u0E32\u0E15\u0E4C\u0E41\u0E25\u0E30\u0E0A\u0E33\u0E23\u0E30\u0E40\u0E07\u0E34\u0E19", subtitle: "\u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E41\u0E25\u0E30\u0E27\u0E34\u0E18\u0E35\u0E23\u0E31\u0E1A\u0E2D\u0E32\u0E2B\u0E32\u0E23" }), _jsx(Load, { ...c }), _jsx(Load, { ...a }), !s.demo && !verifiedPrivateLists() && (_jsx("div", { className: "notice", children: "\u0E01\u0E32\u0E23\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E08\u0E23\u0E34\u0E07\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E34\u0E14 \u0E40\u0E1E\u0E23\u0E32\u0E30\u0E17\u0E35\u0E21 Backend \u0E15\u0E49\u0E2D\u0E07\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E01\u0E32\u0E23\u0E41\u0E22\u0E01\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E02\u0E2D\u0E07\u0E41\u0E15\u0E48\u0E25\u0E30\u0E1A\u0E31\u0E0D\u0E0A\u0E35\u0E01\u0E48\u0E2D\u0E19" })), !c.items.length ? (_jsx(Empty, { title: "\u0E44\u0E21\u0E48\u0E21\u0E35\u0E2A\u0E34\u0E19\u0E04\u0E49\u0E32\u0E43\u0E19\u0E15\u0E30\u0E01\u0E23\u0E49\u0E32", children: _jsx(Link, { to: "/restaurants", className: "primary", children: "\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E2D\u0E32\u0E2B\u0E32\u0E23" }) })) : (_jsxs("div", { className: "split", children: [_jsxs("div", { className: "list-stack", children: [_jsxs("section", { className: "panel", children: [_jsx(Section, { title: "\u0E27\u0E34\u0E18\u0E35\u0E23\u0E31\u0E1A\u0E2D\u0E32\u0E2B\u0E32\u0E23" }), _jsxs("div", { className: "choice-grid", children: [_jsxs("button", { className: type === 'DELIVERY' ? 'choice selected' : 'choice', onClick: () => {
                                                    setType('DELIVERY');
                                                    setPayment(false);
                                                }, children: [_jsx(Truck, {}), " \u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07\u0E16\u0E36\u0E07\u0E17\u0E35\u0E48"] }), _jsxs("button", { className: type === 'PICKUP' ? 'choice selected' : 'choice', disabled: !s.demo, onClick: () => {
                                                    setType('PICKUP');
                                                    setPayment(false);
                                                }, children: [_jsx(StoreIcon, {}), " \u0E23\u0E31\u0E1A\u0E17\u0E35\u0E48\u0E23\u0E49\u0E32\u0E19"] })] }), !s.demo && (_jsx("p", { className: "muted", children: "\u0E23\u0E31\u0E1A\u0E17\u0E35\u0E48\u0E23\u0E49\u0E32\u0E19\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E2B\u0E49\u0E17\u0E14\u0E25\u0E2D\u0E07\u0E43\u0E19 Demo \u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19 \u0E40\u0E19\u0E37\u0E48\u0E2D\u0E07\u0E08\u0E32\u0E01 API \u0E15\u0E49\u0E2D\u0E07\u0E43\u0E0A\u0E49\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E41\u0E25\u0E30\u0E04\u0E48\u0E32\u0E2A\u0E48\u0E07" }))] }), _jsxs("section", { className: "panel", children: [_jsx(Section, { title: "\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07", children: _jsx(Link, { to: "/addresses", children: "\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48" }) }), addresses.map((x) => (_jsxs("label", { className: "radio-row", children: [_jsx("input", { type: "radio", name: "address", checked: x.id === address?.id, onChange: () => {
                                                    setAddressId(x.id);
                                                    setPayment(false);
                                                } }), _jsxs("div", { children: [_jsxs("b", { children: [x.receiver_name, " \u00B7 ", x.phone] }), _jsx("p", { children: x.address })] })] }, x.id))), !addresses.length && (_jsx(Link, { className: "secondary", to: "/addresses", children: "\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E01\u0E48\u0E2D\u0E19\u0E0A\u0E33\u0E23\u0E30\u0E40\u0E07\u0E34\u0E19" }))] }), _jsxs("section", { className: "panel", children: [_jsx(Section, { title: "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E2D\u0E32\u0E2B\u0E32\u0E23" }), c.items.map((i) => (_jsxs("div", { className: "money-line", children: [_jsxs("span", { children: [i.quantity, " \u00D7 ", i.menu_name] }), _jsx("b", { children: money(i.price * i.quantity) })] }, i.id)))] }), _jsxs("section", { className: "panel", children: [_jsx(Section, { title: "\u0E04\u0E39\u0E1B\u0E2D\u0E07\u0E41\u0E25\u0E30\u0E42\u0E1B\u0E23\u0E42\u0E21\u0E0A\u0E31\u0E19" }), _jsxs("div", { className: "inline-form", children: [_jsx("input", { placeholder: s.demo ? 'SWEET20 หรือ ID โปรโมชัน' : 'รหัสโปรโมชัน', value: promo, onChange: (e) => setPromo(e.target.value) }), _jsx("button", { className: "secondary", onClick: apply, disabled: !s.demo, children: "\u0E43\u0E0A\u0E49\u0E2A\u0E48\u0E27\u0E19\u0E25\u0E14" })] }), !s.demo && _jsx("p", { className: "muted", children: "\u0E23\u0E2D\u0E17\u0E35\u0E21 Backend \u0E23\u0E2D\u0E07\u0E23\u0E31\u0E1A\u0E2A\u0E48\u0E27\u0E19\u0E25\u0E14\u0E43\u0E19\u0E22\u0E2D\u0E14 checkout" })] })] }), _jsxs("div", { className: "list-stack", children: [_jsxs("section", { className: "panel summary", children: [_jsx(Section, { title: "\u0E22\u0E2D\u0E14\u0E0A\u0E33\u0E23\u0E30\u0E40\u0E07\u0E34\u0E19" }), message && _jsx("div", { className: "notice", children: message }), currentSummary && (_jsxs(_Fragment, { children: [_jsx(MoneyLine, { label: "\u0E04\u0E48\u0E32\u0E2D\u0E32\u0E2B\u0E32\u0E23", value: currentSummary.subtotal }), _jsx(MoneyLine, { label: "\u0E04\u0E48\u0E32\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07", value: currentSummary.delivery_fee }), _jsx(MoneyLine, { label: "\u0E04\u0E48\u0E32\u0E1A\u0E23\u0E34\u0E01\u0E32\u0E23", value: currentSummary.service_fee }), _jsx(MoneyLine, { label: "\u0E2A\u0E48\u0E27\u0E19\u0E25\u0E14", value: -Number(currentSummary.discount) }), _jsx(MoneyLine, { label: "\u0E23\u0E27\u0E21\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14", total: true, value: currentSummary.total })] }))] }), _jsxs("section", { className: "panel", children: [_jsx(Section, { title: "\u0E27\u0E34\u0E18\u0E35\u0E0A\u0E33\u0E23\u0E30\u0E40\u0E07\u0E34\u0E19" }), s.demo ? (_jsxs(_Fragment, { children: [_jsx("div", { className: "notice", children: "\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E27\u0E34\u0E18\u0E35\u0E0A\u0E33\u0E23\u0E30\u0E40\u0E07\u0E34\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E17\u0E14\u0E25\u0E2D\u0E07\u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19" }), [
                                                ['CARD', 'บัตรเครดิต / เดบิต'],
                                                ['PROMPTPAY', 'QR PromptPay'],
                                                ['WALLET', 'กระเป๋าเงินออนไลน์'],
                                            ].map(([method, label]) => (_jsxs("label", { className: "radio-row", children: [_jsx("input", { type: "radio", name: "demo-payment", value: method, checked: demoMethod === method, onChange: () => setDemoMethod(method) }), _jsx(Wallet, { size: 20 }), _jsxs("div", { children: [_jsxs("b", { children: [label, " (\u0E08\u0E33\u0E25\u0E2D\u0E07)"] }), _jsx("p", { children: "\u0E44\u0E21\u0E48\u0E21\u0E35\u0E01\u0E32\u0E23\u0E40\u0E23\u0E35\u0E22\u0E01\u0E40\u0E01\u0E47\u0E1A\u0E40\u0E07\u0E34\u0E19\u0E08\u0E23\u0E34\u0E07" })] })] }, method)))] })) : (_jsxs("label", { className: "radio-row", children: [_jsx("input", { type: "radio", checked: true, readOnly: true }), _jsx(Wallet, { size: 20 }), _jsxs("div", { children: [_jsx("b", { children: "Stripe (\u0E42\u0E2B\u0E21\u0E14\u0E17\u0E14\u0E2A\u0E2D\u0E1A)" }), _jsx("p", { children: "\u0E01\u0E23\u0E2D\u0E01\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E1C\u0E48\u0E32\u0E19\u0E2B\u0E19\u0E49\u0E32\u0E0A\u0E33\u0E23\u0E30\u0E40\u0E07\u0E34\u0E19 Stripe \u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19" })] })] })), s.demo ? (_jsxs("button", { className: "primary full", disabled: busy || !address || !currentSummary, onClick: demoPay, children: ["\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E0A\u0E33\u0E23\u0E30\u0E40\u0E07\u0E34\u0E19\u0E08\u0E33\u0E25\u0E2D\u0E07 ", money(currentSummary?.total)] })) : !payment ? (_jsx("button", { className: "primary full", disabled: !address || !summary, onClick: () => setPayment(true), children: "\u0E44\u0E1B\u0E0A\u0E33\u0E23\u0E30\u0E40\u0E07\u0E34\u0E19\u0E41\u0E1A\u0E1A\u0E17\u0E14\u0E2A\u0E2D\u0E1A" })) : (summary && (_jsx(TestPayment, { summary: summary, addressId: addressKey, onFinish: finish }))), _jsxs("p", { className: "safe-note", children: [_jsx(ShieldCheck, { size: 16 }), ' ', s.demo ? 'Demo ไม่ใช้ข้อมูลบัตรหรือเงินจริง' : 'ไม่บันทึกข้อมูลบัตรในเว็บไซต์'] })] })] })] }))] }));
}
