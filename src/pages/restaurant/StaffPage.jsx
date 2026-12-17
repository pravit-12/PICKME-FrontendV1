import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Edit3, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../../store';
import { Field, formData, Heading, Modal, Status } from '../../ui';
export function StaffPage() {
    const s = useStore();
    const [list, setList] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('delivery-demo-staff') ||
                '[{"id":1,"name":"พนักงานทดลอง","position":"รับออเดอร์","active":true}]');
        }
        catch {
            return [];
        }
    });
    const [edit, setEdit] = useState(null);
    function persist(next) {
        setList(next);
        localStorage.setItem('delivery-demo-staff', JSON.stringify(next));
    }
    function save(e) {
        e.preventDefault();
        const f = formData(e);
        persist([
            ...list.filter((x) => x.id !== edit?.id),
            { ...f, id: edit?.id || Date.now(), active: f.active === 'on' },
        ]);
        setEdit(null);
        s.toast('บันทึกพนักงานทดลองแล้ว');
    }
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: "\u0E1E\u0E19\u0E31\u0E01\u0E07\u0E32\u0E19\u0E23\u0E49\u0E32\u0E19", subtitle: "\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E1E\u0E19\u0E31\u0E01\u0E07\u0E32\u0E19", children: s.demo && (_jsxs("button", { className: "primary", onClick: () => setEdit({ active: true }), children: [_jsx(Plus, { size: 17 }), " \u0E40\u0E1E\u0E34\u0E48\u0E21\u0E1E\u0E19\u0E31\u0E01\u0E07\u0E32\u0E19"] })) }), !s.demo ? (_jsx("div", { className: "notice", children: "API \u0E02\u0E2D\u0E07\u0E17\u0E35\u0E21\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E23\u0E30\u0E1A\u0E1A\u0E1A\u0E31\u0E0D\u0E0A\u0E35\u0E1E\u0E19\u0E31\u0E01\u0E07\u0E32\u0E19\u0E41\u0E22\u0E01\u0E08\u0E32\u0E01\u0E1A\u0E31\u0E0D\u0E0A\u0E35\u0E40\u0E08\u0E49\u0E32\u0E02\u0E2D\u0E07\u0E23\u0E49\u0E32\u0E19 \u0E2B\u0E19\u0E49\u0E32\u0E19\u0E35\u0E49\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E2B\u0E49\u0E17\u0E14\u0E25\u0E2D\u0E07\u0E43\u0E19 Demo \u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19" })) : (_jsxs(_Fragment, { children: [_jsx("div", { className: "panel table-wrap", children: _jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "\u0E0A\u0E37\u0E48\u0E2D\u0E1E\u0E19\u0E31\u0E01\u0E07\u0E32\u0E19" }), _jsx("th", { children: "\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07" }), _jsx("th", { children: "\u0E2A\u0E16\u0E32\u0E19\u0E30" }), _jsx("th", { children: "\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23" })] }) }), _jsx("tbody", { children: list.map((x) => (_jsxs("tr", { children: [_jsx("td", { children: x.name }), _jsx("td", { children: x.position }), _jsx("td", { children: _jsx(Status, { value: x.active ? 'ONLINE' : 'OFFLINE' }) }), _jsx("td", { children: _jsxs("div", { className: "actions", children: [_jsx("button", { className: "icon-button", "aria-label": "\u0E41\u0E01\u0E49\u0E44\u0E02", onClick: () => setEdit(x), children: _jsx(Edit3, { size: 17 }) }), _jsx("button", { className: "icon-button", "aria-label": "\u0E25\u0E1A", onClick: () => {
                                                                if (confirm('ลบพนักงานทดลอง?'))
                                                                    persist(list.filter((y) => y.id !== x.id));
                                                            }, children: _jsx(Trash2, { size: 17 }) })] }) })] }, x.id))) })] }) }), edit && (_jsx(Modal, { title: "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E1E\u0E19\u0E31\u0E01\u0E07\u0E32\u0E19\u0E17\u0E14\u0E25\u0E2D\u0E07", onClose: () => setEdit(null), children: _jsxs("form", { className: "form", onSubmit: save, children: [_jsx(Field, { label: "\u0E0A\u0E37\u0E48\u0E2D", children: _jsx("input", { name: "name", required: true, defaultValue: edit.name }) }), _jsx(Field, { label: "\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07", children: _jsxs("select", { name: "position", defaultValue: edit.position || 'รับออเดอร์', children: [_jsx("option", { children: "\u0E23\u0E31\u0E1A\u0E2D\u0E2D\u0E40\u0E14\u0E2D\u0E23\u0E4C" }), _jsx("option", { children: "\u0E04\u0E23\u0E31\u0E27" }), _jsx("option", { children: "\u0E41\u0E04\u0E0A\u0E40\u0E0A\u0E35\u0E22\u0E23\u0E4C" })] }) }), _jsxs("label", { children: [_jsx("input", { type: "checkbox", name: "active", defaultChecked: edit.active }), " \u0E40\u0E1B\u0E34\u0E14\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19"] }), _jsx("button", { className: "primary", children: "\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01" })] }) }))] }))] }));
}
