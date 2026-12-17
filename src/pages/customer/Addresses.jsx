import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { MapPin, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { errorText } from '../../services/api';
import { verifiedPrivateLists } from '../../services/features';
import { useList, useStore } from '../../store';
import { Empty, Field, Heading, Load, Modal, Status, formData } from '../../ui';
export function Addresses() {
    const s = useStore(), r = useList(verifiedPrivateLists() ? '/user/address' : null);
    const available = s.demo || verifiedPrivateLists();
    const addresses = s.demo
        ? s.data.addresses
        : r.items.filter((x) => Number(x.user_id) === s.user?.id);
    const [edit, setEdit] = useState(null), [busy, setBusy] = useState(false);
    async function save(e) {
        e.preventDefault();
        setBusy(true);
        const f = formData(e);
        const body = {
            ...f,
            latitude: f.latitude === '' ? undefined : Number(f.latitude),
            longitude: f.longitude === '' ? undefined : Number(f.longitude),
            is_default: f.is_default === 'on',
        };
        try {
            if (s.demo)
                s.setData((d) => ({
                    ...d,
                    addresses: [
                        ...d.addresses
                            .filter((x) => x.id !== edit?.id)
                            .map((x) => (body.is_default ? { ...x, is_default: false } : x)),
                        { ...body, id: edit?.id || Date.now() },
                    ],
                }));
            else
                await s.mutate(edit?.id ? 'PUT' : 'POST', '/user/address' + (edit?.id ? '/' + edit.id : ''), body);
            setEdit(null);
            s.toast('บันทึกที่อยู่แล้ว');
        }
        catch (err) {
            s.toast(errorText(err));
        }
        finally {
            setBusy(false);
        }
    }
    async function remove(id) {
        if (!confirm('ลบที่อยู่นี้?'))
            return;
        try {
            if (s.demo)
                s.setData((d) => ({ ...d, addresses: d.addresses.filter((x) => x.id !== id) }));
            else
                await s.mutate('DELETE', '/user/address/' + id);
            s.toast('ลบแล้ว');
        }
        catch (e) {
            s.toast(errorText(e));
        }
    }
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: "\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07", back: true, children: _jsxs("button", { className: "primary", disabled: !available, onClick: () => setEdit({}), children: [_jsx(Plus, { size: 18 }), " \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48"] }) }), _jsx(Load, { ...r }), !available && _jsx("div", { className: "notice", children: "\u0E23\u0E2D\u0E17\u0E35\u0E21 Backend \u0E22\u0E37\u0E19\u0E22\u0E31\u0E19 API \u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E2A\u0E48\u0E27\u0E19\u0E15\u0E31\u0E27 (\u0E14\u0E39 API-NOTES.md)" }), _jsx("div", { className: "list-stack", children: addresses.map((a) => (_jsxs("div", { className: "panel row-between", children: [_jsx(MapPin, { className: "pink-icon" }), _jsxs("div", { className: "grow", children: [_jsxs("h3", { children: [a.receiver_name, " ", a.is_default && _jsx(Status, { value: "\u0E04\u0E48\u0E32\u0E40\u0E23\u0E34\u0E48\u0E21\u0E15\u0E49\u0E19" })] }), _jsxs("p", { children: [a.phone, " \u00B7 ", a.address] })] }), _jsx("button", { className: "secondary", onClick: () => setEdit(a), children: "\u0E41\u0E01\u0E49\u0E44\u0E02" }), _jsx("button", { className: "icon-button", onClick: () => remove(a.id), "aria-label": "\u0E25\u0E1A\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48", children: _jsx(Trash2, { size: 18 }) })] }, a.id))) }), available && !addresses.length && _jsx(Empty, { title: "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48" }), edit && (_jsx(Modal, { title: edit.id ? 'แก้ไขที่อยู่' : 'เพิ่มที่อยู่', onClose: () => setEdit(null), children: _jsxs("form", { onSubmit: save, className: "form", children: [_jsx(Field, { label: "\u0E0A\u0E37\u0E48\u0E2D\u0E1C\u0E39\u0E49\u0E23\u0E31\u0E1A", children: _jsx("input", { required: true, name: "receiver_name", defaultValue: edit.receiver_name }) }), _jsx(Field, { label: "\u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E42\u0E17\u0E23\u0E28\u0E31\u0E1E\u0E17\u0E4C", children: _jsx("input", { required: true, name: "phone", type: "tel", defaultValue: edit.phone }) }), _jsx(Field, { label: "\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48", children: _jsx("textarea", { required: true, name: "address", defaultValue: edit.address }) }), _jsxs("div", { className: "form-grid", children: [_jsx(Field, { label: "\u0E25\u0E30\u0E15\u0E34\u0E08\u0E39\u0E14", children: _jsx("input", { name: "latitude", type: "number", step: "any", min: "-90", max: "90", defaultValue: edit.latitude }) }), _jsx(Field, { label: "\u0E25\u0E2D\u0E07\u0E08\u0E34\u0E08\u0E39\u0E14", children: _jsx("input", { name: "longitude", type: "number", step: "any", min: "-180", max: "180", defaultValue: edit.longitude }) })] }), _jsx("button", { type: "button", className: "secondary", onClick: (e) => {
                                const form = e.currentTarget.form;
                                if (!form || !navigator.geolocation)
                                    return;
                                s.toast('กำลังขอพิกัด…');
                                navigator.geolocation.getCurrentPosition((p) => {
                                    ;
                                    form.elements.namedItem('latitude').value = String(p.coords.latitude);
                                    form.elements.namedItem('longitude').value = String(p.coords.longitude);
                                }, () => s.toast('ไม่สามารถอ่านพิกัดได้'));
                            }, children: "\u0E43\u0E0A\u0E49\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07\u0E1B\u0E31\u0E08\u0E08\u0E38\u0E1A\u0E31\u0E19" }), _jsx(Field, { label: "\u0E2B\u0E21\u0E32\u0E22\u0E40\u0E2B\u0E15\u0E38", children: _jsx("input", { name: "note", defaultValue: edit.note }) }), _jsxs("label", { children: [_jsx("input", { type: "checkbox", name: "is_default", defaultChecked: edit.is_default }), ' ', "\u0E15\u0E31\u0E49\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E2B\u0E25\u0E31\u0E01"] }), _jsx("button", { className: "primary", disabled: busy, children: "\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48" })] }) }))] }));
}
