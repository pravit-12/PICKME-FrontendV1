import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { CalendarDays, Plus } from 'lucide-react';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { date } from '../../data';
import { errorText } from '../../services/api';
import { verifiedPrivateLists } from '../../services/features';
import { useList, useStore } from '../../store';
import { Empty, Field, Heading, Load, Modal, Status, formData } from '../../ui';
export function Reservations() {
    const s = useStore(), r = useList(verifiedPrivateLists() ? '/reservations' : null), rr = useList('/restaurants');
    const [params] = useSearchParams();
    const available = s.demo || verifiedPrivateLists();
    const [open, setOpen] = useState(available && params.has('restaurant')), [rest, setRest] = useState(Number(params.get('restaurant')) || 0), [busy, setBusy] = useState(false), [guest, setGuest] = useState(2);
    const restaurants = s.demo ? s.data.restaurants : rr.items.filter((x) => x.approve);
    const tables = useList(open && rest ? '/restaurants/' + rest + '/table' : null);
    const ts = s.demo
        ? [
            { id: 1, table_number: 'T01', capacity: 2, status: 'AVAILABLE' },
            { id: 2, table_number: 'T02', capacity: 4, status: 'AVAILABLE' },
            { id: 3, table_number: 'T03', capacity: 6, status: 'AVAILABLE' },
        ]
        : tables.items;
    const list = s.demo
        ? s.data.reservations
        : r.items.filter((x) => s.role === 'customer'
            ? x.user_id === s.user?.id
            : rr.items.some((z) => z.user_id === s.user?.id && x.rest_id === z.id));
    async function submit(e) {
        e.preventDefault();
        setBusy(true);
        const f = formData(e);
        const body = {
            rest_id: rest,
            table_id: Number(f.table_id),
            reservation_date: new Date(String(f.reservation_date)).toISOString(),
            guests: Number(f.guests),
            note: f.note,
        };
        try {
            if (!rest || !body.table_id || new Date(body.reservation_date).getTime() <= Date.now())
                throw new Error('โปรดเลือกร้าน โต๊ะ และเวลาในอนาคต');
            if (s.demo) {
                const table = ts.find((t) => t.id === body.table_id);
                if (s.data.reservations.some((x) => x.rest_id === rest &&
                    x.table_id === body.table_id &&
                    x.status === 'CONFIRMED' &&
                    Math.abs(new Date(x.reservation_date).getTime() - new Date(body.reservation_date).getTime()) < 3600000))
                    throw new Error('โต๊ะนี้มีรายการจองในช่วงเวลาเดียวกัน');
                s.setData((d) => ({
                    ...d,
                    reservations: [
                        {
                            ...body,
                            id: Date.now(),
                            status: 'CONFIRMED',
                            restaurant: restaurants.find((x) => x.id === rest),
                            table,
                        },
                        ...d.reservations,
                    ],
                }));
            }
            else
                await s.mutate('POST', '/reservations', body);
            setOpen(false);
            s.toast('จองโต๊ะสำเร็จ');
        }
        catch (e) {
            s.toast(errorText(e));
        }
        finally {
            setBusy(false);
        }
    }
    async function update(x, status) {
        try {
            if (s.demo)
                s.setData((d) => ({
                    ...d,
                    reservations: d.reservations.map((r) => (r.id === x.id ? { ...r, status } : r)),
                }));
            else if (s.role === 'customer')
                await s.mutate('DELETE', '/reservations/' + x.id);
            else
                await s.mutate('PUT', '/reservations/' + x.id + '/status', { status });
            s.toast('อัปเดตรายการจองแล้ว');
        }
        catch (e) {
            s.toast(errorText(e));
        }
    }
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: s.role === 'customer' ? 'จองโต๊ะ' : 'จัดการคิวและการจอง', subtitle: "\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E27\u0E31\u0E19 \u0E40\u0E27\u0E25\u0E32 \u0E41\u0E25\u0E30\u0E08\u0E33\u0E19\u0E27\u0E19\u0E17\u0E35\u0E48\u0E19\u0E31\u0E48\u0E07", children: s.role === 'customer' && (_jsxs("button", { className: "primary", disabled: !available, onClick: () => setOpen(true), children: [_jsx(Plus, { size: 18 }), " \u0E08\u0E2D\u0E07\u0E42\u0E15\u0E4A\u0E30\u0E43\u0E2B\u0E21\u0E48"] })) }), _jsx(Load, { ...r }), !available && (_jsx("div", { className: "notice", children: "\u0E23\u0E2D\u0E17\u0E35\u0E21 Backend \u0E22\u0E37\u0E19\u0E22\u0E31\u0E19 API \u0E01\u0E32\u0E23\u0E08\u0E2D\u0E07\u0E42\u0E15\u0E4A\u0E30\u0E41\u0E25\u0E30\u0E40\u0E08\u0E49\u0E32\u0E02\u0E2D\u0E07\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23 (\u0E14\u0E39 API-NOTES.md)" })), !list.length ? (_jsx(Empty, { title: "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E01\u0E32\u0E23\u0E08\u0E2D\u0E07", description: "\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E08\u0E2D\u0E07\u0E08\u0E30\u0E41\u0E2A\u0E14\u0E07\u0E43\u0E19\u0E2B\u0E19\u0E49\u0E32\u0E19\u0E35\u0E49" })) : (_jsx("div", { className: "list-stack", children: list.map((x) => (_jsxs("div", { className: "panel", children: [_jsxs("div", { className: "row-between", children: [_jsx("div", { className: "order-icon", children: _jsx(CalendarDays, {}) }), _jsxs("div", { className: "grow", children: [_jsx("h3", { children: x.restaurant?.rest_name || 'ร้านอาหาร' }), _jsxs("p", { children: [date(x.reservation_date), " \u00B7 ", x.guests, " \u0E04\u0E19 \u00B7 \u0E42\u0E15\u0E4A\u0E30", ' ', x.table?.table_number || x.table_id] }), _jsx("p", { children: x.note })] }), _jsx(Status, { value: x.status })] }), !['CANCELLED', 'COMPLETED', 'REJECTED', 'NO_SHOW'].includes(x.status) && (_jsxs("div", { className: "actions", children: [s.role === 'restaurant' && (_jsx("button", { className: "primary", onClick: () => update(x, 'COMPLETED'), children: "\u0E40\u0E0A\u0E47\u0E01\u0E2D\u0E34\u0E19 / \u0E08\u0E1A\u0E01\u0E32\u0E23\u0E08\u0E2D\u0E07" })), _jsx("button", { className: "secondary", onClick: () => {
                                        if (confirm('ยกเลิกรายการจอง?'))
                                            update(x, 'CANCELLED');
                                    }, children: "\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01" })] }))] }, x.id))) })), open && (_jsx(Modal, { title: "\u0E08\u0E2D\u0E07\u0E42\u0E15\u0E4A\u0E30\u0E2D\u0E32\u0E2B\u0E32\u0E23", onClose: () => setOpen(false), children: _jsxs("form", { className: "form", onSubmit: submit, children: [_jsx(Field, { label: "\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E23\u0E49\u0E32\u0E19\u0E2D\u0E32\u0E2B\u0E32\u0E23", children: _jsxs("select", { required: true, value: rest || '', onChange: (e) => setRest(Number(e.target.value)), children: [_jsx("option", { value: "", children: "\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E23\u0E49\u0E32\u0E19" }), restaurants.map((x) => (_jsx("option", { value: x.id, children: x.rest_name }, x.id)))] }) }), _jsx(Field, { label: "\u0E08\u0E33\u0E19\u0E27\u0E19\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32", children: _jsx("input", { name: "guests", type: "number", min: "1", max: "20", value: guest, onChange: (e) => setGuest(Number(e.target.value)), required: true }) }), _jsx(Load, { ...tables }), _jsx(Field, { label: "\u0E42\u0E15\u0E4A\u0E30", children: _jsxs("select", { required: true, name: "table_id", disabled: !rest, children: [_jsx("option", { value: "", children: "\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E42\u0E15\u0E4A\u0E30" }), ts
                                        .filter((t) => t.capacity >= guest && t.status === 'AVAILABLE')
                                        .map((t) => (_jsxs("option", { value: t.id, children: ["\u0E42\u0E15\u0E4A\u0E30 ", t.table_number || t.id, " \u00B7 ", t.capacity, " \u0E17\u0E35\u0E48\u0E19\u0E31\u0E48\u0E07"] }, t.id)))] }, rest + '-' + guest) }), _jsx(Field, { label: "\u0E27\u0E31\u0E19\u0E41\u0E25\u0E30\u0E40\u0E27\u0E25\u0E32", children: _jsx("input", { name: "reservation_date", type: "datetime-local", required: true }) }), _jsx(Field, { label: "\u0E2B\u0E21\u0E32\u0E22\u0E40\u0E2B\u0E15\u0E38", children: _jsx("textarea", { name: "note" }) }), _jsx("button", { className: "primary", disabled: busy, children: "\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E01\u0E32\u0E23\u0E08\u0E2D\u0E07" })] }) }))] }));
}
