import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { money } from '../../data';
import { errorText } from '../../services/api';
import { useList, useStore } from '../../store';
import { Empty, Heading, Load, Media } from '../../ui';
export function Favorites() {
    const s = useStore(), r = useList('/favorites/menus', 'favorites');
    const list = s.demo
        ? s.data.menus.filter((m) => s.data.favorites.includes(m.id))
        : r.items.map((x) => x.menu_items || x.menu_item || x.menu || x);
    async function remove(x) {
        try {
            if (s.demo)
                s.setData((d) => ({ ...d, favorites: d.favorites.filter((i) => i !== x.id) }));
            else
                await s.mutate('POST', '/favorites/menus', { menu_id: x.id });
            s.toast('นำออกจากรายการโปรดแล้ว');
        }
        catch (e) {
            s.toast(errorText(e));
        }
    }
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: "\u0E40\u0E21\u0E19\u0E39\u0E42\u0E1B\u0E23\u0E14", back: true }), _jsx(Load, { ...r }), !list.length ? (_jsx(Empty, { title: "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E40\u0E21\u0E19\u0E39\u0E42\u0E1B\u0E23\u0E14", children: _jsx(Link, { className: "primary", to: "/restaurants", children: "\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E23\u0E49\u0E32\u0E19\u0E2D\u0E32\u0E2B\u0E32\u0E23" }) })) : (_jsx("div", { className: "menu-grid", children: list.map((x) => (_jsxs("div", { className: "menu-card", children: [_jsx(Media, { item: x }), _jsxs("div", { className: "menu-info", children: [_jsx("h3", { children: x.menu_name }), _jsx("b", { children: money(x.price) }), _jsxs("div", { className: "row-between", children: [_jsx(Link, { to: '/restaurants/' + x.rest_id, children: "\u0E14\u0E39\u0E40\u0E21\u0E19\u0E39" }), _jsx("button", { className: "icon-button", "aria-label": "\u0E19\u0E33\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23\u0E42\u0E1B\u0E23\u0E14", onClick: () => remove(x), children: _jsx(Heart, { fill: "#ee4b89" }) })] })] })] }, x.id))) }))] }));
}
