import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { ShoppingBag, Store as StoreIcon, Users, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useResource, useStore } from '../../store';
import { Heading, Load } from '../../ui';
import { Stats } from '../shared/Stats';
export function AdminDashboard() {
    const s = useStore(), r = useResource('/dashboard', 'dashboard');
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: "\u0E20\u0E32\u0E1E\u0E23\u0E27\u0E21\u0E23\u0E30\u0E1A\u0E1A" }), _jsx(Load, { ...r }), _jsx(Stats, { items: [
                    ['ผู้ใช้งาน', s.demo ? s.data.users.length : (r.data?.users?.total ?? '—'), Users],
                    [
                        'ร้านอาหาร',
                        s.demo ? s.data.restaurants.length : (r.data?.restaurants?.total ?? '—'),
                        StoreIcon,
                    ],
                    ['ออเดอร์', s.demo ? s.data.orders.length : (r.data?.orders?.total ?? '—'), ShoppingBag],
                ] }), _jsxs("section", { className: "panel action-list", children: [_jsxs(Link, { to: "/users", children: [_jsx(Users, {}), " \u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19"] }), _jsxs(Link, { to: "/approvals", children: [_jsx(StoreIcon, {}), " \u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34\u0E23\u0E49\u0E32\u0E19\u0E2D\u0E32\u0E2B\u0E32\u0E23"] }), _jsxs(Link, { to: "/platform", children: [_jsx(Wallet, {}), " \u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32\u0E04\u0E48\u0E32\u0E04\u0E2D\u0E21\u0E21\u0E34\u0E0A\u0E0A\u0E31\u0E19"] })] })] }));
}
