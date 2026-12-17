import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useRef, useState } from 'react';
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Home, Store as StoreIcon, Bike, LayoutDashboard, Utensils, ClipboardList, CalendarDays, Wallet, Settings, LogOut, Menu as MenuIcon, Bell, ShoppingBag, UserRound, Heart, Ticket, Users, ChevronDown, ChevronRight, Clock3 as ClockIcon, MapPin, ShieldCheck, X, } from 'lucide-react';
import { Store, useStore } from './store';
import { roles } from './data';
import { login, request, errorText } from './services/api';
import { exchangeGoogleCredential } from './services/google';
import { saveSession } from './services/session';
import { GoogleSignIn } from './components/GoogleSignIn';
import { CustomerHome, RestaurantDetail, CartPage, Checkout, Addresses, OrdersPage, OrderDetail, useCart, } from './Customer';
import { Reservations, Favorites, Coupons, Notifications, Profile } from './More';
import { RestaurantDashboard, MenuManage, PromotionsManage, Sales, ShopSettings, RiderJobs, RiderDetail, Earnings, AdminDashboard, AdminUsers, Approvals, Platform, QueuePage, RestaurantCustomers, StaffPage, } from './Workspace';
import { Field, formData } from './ui';
import { APP_NAME, Brand, FullLogo } from './Brand';
const navs = {
    customer: [
        { path: '/', label: 'หน้าหลัก', icon: Home },
        { path: '/restaurants', label: 'ร้านอาหาร', icon: StoreIcon },
        { path: '/cart', label: 'ตะกร้า', icon: ShoppingBag },
        { path: '/orders', label: 'คำสั่งซื้อ', icon: ClipboardList },
        { path: '/reservations', label: 'จองโต๊ะ', icon: CalendarDays },
        { path: '/favorites', label: 'เมนูโปรด', icon: Heart },
        { path: '/coupons', label: 'คูปอง', icon: Ticket },
        { path: '/addresses', label: 'ที่อยู่จัดส่ง', icon: MapPin },
        { path: '/profile', label: 'โปรไฟล์', icon: UserRound },
    ],
    restaurant: [
        { path: '/', label: 'หน้าหลัก', icon: LayoutDashboard },
        { path: '/orders', label: 'ออเดอร์', icon: ClipboardList },
        { path: '/queue', label: 'จัดการคิวรับอาหาร', icon: ClockIcon },
        { path: '/reservations', label: 'จองโต๊ะ', icon: CalendarDays },
        { path: '/menus', label: 'จัดการเมนู', icon: Utensils },
        { path: '/promotions', label: 'โปรโมชัน', icon: Ticket },
        { path: '/reports', label: 'รายงานยอดขาย', icon: Wallet },
        { path: '/customers', label: 'ลูกค้าของร้าน', icon: Users },
        { path: '/staff', label: 'พนักงาน', icon: UserRound },
        { path: '/settings', label: 'ตั้งค่าร้าน', icon: Settings },
        { path: '/profile', label: 'โปรไฟล์', icon: UserRound },
    ],
    rider: [
        { path: '/', label: 'งานจัดส่ง', icon: Bike },
        { path: '/earnings', label: 'รายได้ / ประวัติ', icon: Wallet },
        { path: '/notifications', label: 'แจ้งเตือน', icon: Bell },
        { path: '/profile', label: 'โปรไฟล์', icon: UserRound },
    ],
    admin: [
        { path: '/', label: 'ภาพรวมระบบ', icon: LayoutDashboard },
        { path: '/users', label: 'ผู้ใช้งาน', icon: Users },
        { path: '/approvals', label: 'อนุมัติร้านอาหาร', icon: StoreIcon },
        { path: '/platform', label: 'ตั้งค่าระบบ', icon: Settings },
        { path: '/profile', label: 'โปรไฟล์', icon: UserRound },
    ],
};
function CartBadge() {
    const c = useCart();
    return (_jsxs(Link, { className: "top-icon", "aria-label": "\u0E15\u0E30\u0E01\u0E23\u0E49\u0E32\u0E2D\u0E32\u0E2B\u0E32\u0E23", to: "/cart", children: [_jsx(ShoppingBag, { size: 21 }), c.items.length > 0 && (_jsx("span", { className: "count", children: c.items.reduce((n, x) => n + x.quantity, 0) }))] }));
}
function Shell() {
    const s = useStore(), nav = useNavigate(), loc = useLocation();
    const [opened, setOpened] = useState(false);
    const list = navs[s.role];
    const title = list.find((x) => x.path === loc.pathname)?.label || 'รายละเอียด';
    return (_jsxs("div", { className: "shell", children: [_jsxs("aside", { className: 'sidebar ' + (opened ? 'show' : ''), children: [_jsxs("div", { className: "sidebar-top", children: [_jsx(Brand, {}), _jsx("button", { className: "icon-button mobile-only", onClick: () => setOpened(false), "aria-label": "\u0E1B\u0E34\u0E14\u0E40\u0E21\u0E19\u0E39", children: _jsx(X, {}) })] }), _jsxs("div", { className: "role-box", children: [_jsx("small", { children: s.demo ? 'ทดลองใช้งานในบทบาท' : 'บัญชีของคุณ' }), s.demo ? (_jsx("select", { value: s.role, onChange: (e) => {
                                    s.switchRole(e.target.value);
                                    nav('/');
                                    setOpened(false);
                                }, "aria-label": "\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E1A\u0E17\u0E1A\u0E32\u0E17\u0E17\u0E14\u0E25\u0E2D\u0E07", children: Object.entries(roles).map(([k, v]) => (_jsx("option", { value: k, children: v }, k))) })) : (_jsx("b", { children: roles[s.role] }))] }), _jsx("nav", { children: list.map((x) => (_jsxs(NavLink, { end: x.path === '/', to: x.path, onClick: () => setOpened(false), children: [_jsx(x.icon, { size: 20 }), _jsx("span", { children: x.label })] }, x.path))) }), _jsx("div", { className: "sidebar-bottom", children: s.demo ? (_jsxs("div", { className: "demo-card", children: [_jsx(ShieldCheck, { size: 22 }), _jsx("b", { children: "\u0E42\u0E2B\u0E21\u0E14\u0E17\u0E14\u0E25\u0E2D\u0E07" }), _jsx("small", { children: "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E08\u0E33\u0E25\u0E2D\u0E07 \u00B7 \u0E44\u0E21\u0E48\u0E15\u0E31\u0E14\u0E40\u0E07\u0E34\u0E19\u0E08\u0E23\u0E34\u0E07" }), _jsx(Link, { to: "/login", className: "secondary", children: "\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A\u0E08\u0E23\u0E34\u0E07" })] })) : (_jsxs("button", { className: "secondary full", onClick: () => {
                                s.signOut();
                                nav('/login');
                            }, children: [_jsx(LogOut, { size: 18 }), " \u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E23\u0E30\u0E1A\u0E1A"] })) })] }), opened && _jsx("div", { className: "mobile-shade", onClick: () => setOpened(false) }), _jsxs("main", { children: [_jsxs("header", { className: "topbar", children: [_jsx("button", { className: "icon-button mobile-only", onClick: () => setOpened(true), "aria-label": "\u0E40\u0E1B\u0E34\u0E14\u0E40\u0E21\u0E19\u0E39", children: _jsx(MenuIcon, {}) }), _jsx("div", { className: "mobile-brand", children: _jsx(Brand, { compact: true }) }), _jsxs("div", { className: "breadcrumb", children: [roles[s.role], " ", _jsx(ChevronRight, { size: 15 }), " ", _jsx("b", { children: title })] }), _jsxs("div", { className: "top-actions", children: [s.demo && _jsx("span", { className: "demo-pill", children: "DEMO" }), s.role === 'customer' && _jsx(CartBadge, {}), _jsx(Link, { className: "top-icon", "aria-label": "\u0E01\u0E32\u0E23\u0E41\u0E08\u0E49\u0E07\u0E40\u0E15\u0E37\u0E2D\u0E19", to: "/notifications", children: _jsx(Bell, { size: 21 }) }), _jsxs(Link, { className: "user-chip", to: "/profile", children: [_jsx("div", { className: "avatar", children: _jsx(UserRound, { size: 21 }) }), _jsxs("div", { children: [_jsx("b", { children: s.user?.firstname || roles[s.role] + 'ทดลอง' }), _jsx("small", { children: roles[s.role] })] }), _jsx(ChevronDown, { size: 15 })] })] })] }), _jsx("div", { className: "content", children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: s.role === 'customer' ? (_jsx(CustomerHome, {})) : s.role === 'restaurant' ? (_jsx(RestaurantDashboard, {})) : s.role === 'rider' ? (_jsx(RiderJobs, {})) : (_jsx(AdminDashboard, {})) }), _jsx(Route, { path: "/profile", element: _jsx(Profile, {}) }), _jsx(Route, { path: "/notifications", element: _jsx(Notifications, {}) }), s.role === 'customer' && (_jsxs(_Fragment, { children: [_jsx(Route, { path: "/restaurants", element: _jsx(CustomerHome, {}) }), _jsx(Route, { path: "/restaurants/:id", element: _jsx(RestaurantDetail, {}) }), _jsx(Route, { path: "/cart", element: _jsx(CartPage, {}) }), _jsx(Route, { path: "/checkout", element: _jsx(Checkout, {}) }), _jsx(Route, { path: "/addresses", element: _jsx(Addresses, {}) }), _jsx(Route, { path: "/favorites", element: _jsx(Favorites, {}) }), _jsx(Route, { path: "/coupons", element: _jsx(Coupons, {}) })] })), (s.role === 'customer' || s.role === 'restaurant') && (_jsxs(_Fragment, { children: [_jsx(Route, { path: "/orders", element: _jsx(OrdersPage, {}) }), _jsx(Route, { path: "/orders/:id", element: _jsx(OrderDetail, {}) }), _jsx(Route, { path: "/reservations", element: _jsx(Reservations, {}) })] })), s.role === 'restaurant' && (_jsxs(_Fragment, { children: [_jsx(Route, { path: "/queue", element: _jsx(QueuePage, {}) }), _jsx(Route, { path: "/customers", element: _jsx(RestaurantCustomers, {}) }), _jsx(Route, { path: "/staff", element: _jsx(StaffPage, {}) }), _jsx(Route, { path: "/menus", element: _jsx(MenuManage, {}) }), _jsx(Route, { path: "/promotions", element: _jsx(PromotionsManage, {}) }), _jsx(Route, { path: "/reports", element: _jsx(Sales, {}) }), _jsx(Route, { path: "/settings", element: _jsx(ShopSettings, {}) })] })), s.role === 'rider' && (_jsxs(_Fragment, { children: [_jsx(Route, { path: "/job/:id", element: _jsx(RiderDetail, {}) }), _jsx(Route, { path: "/delivery/:id", element: _jsx(RiderDetail, {}) }), _jsx(Route, { path: "/earnings", element: _jsx(Earnings, {}) })] })), s.role === 'admin' && (_jsxs(_Fragment, { children: [_jsx(Route, { path: "/users", element: _jsx(AdminUsers, {}) }), _jsx(Route, { path: "/approvals", element: _jsx(Approvals, {}) }), _jsx(Route, { path: "/platform", element: _jsx(Platform, {}) })] })), _jsx(Route, { path: "*", element: _jsx(Navigate, { to: "/", replace: true }) })] }, s.role) })] }), _jsx("nav", { className: "bottom-nav", children: (s.role === 'customer'
                    ? [list[0], list[1], list[2], list[3], list[8]]
                    : s.role === 'restaurant'
                        ? [list[0], list[1], list[2], list[4], list[list.length - 1]]
                        : list.slice(0, 5)).map((x) => (_jsxs(NavLink, { end: x.path === '/', to: x.path, children: [_jsx(x.icon, { size: 21 }), _jsx("span", { children: x.label })] }, x.path))) })] }));
}
function Auth() {
    const s = useStore(), navigate = useNavigate();
    const [mode, setMode] = useState('login'), [busy, setBusy] = useState(false), [err, setErr] = useState(''), [email, setEmail] = useState('');
    const authBusy = useRef(false);
    async function googleSignIn(credential, challengeId, signal) {
        if (authBusy.current)
            throw new Error('กำลังเข้าสู่ระบบ กรุณาลองใหม่');
        authBusy.current = true;
        setBusy(true);
        setErr('');
        try {
            const response = await exchangeGoogleCredential(credential, challengeId, signal);
            if (signal.aborted)
                return;
            const user = saveSession(response.token, response.payload);
            s.setLogin(user);
            navigate('/');
        }
        finally {
            authBusy.current = false;
            setBusy(false);
        }
    }
    async function submit(e) {
        e.preventDefault();
        if (authBusy.current)
            return;
        authBusy.current = true;
        setBusy(true);
        setErr('');
        const f = formData(e);
        try {
            if (mode === 'login') {
                const user = await login(String(f.identifier), String(f.password));
                s.setLogin(user);
                navigate('/');
            }
            else if (mode === 'register') {
                await request('POST', '/register', f);
                s.toast('สมัครสมาชิกสำเร็จ เข้าสู่ระบบได้เลย');
                setMode('login');
            }
            else if (mode === 'forgot') {
                await request('POST', '/forgot-password', { email: f.email });
                setEmail(String(f.email));
                setMode('otp');
            }
            else if (mode === 'otp') {
                await request('POST', '/verify-otp', { email, otp: f.otp });
                setMode('reset');
            }
            else {
                await request('POST', '/reset-password', { email, newPassword: f.newPassword });
                s.toast('ตั้งรหัสผ่านใหม่แล้ว');
                setMode('login');
            }
        }
        catch (e) {
            setErr(errorText(e));
        }
        finally {
            authBusy.current = false;
            setBusy(false);
        }
    }
    const title = {
        login: 'เข้าสู่ระบบ',
        register: 'สมัครสมาชิก',
        forgot: 'ลืมรหัสผ่าน',
        otp: 'ยืนยันรหัส OTP',
        reset: 'ตั้งรหัสผ่านใหม่',
    };
    return (_jsxs("div", { className: "auth", children: [_jsxs("div", { className: "auth-art", children: [_jsx(FullLogo, {}), _jsx("p", { className: "auth-tagline", children: "\u0E2A\u0E31\u0E48\u0E07\u0E2D\u0E32\u0E2B\u0E32\u0E23 \u00B7 \u0E23\u0E31\u0E1A\u0E17\u0E35\u0E48\u0E23\u0E49\u0E32\u0E19 \u00B7 \u0E08\u0E2D\u0E07\u0E42\u0E15\u0E4A\u0E30" })] }), _jsx("div", { className: "auth-main", children: _jsxs("form", { className: "form auth-form", onSubmit: submit, children: [_jsx("h1", { children: title[mode] }), _jsxs("p", { className: "muted", children: [APP_NAME, " \u00B7 \u0E2A\u0E31\u0E48\u0E07\u0E2D\u0E32\u0E2B\u0E32\u0E23\u0E41\u0E25\u0E30\u0E08\u0E2D\u0E07\u0E42\u0E15\u0E4A\u0E30"] }), err && _jsx("div", { className: "notice error", children: err }), mode === 'login' ? (_jsxs(_Fragment, { children: [_jsx(Field, { label: "\u0E2D\u0E35\u0E40\u0E21\u0E25\u0E2B\u0E23\u0E37\u0E2D\u0E0A\u0E37\u0E48\u0E2D\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49", children: _jsx("input", { name: "identifier", required: true, autoComplete: "username" }) }), _jsx(Field, { label: "\u0E23\u0E2B\u0E31\u0E2A\u0E1C\u0E48\u0E32\u0E19", children: _jsx("input", { name: "password", type: "password", required: true, autoComplete: "current-password" }) }), _jsx("button", { className: "text-button", type: "button", disabled: busy, onClick: () => setMode('forgot'), children: "\u0E25\u0E37\u0E21\u0E23\u0E2B\u0E31\u0E2A\u0E1C\u0E48\u0E32\u0E19?" })] })) : mode === 'register' ? (_jsxs(_Fragment, { children: [_jsxs("div", { className: "form-grid", children: [_jsx(Field, { label: "\u0E0A\u0E37\u0E48\u0E2D", children: _jsx("input", { name: "firstname", required: true }) }), _jsx(Field, { label: "\u0E19\u0E32\u0E21\u0E2A\u0E01\u0E38\u0E25", children: _jsx("input", { name: "lastname", required: true }) })] }), _jsx(Field, { label: "\u0E2D\u0E35\u0E40\u0E21\u0E25", children: _jsx("input", { name: "email", type: "email", required: true }) }), _jsx(Field, { label: "\u0E0A\u0E37\u0E48\u0E2D\u0E1C\u0E39\u0E49\u0E43\u0E0A\u0E49", children: _jsx("input", { name: "username", required: true }) }), _jsx(Field, { label: "\u0E40\u0E1E\u0E28", children: _jsxs("select", { name: "gender", children: [_jsx("option", { value: "MALE", children: "\u0E0A\u0E32\u0E22" }), _jsx("option", { value: "FEMALE", children: "\u0E2B\u0E0D\u0E34\u0E07" }), _jsx("option", { value: "OTHER", children: "\u0E2D\u0E37\u0E48\u0E19 \u0E46" })] }) }), _jsx(Field, { label: "\u0E23\u0E2B\u0E31\u0E2A\u0E1C\u0E48\u0E32\u0E19", children: _jsx("input", { name: "password", type: "password", required: true, minLength: 8 }) })] })) : mode === 'forgot' ? (_jsx(Field, { label: "\u0E2D\u0E35\u0E40\u0E21\u0E25", children: _jsx("input", { name: "email", type: "email", required: true }) })) : mode === 'otp' ? (_jsx(Field, { label: "OTP", children: _jsx("input", { name: "otp", required: true, inputMode: "numeric" }) })) : (_jsx(Field, { label: "\u0E23\u0E2B\u0E31\u0E2A\u0E1C\u0E48\u0E32\u0E19\u0E43\u0E2B\u0E21\u0E48", children: _jsx("input", { name: "newPassword", type: "password", minLength: 8, required: true }) })), _jsx("button", { className: "primary full", disabled: busy, children: busy ? 'กำลังดำเนินการ…' : title[mode] }), (mode === 'login' || mode === 'register') && (_jsx(GoogleSignIn, { disabled: busy, onCredential: googleSignIn })), _jsx("button", { type: "button", className: "secondary full", disabled: busy, onClick: () => {
                                setErr('');
                                setMode(mode === 'login' ? 'register' : 'login');
                            }, children: mode === 'login' ? 'สร้างบัญชีใหม่' : 'กลับเข้าสู่ระบบ' }), s.demoAvailable && (_jsx("button", { type: "button", className: "text-button", disabled: busy, onClick: () => {
                                s.startDemo();
                                navigate('/');
                            }, children: "\u0E40\u0E1B\u0E34\u0E14\u0E42\u0E2B\u0E21\u0E14\u0E1E\u0E31\u0E12\u0E19\u0E32 (Demo)" }))] }, mode) })] }));
}
function Routing() {
    const s = useStore();
    return (_jsxs(Routes, { children: [_jsx(Route, { path: "/login", element: s.user ? _jsx(Navigate, { to: "/", replace: true }) : _jsx(Auth, {}) }), _jsx(Route, { path: "/*", element: s.user || s.demo ? _jsx(Shell, {}) : _jsx(Navigate, { to: "/login", replace: true }) })] }));
}
export default function App() {
    return (_jsx(Store, { children: _jsx(Routing, {}) }));
}
