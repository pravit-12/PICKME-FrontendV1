import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { errorText } from '../../services/api';
import { useList, useStore } from '../../store';
import { Heading, Load, Media } from '../../ui';
export function Approvals() {
    const s = useStore(), r = useList('/restaurants');
    const list = s.demo ? s.data.restaurants : r.items;
    async function approve(x) {
        try {
            if (s.demo)
                s.setData((d) => ({
                    ...d,
                    restaurants: d.restaurants.map((r) => r.id === x.id ? { ...r, approve: !r.approve } : r),
                }));
            else
                await s.mutate('PUT', '/restaurants/' + x.id + '/approve', { approve: !x.approve });
            s.toast('อัปเดตแล้ว');
        }
        catch (e) {
            s.toast(errorText(e));
        }
    }
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: "\u0E2D\u0E19\u0E38\u0E21\u0E31\u0E15\u0E34\u0E23\u0E49\u0E32\u0E19\u0E2D\u0E32\u0E2B\u0E32\u0E23" }), _jsx(Load, { ...r }), _jsx("div", { className: "list-stack", children: list.map((x) => (_jsxs("div", { className: "panel row-between", children: [_jsx(Media, { item: x }), _jsxs("div", { className: "grow", children: [_jsx("h3", { children: x.rest_name }), _jsx("p", { children: x.rest_address })] }), _jsx("button", { className: "secondary", onClick: () => approve(x), children: x.approve ? 'ถอนอนุมัติ' : 'อนุมัติ' })] }, x.id))) })] }));
}
