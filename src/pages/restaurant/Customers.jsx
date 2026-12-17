import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { money } from '../../data';
import { useList, useStore } from '../../store';
import { Heading, Load } from '../../ui';
export function RestaurantCustomers() {
    const s = useStore(), r = useList('/restaurant/orders', 'orders');
    const orders = s.demo ? s.data.orders.filter((o) => o.rest_id === 1) : r.items;
    const customers = Object.values(orders.reduce((out, o) => {
        const user = o.orderedBy || o.address;
        if (!user)
            return out;
        const key = String(user.id || user.phone || user.receiver_name);
        if (!out[key])
            out[key] = {
                name: user.receiver_name || [user.first_name, user.last_name].filter(Boolean).join(' '),
                count: 0,
                spent: 0,
            };
        out[key].count++;
        if (o.order_status === 'Completed')
            out[key].spent += Number(o.total);
        return out;
    }, {}));
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: "\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32\u0E02\u0E2D\u0E07\u0E23\u0E49\u0E32\u0E19", subtitle: "\u0E2A\u0E23\u0E38\u0E1B\u0E08\u0E32\u0E01\u0E04\u0E33\u0E2A\u0E31\u0E48\u0E07\u0E0B\u0E37\u0E49\u0E2D\u0E02\u0E2D\u0E07\u0E23\u0E49\u0E32\u0E19\u0E40\u0E17\u0E48\u0E32\u0E19\u0E31\u0E49\u0E19" }), _jsx(Load, { ...r }), _jsxs("div", { className: "panel table-wrap", children: [_jsxs("table", { children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { children: "\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32" }), _jsx("th", { children: "\u0E08\u0E33\u0E19\u0E27\u0E19\u0E2D\u0E2D\u0E40\u0E14\u0E2D\u0E23\u0E4C" }), _jsx("th", { children: "\u0E22\u0E2D\u0E14\u0E0B\u0E37\u0E49\u0E2D\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08" })] }) }), _jsx("tbody", { children: customers.map((x, i) => (_jsxs("tr", { children: [_jsx("td", { children: x.name }), _jsx("td", { children: x.count }), _jsx("td", { children: money(x.spent) })] }, i))) })] }), !customers.length && _jsx("p", { children: "\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E23\u0E32\u0E22\u0E01\u0E32\u0E23" })] })] }));
}
