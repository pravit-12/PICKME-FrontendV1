import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
export const APP_NAME = 'PICKME';
export const APP_TAGLINE = 'DELIVERY • PICKUP • RESERVATION';
export const LOGO_URL = '/brand/pickme-logo.webp';
/**
 * The original user-provided artwork stays unchanged in public/brand.
 * CSS frames the mascot in small navigation areas and hides the black
 * side margins on the full logo. The complete logo is on the login page.
 */
export function Brand({ compact = false }) {
    return (_jsxs(Link, { to: "/", className: compact ? 'brand brand-compact' : 'brand', "aria-label": "PICKME \u0E2B\u0E19\u0E49\u0E32\u0E2B\u0E25\u0E31\u0E01", children: [_jsx("span", { className: "logo-mark", "aria-hidden": "true", children: _jsx("img", { src: LOGO_URL, alt: "", width: "960", height: "755" }) }), _jsxs("span", { className: "brand-wordmark", children: [_jsx("b", { children: APP_NAME }), !compact && _jsx("small", { children: APP_TAGLINE })] })] }));
}
export function FullLogo() {
    return (_jsx("div", { className: "auth-logo-frame", children: _jsx("img", { src: LOGO_URL, alt: APP_NAME + ' — ' + APP_TAGLINE, width: "960", height: "755" }) }));
}
