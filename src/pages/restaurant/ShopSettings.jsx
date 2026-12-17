import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { errorText } from '../../services/api';
import { useStore } from '../../store';
import { Empty, Field, formData, Heading, Load } from '../../ui';
import { useRestaurant } from './useRestaurant';
export function ShopSettings() {
    const s = useStore(), r = useRestaurant(), x = r.restaurant;
    const [busy, setBusy] = useState(false);
    async function save(e) {
        e.preventDefault();
        setBusy(true);
        const f = formData(e);
        try {
            if (s.demo)
                s.setData((d) => ({
                    ...d,
                    restaurants: d.restaurants.map((r) => r.id === x?.id
                        ? {
                            ...r,
                            rest_name: f.name,
                            rest_description: f.description,
                            rest_address: f.address,
                            open_time: f.open,
                            close_time: f.close,
                        }
                        : r),
                }));
            else if (x)
                await s.mutate('PUT', '/restaurants/' + x.id, {
                    ...f,
                    latitude: Number(f.latitude),
                    longitude: Number(f.longitude),
                });
            s.toast('บันทึกข้อมูลร้านแล้ว');
        }
        catch (e) {
            s.toast(errorText(e));
        }
        finally {
            setBusy(false);
        }
    }
    async function toggle() {
        try {
            if (s.demo)
                s.setData((d) => ({
                    ...d,
                    restaurants: d.restaurants.map((r) => r.id === x?.id ? { ...r, is_open: !r.is_open } : r),
                }));
            else
                await s.mutate('PUT', '/restaurants/' + x?.id + '/status', {
                    status: x?.rest_status === 'OPEN' ? 'CLOSED' : 'OPEN',
                });
            s.toast('อัปเดตสถานะร้านแล้ว');
        }
        catch (e) {
            s.toast(errorText(e));
        }
    }
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: "\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32\u0E23\u0E49\u0E32\u0E19\u0E2D\u0E32\u0E2B\u0E32\u0E23" }), _jsx(Load, { ...r }), x ? (_jsxs("section", { className: "panel", children: [_jsxs("div", { className: "row-between", children: [_jsx("h2", { children: x.rest_name }), _jsx("button", { className: "secondary", onClick: toggle, children: x.is_open ? 'ปิดร้าน' : 'เปิดร้าน' })] }), _jsxs("form", { className: "form", onSubmit: save, children: [_jsx(Field, { label: "\u0E0A\u0E37\u0E48\u0E2D\u0E23\u0E49\u0E32\u0E19", children: _jsx("input", { name: "name", defaultValue: x.rest_name, required: true }) }), _jsx(Field, { label: "\u0E04\u0E33\u0E2D\u0E18\u0E34\u0E1A\u0E32\u0E22", children: _jsx("textarea", { name: "description", defaultValue: x.rest_description }) }), _jsx(Field, { label: "\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48", children: _jsx("textarea", { name: "address", defaultValue: x.rest_address }) }), _jsxs("div", { className: "form-grid", children: [_jsx(Field, { label: "\u0E40\u0E27\u0E25\u0E32\u0E40\u0E1B\u0E34\u0E14", children: _jsx("input", { type: "time", name: "open", defaultValue: x.open_time, required: true }) }), _jsx(Field, { label: "\u0E40\u0E27\u0E25\u0E32\u0E1B\u0E34\u0E14", children: _jsx("input", { type: "time", name: "close", defaultValue: x.close_time, required: true }) })] }), !s.demo && (_jsxs("div", { className: "form-grid", children: [_jsx(Field, { label: "\u0E25\u0E30\u0E15\u0E34\u0E08\u0E39\u0E14", children: _jsx("input", { type: "number", step: "any", name: "latitude", defaultValue: x.latitude, required: true }) }), _jsx(Field, { label: "\u0E25\u0E2D\u0E07\u0E08\u0E34\u0E08\u0E39\u0E14", children: _jsx("input", { type: "number", step: "any", name: "longitude", defaultValue: x.longitude, required: true }) })] })), _jsx("button", { className: "primary", disabled: busy, children: "\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E23\u0E49\u0E32\u0E19" })] }, x.id)] })) : (!r.loading && _jsx(Empty, { title: "\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E23\u0E49\u0E32\u0E19\u0E02\u0E2D\u0E07\u0E1A\u0E31\u0E0D\u0E0A\u0E35\u0E19\u0E35\u0E49" }))] }));
}
