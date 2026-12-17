import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { errorText } from '../../services/api';
import { useResource, useStore } from '../../store';
import { Field, formData, Heading, Load } from '../../ui';
export function Platform() {
    const s = useStore(), r = useResource('/platform-settings', 'settings');
    const [busy, setBusy] = useState(false);
    async function save(e) {
        e.preventDefault();
        setBusy(true);
        const commission = Number(formData(e).commission_percent);
        try {
            if (s.demo)
                s.setData((d) => ({ ...d, commission }));
            else
                await s.mutate('PUT', '/platform-settings', { commission_percent: commission });
            s.toast('บันทึกแล้ว');
        }
        catch (e) {
            s.toast(errorText(e));
        }
        finally {
            setBusy(false);
        }
    }
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: "\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32\u0E41\u0E1E\u0E25\u0E15\u0E1F\u0E2D\u0E23\u0E4C\u0E21" }), _jsx(Load, { ...r }), _jsx("section", { className: "panel", children: _jsxs("form", { className: "form", onSubmit: save, children: [_jsx(Field, { label: "\u0E04\u0E48\u0E32\u0E04\u0E2D\u0E21\u0E21\u0E34\u0E0A\u0E0A\u0E31\u0E19 (%)", children: _jsx("input", { type: "number", min: "0", max: "100", step: ".01", name: "commission_percent", defaultValue: s.demo ? s.data.commission : r.data?.commission_percent, required: true }) }), _jsx("button", { className: "primary", disabled: busy, children: "\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E01\u0E32\u0E23\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32" })] }, String(r.data?.commission_percent)) })] }));
}
