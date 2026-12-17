import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Bell, Check, Trash2 } from 'lucide-react';
import { date } from '../../data';
import { errorText } from '../../services/api';
import { useList, useStore } from '../../store';
import { Empty, Heading, Load } from '../../ui';
export function Notifications() {
    const s = useStore(), r = useList('/notification', 'notifications');
    const list = s.demo ? s.data.notifications : r.items;
    async function read(id) {
        try {
            if (s.demo)
                s.setData((d) => ({
                    ...d,
                    notifications: d.notifications.map((x) => !id || x.id === id ? { ...x, is_read: true } : x),
                }));
            else
                await s.mutate('PATCH', id ? '/notification/' + id + '/read' : '/notification/read-all');
        }
        catch (e) {
            s.toast(errorText(e));
        }
    }
    async function del(id) {
        try {
            if (s.demo)
                s.setData((d) => ({ ...d, notifications: d.notifications.filter((x) => x.id !== id) }));
            else
                await s.mutate('DELETE', '/notification/' + id);
        }
        catch (e) {
            s.toast(errorText(e));
        }
    }
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: "\u0E01\u0E32\u0E23\u0E41\u0E08\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19", children: _jsxs("button", { className: "secondary", onClick: () => read(), children: [_jsx(Check, { size: 16 }), " \u0E2D\u0E48\u0E32\u0E19\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14"] }) }), _jsx(Load, { ...r }), !list.length ? (_jsx(Empty, { title: "\u0E44\u0E21\u0E48\u0E21\u0E35\u0E01\u0E32\u0E23\u0E41\u0E08\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19" })) : (_jsx("div", { className: "list-stack", children: list.map((x) => (_jsxs("div", { className: 'panel notification-row ' + (!x.is_read ? 'unread' : ''), children: [_jsx(Bell, { className: "pink-icon" }), _jsxs("button", { className: "notification-content grow", onClick: () => read(x.id), children: [_jsx("h3", { children: x.title }), _jsx("p", { children: x.message }), _jsx("small", { children: date(x.created_at) })] }), _jsx("button", { className: "icon-button", onClick: () => del(x.id), "aria-label": "\u0E25\u0E1A\u0E01\u0E32\u0E23\u0E41\u0E08\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19", children: _jsx(Trash2, { size: 18 }) })] }, x.id))) }))] }));
}
