import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Camera, MapPin, Navigation, Phone, Store as StoreIcon } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useResource, useStore } from '../../store';
import { Empty, Field, Heading, Load, MoneyLine, Section, Status } from '../../ui';
export function RiderDetail() {
    const s = useStore(), nav = useNavigate(), { id } = useParams();
    const isJob = window.location.pathname.startsWith('/job/');
    const d = s.demo ? s.data.deliveries.find((x) => x.id === Number(id)) : null;
    const o = s.demo ? s.data.orders.find((o) => o.id === (isJob ? Number(id) : d?.order_id)) : null;
    const remote = useResource(!isJob ? '/deliveries/' + id : null, 'delivery');
    const [proof, setProof] = useState(''), [busy, setBusy] = useState(false);
    function accept() {
        if (!o || busy || o.order_status !== 'Ready')
            return;
        setBusy(true);
        const did = Date.now();
        s.setData((prev) => ({
            ...prev,
            deliveries: [
                { id: did, order_id: o.id, delivery_status: 'ASSIGNED', fee: o.delivery_fee || 25 },
                ...prev.deliveries,
            ],
            orders: prev.orders.map((x) => (x.id === o.id ? { ...x, order_status: 'Delivering' } : x)),
        }));
        setBusy(false);
        nav('/delivery/' + did);
    }
    async function update(status) {
        if (!d || !o || busy)
            return;
        setBusy(true);
        s.setData((prev) => ({
            ...prev,
            deliveries: prev.deliveries.map((x) => x.id === d.id ? { ...x, delivery_status: status, proof: !!proof } : x),
            orders: prev.orders.map((x) => x.id === o.id
                ? {
                    ...x,
                    order_status: status === 'DELIVERED'
                        ? 'Completed'
                        : status === 'CANCELLED'
                            ? 'Ready'
                            : 'Delivering',
                }
                : x),
        }));
        setBusy(false);
        s.toast('อัปเดตสถานะจัดส่งแล้ว');
    }
    const dd = s.demo ? d : remote.data;
    const oo = s.demo ? o : dd?.order;
    return (_jsxs(_Fragment, { children: [_jsx(Heading, { title: oo ? 'รายละเอียดงาน #' + oo.order_number : 'รายละเอียดงาน', back: true }), _jsx(Load, { ...remote }), oo ? (_jsxs("div", { className: "split", children: [_jsxs("div", { className: "list-stack", children: [_jsxs("section", { className: "panel", children: [_jsxs("div", { className: "row-between", children: [_jsx("h2", { children: "\u0E23\u0E49\u0E32\u0E19\u0E2D\u0E32\u0E2B\u0E32\u0E23" }), _jsx(Status, { value: dd?.delivery_status || 'งานใหม่' })] }), _jsx("h3", { children: oo.restaurant?.rest_name }), _jsx("p", { children: oo.restaurant?.rest_address }), _jsx("h2", { children: "\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32" }), _jsx("p", { children: oo.address?.receiver_name }), _jsxs("p", { children: [_jsx(MapPin, { size: 17 }), " ", oo.address?.address] }), oo.address?.phone && (_jsxs("a", { className: "secondary", href: 'tel:' + oo.address.phone, children: [_jsx(Phone, { size: 16 }), " \u0E42\u0E17\u0E23\u0E2B\u0E32\u0E25\u0E39\u0E01\u0E04\u0E49\u0E32"] }))] }), _jsxs("section", { className: "panel", children: [_jsx(Section, { title: "\u0E2D\u0E32\u0E2B\u0E32\u0E23\u0E17\u0E35\u0E48\u0E15\u0E49\u0E2D\u0E07\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07" }), (oo.menu_items || []).map((x, i) => (_jsx(MoneyLine, { label: x.quantity + ' × ' + (x.menu_items?.menu_name || 'อาหาร'), value: Number(x.price) * x.quantity }, i)))] }), _jsxs("section", { className: "panel", children: [_jsx("h2", { children: "\u0E40\u0E2A\u0E49\u0E19\u0E17\u0E32\u0E07\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07" }), s.demo && (_jsxs("div", { className: "map-schematic", children: [_jsx("div", { className: "map-road a" }), _jsx("div", { className: "map-road b" }), _jsx("div", { className: "map-road c" }), _jsxs("span", { className: "map-pin start", children: [_jsx(StoreIcon, {}), " \u0E23\u0E49\u0E32\u0E19"] }), _jsxs("span", { className: "map-pin end", children: [_jsx(MapPin, {}), " \u0E25\u0E39\u0E01\u0E04\u0E49\u0E32"] }), _jsx("div", { className: "map-route" }), _jsx("small", { children: "\u0E20\u0E32\u0E1E\u0E08\u0E33\u0E25\u0E2D\u0E07\u0E40\u0E2A\u0E49\u0E19\u0E17\u0E32\u0E07 \u0E44\u0E21\u0E48\u0E43\u0E0A\u0E48\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E08\u0E23\u0E34\u0E07" })] })), !s.demo && oo.address?.latitude != null && oo.address?.longitude != null && (_jsxs("a", { className: "secondary", target: "_blank", rel: "noreferrer", href: 'https://www.google.com/maps/dir/?api=1&destination=' +
                                            encodeURIComponent(oo.address.latitude + ',' + oo.address.longitude), children: [_jsx(Navigation, { size: 18 }), " \u0E40\u0E1B\u0E34\u0E14\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E19\u0E33\u0E17\u0E32\u0E07"] }))] })] }), _jsxs("section", { className: "panel summary", children: [_jsx(Section, { title: "\u0E02\u0E31\u0E49\u0E19\u0E15\u0E2D\u0E19\u0E01\u0E32\u0E23\u0E08\u0E31\u0E14\u0E2A\u0E48\u0E07" }), ['ASSIGNED', 'PICKED_UP', 'DELIVERED'].map((t, i) => (_jsxs("div", { className: 'timeline-item ' +
                                    (['ASSIGNED', 'PICKED_UP', 'DELIVERED'].indexOf(dd?.delivery_status) >= i
                                        ? 'done'
                                        : ''), children: [_jsx("span", { children: i + 1 }), _jsx("b", { children: ['รับงาน', 'รับอาหารจากร้าน', 'ส่งอาหารถึงลูกค้า'][i] })] }, t))), s.demo ? (isJob ? (_jsx("button", { className: "primary full", disabled: busy || !s.data.riderOnline, onClick: accept, children: "\u0E23\u0E31\u0E1A\u0E07\u0E32\u0E19\u0E19\u0E35\u0E49" })) : dd?.delivery_status === 'ASSIGNED' ? (_jsxs(_Fragment, { children: [_jsx("button", { className: "primary full", onClick: () => update('PICKED_UP'), children: "\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E23\u0E31\u0E1A\u0E2D\u0E32\u0E2B\u0E32\u0E23" }), _jsx("button", { className: "secondary full", onClick: () => update('CANCELLED'), children: "\u0E04\u0E37\u0E19\u0E07\u0E32\u0E19" })] })) : dd?.delivery_status === 'PICKED_UP' ? (_jsxs(_Fragment, { children: [_jsx(Field, { label: "\u0E41\u0E19\u0E1A\u0E20\u0E32\u0E1E\u0E2B\u0E25\u0E31\u0E01\u0E10\u0E32\u0E19 (\u0E17\u0E14\u0E25\u0E2D\u0E07)", children: _jsx("input", { type: "file", accept: "image/*", onChange: (e) => {
                                                const f = e.target.files?.[0];
                                                setProof(f?.name || '');
                                            } }) }), proof && (_jsxs("p", { children: [_jsx(Camera, { size: 16 }), " ", proof] })), _jsx("button", { className: "primary full", onClick: () => update('DELIVERED'), children: "\u0E2A\u0E48\u0E07\u0E2D\u0E32\u0E2B\u0E32\u0E23\u0E2A\u0E33\u0E40\u0E23\u0E47\u0E08" })] })) : (_jsx(Status, { value: dd?.delivery_status }))) : (_jsx("div", { className: "notice", children: "\u0E01\u0E32\u0E23\u0E40\u0E1B\u0E25\u0E35\u0E48\u0E22\u0E19\u0E2A\u0E16\u0E32\u0E19\u0E30\u0E41\u0E25\u0E30\u0E2D\u0E31\u0E1B\u0E42\u0E2B\u0E25\u0E14\u0E2B\u0E25\u0E31\u0E01\u0E10\u0E32\u0E19\u0E08\u0E23\u0E34\u0E07\u0E23\u0E2D\u0E17\u0E35\u0E21 API \u0E1B\u0E23\u0E31\u0E1A\u0E40\u0E2A\u0E49\u0E19\u0E17\u0E32\u0E07\u0E41\u0E25\u0E30\u0E2A\u0E34\u0E17\u0E18\u0E34\u0E4C" }))] })] })) : (!remote.loading && _jsx(Empty, { title: "\u0E44\u0E21\u0E48\u0E1E\u0E1A\u0E07\u0E32\u0E19" }))] }));
}
