import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Bell, ChevronRight, Heart, LogOut, MapPin, Ticket, UserRound } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { errorText } from '../../services/api';
import { useStore } from '../../store';
import { Field, Heading, Modal, formData } from '../../ui';
export function Profile() {
    const s = useStore();
    const p = s.demo
        ? s.data.profile
        : {
            first_name: s.user?.firstname,
            last_name: s.user?.lastname,
            email: s.user?.email,
            phone: s.user?.phone,
            gender: s.user?.gender,
        };
    const [edit, setEdit] = useState(false), [busy, setBusy] = useState(false);
    async function save(e) {
        e.preventDefault();
        setBusy(true);
        const body = formData(e);
        try {
            if (s.demo)
                s.setData((d) => ({ ...d, profile: body }));
            else {
                await s.mutate('PUT', '/users/' + s.user?.id, body);
                const updated = {
                    ...s.user,
                    firstname: body.first_name,
                    lastname: body.last_name,
                    email: body.email,
                    phone: body.phone,
                    gender: body.gender,
                };
                s.setLogin(updated);
            }
            setEdit(false);
            s.toast('บันทึกโปรไฟล์แล้ว');
        }
        catch (e) {
            s.toast(errorText(e));
        }
        finally {
            setBusy(false);
        }
    }
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: "\u0E42\u0E1B\u0E23\u0E44\u0E1F\u0E25\u0E4C\u0E02\u0E2D\u0E07\u0E09\u0E31\u0E19" }), _jsxs("section", { className: "profile-banner", children: [_jsx("div", { className: "profile-avatar", children: _jsx(UserRound, { size: 36 }) }), _jsxs("div", { children: [_jsxs("h2", { children: [p.first_name, " ", p.last_name] }), _jsx("p", { children: p.email })] }), _jsx("button", { className: "secondary", onClick: () => setEdit(true), children: "\u0E41\u0E01\u0E49\u0E44\u0E02\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25" })] }), _jsxs("section", { className: "panel list-stack", children: [s.role === 'customer' && (_jsx(_Fragment, { children: [
                            ['/addresses', 'ที่อยู่จัดส่ง', MapPin],
                            ['/favorites', 'เมนูโปรด', Heart],
                            ['/coupons', 'คูปองของฉัน', Ticket],
                        ].map(([path, label, Icon]) => (_jsxs(Link, { className: "profile-link", to: path, children: [_jsx(Icon, { size: 20 }), label, _jsx(ChevronRight, { size: 18 })] }, path))) })), _jsxs(Link, { className: "profile-link", to: "/notifications", children: [_jsx(Bell, { size: 20 }), " \u0E01\u0E32\u0E23\u0E41\u0E08\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19", _jsx(ChevronRight, { size: 18 })] }), _jsxs(Link, { className: "profile-link", onClick: s.signOut, to: "/login", children: [_jsx(LogOut, { size: 20 }), " \u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E23\u0E30\u0E1A\u0E1A", _jsx(ChevronRight, { size: 18 })] })] }), edit && (_jsx(Modal, { title: "\u0E41\u0E01\u0E49\u0E44\u0E02\u0E42\u0E1B\u0E23\u0E44\u0E1F\u0E25\u0E4C", onClose: () => setEdit(false), children: _jsxs("form", { className: "form", onSubmit: save, children: [_jsx(Field, { label: "\u0E0A\u0E37\u0E48\u0E2D", children: _jsx("input", { required: true, name: "first_name", defaultValue: p.first_name }) }), _jsx(Field, { label: "\u0E19\u0E32\u0E21\u0E2A\u0E01\u0E38\u0E25", children: _jsx("input", { name: "last_name", defaultValue: p.last_name }) }), _jsx(Field, { label: "\u0E2D\u0E35\u0E40\u0E21\u0E25", children: _jsx("input", { required: true, type: "email", name: "email", defaultValue: p.email }) }), _jsx(Field, { label: "\u0E40\u0E1A\u0E2D\u0E23\u0E4C\u0E42\u0E17\u0E23", children: _jsx("input", { name: "phone", type: "tel", defaultValue: p.phone }) }), _jsx(Field, { label: "\u0E40\u0E1E\u0E28", children: _jsxs("select", { name: "gender", defaultValue: p.gender || 'OTHER', children: [_jsx("option", { value: "MALE", children: "\u0E0A\u0E32\u0E22" }), _jsx("option", { value: "FEMALE", children: "\u0E2B\u0E0D\u0E34\u0E07" }), _jsx("option", { value: "OTHER", children: "\u0E2D\u0E37\u0E48\u0E19 \u0E46" })] }) }), _jsx("button", { className: "primary", disabled: busy, children: "\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01" })] }) }))] }));
}
