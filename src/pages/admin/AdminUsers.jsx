import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Search } from 'lucide-react';
import { useState } from 'react';
import { errorText } from '../../services/api';
import { verifiedPrivateLists } from '../../services/features';
import { useList, useStore } from '../../store';
import { Heading, Load } from '../../ui';
export function AdminUsers() {
    const s = useStore(), r = useList(verifiedPrivateLists() ? '/users' : null);
    const list = s.demo ? s.data.users : r.items;
    const [q, setQ] = useState('');
    async function toggle(x) {
        try {
            if (s.demo)
                s.setData((d) => ({
                    ...d,
                    users: d.users.map((u) => (u.id === x.id ? { ...u, user_status: !u.user_status } : u)),
                }));
            else
                await s.mutate('PATCH', '/change-status/' + x.id, { status: !x.user_status });
            s.toast('อัปเดตผู้ใช้แล้ว');
        }
        catch (e) {
            s.toast(errorText(e));
        }
    }
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: "\u0E08\u0E31\u0E14\u0E01\u0E32\u0E23\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19" }), _jsx(Load, { ...r }), !s.demo && !verifiedPrivateLists() && (_jsx("div", { className: "notice", children: "\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E2B\u0E49\u0E43\u0E0A\u0E49\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E17\u0E35\u0E21 Backend \u0E15\u0E23\u0E27\u0E08\u0E2A\u0E2D\u0E1A\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C Admin \u0E41\u0E25\u0E30\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E15\u0E2D\u0E1A\u0E01\u0E25\u0E31\u0E1A\u0E41\u0E25\u0E49\u0E27" })), _jsxs("div", { className: "searchbox", children: [_jsx(Search, {}), _jsx("input", { placeholder: "\u0E04\u0E49\u0E19\u0E2B\u0E32\u0E0A\u0E37\u0E48\u0E2D\u0E2B\u0E23\u0E37\u0E2D\u0E2D\u0E35\u0E40\u0E21\u0E25", value: q, onChange: (e) => setQ(e.target.value) })] }), _jsx("section", { className: "panel table-wrap", children: _jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "\u0E0A\u0E37\u0E48\u0E2D" }), _jsx("th", { children: "\u0E2D\u0E35\u0E40\u0E21\u0E25" }), _jsx("th", { children: "\u0E1A\u0E17\u0E1A\u0E32\u0E17" }), _jsx("th", { children: "\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E1A\u0E31\u0E0D\u0E0A\u0E35" })] }) }), _jsx("tbody", { children: list
                                .filter((x) => [x.first_name, x.last_name, x.email]
                                .join(' ')
                                .toLowerCase()
                                .includes(q.toLowerCase()))
                                .map((x) => (_jsxs("tr", { children: [_jsxs("td", { children: [x.first_name, " ", x.last_name] }), _jsx("td", { children: x.email }), _jsx("td", { children: x.role }), _jsx("td", { children: _jsx("button", { className: 'toggle ' + (x.user_status ? 'on' : ''), onClick: () => toggle(x), children: x.user_status ? 'เปิดใช้งาน' : 'ระงับ' }) })] }, x.id))) })] }) })] }));
}
