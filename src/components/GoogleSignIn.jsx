import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { errorText } from '../services/api';
import { getGoogleChallenge, googleLoginConfig, loadGoogleIdentity } from '../services/google';
export function GoogleSignIn({ disabled, onCredential }) {
    const { enabled, clientId } = googleLoginConfig();
    const container = useRef(null);
    const callback = useRef(onCredential);
    const busy = useRef(disabled);
    callback.current = onCredential;
    busy.current = disabled;
    const [attempt, setAttempt] = useState(0);
    const [status, setStatus] = useState('loading');
    const [error, setError] = useState('');
    useEffect(() => {
        if (!enabled)
            return;
        const controller = new AbortController();
        const element = container.current;
        if (!element)
            return;
        let consumed = false;
        setStatus('loading');
        setError('');
        async function initialize() {
            try {
                const sdk = await loadGoogleIdentity();
                if (controller.signal.aborted)
                    return;
                const challenge = await getGoogleChallenge(controller.signal);
                if (controller.signal.aborted || !element)
                    return;
                sdk.initialize({
                    client_id: clientId,
                    nonce: challenge.nonce,
                    auto_select: false,
                    ux_mode: 'popup',
                    callback: async ({ credential }) => {
                        if (controller.signal.aborted || consumed || busy.current)
                            return;
                        consumed = true;
                        setStatus('submitting');
                        try {
                            if (!credential)
                                throw new Error('Google ไม่ได้ส่งข้อมูลยืนยันตัวตน กรุณาลองใหม่');
                            await callback.current(credential, challenge.challengeId, controller.signal);
                        }
                        catch (err) {
                            if (controller.signal.aborted)
                                return;
                            setError(errorText(err));
                            setStatus('error');
                        }
                    },
                });
                // Render the official Google button, rather than imitating its sign-in interface.
                element.replaceChildren();
                sdk.renderButton(element, {
                    theme: 'outline',
                    size: 'large',
                    text: 'continue_with',
                    shape: 'rectangular',
                    locale: 'th',
                    width: Math.min(400, Math.floor(element.parentElement?.clientWidth || 300)),
                });
                setStatus('ready');
            }
            catch (err) {
                if (controller.signal.aborted)
                    return;
                setError(errorText(err));
                setStatus('error');
            }
        }
        void initialize();
        return () => {
            controller.abort();
            element?.replaceChildren();
        };
    }, [enabled, clientId, attempt]);
    return (_jsxs("section", { className: "google-login", "aria-label": "\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A\u0E14\u0E49\u0E27\u0E22 Google", children: [_jsx("div", { className: "auth-divider", children: _jsx("span", { children: "\u0E2B\u0E23\u0E37\u0E2D" }) }), !enabled ? (_jsxs(_Fragment, { children: [_jsx("button", { type: "button", className: "secondary full google-placeholder", disabled: true, children: "\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A\u0E14\u0E49\u0E27\u0E22 Google" }), _jsx("small", { className: "muted", children: "Google Login \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19" })] })) : (_jsxs(_Fragment, { children: [_jsx("div", { className: "google-button-frame", hidden: status === 'error' || status === 'submitting' || disabled, ref: container }), status === 'loading' && (_jsx("p", { role: "status", className: "muted", children: "\u0E01\u0E33\u0E25\u0E31\u0E07\u0E42\u0E2B\u0E25\u0E14 Google Login\u2026" })), status === 'submitting' && (_jsx("p", { role: "status", className: "muted", children: "\u0E01\u0E33\u0E25\u0E31\u0E07\u0E22\u0E37\u0E19\u0E22\u0E31\u0E19\u0E1A\u0E31\u0E0D\u0E0A\u0E35 Google\u2026" })), status === 'ready' && disabled && _jsx("p", { className: "muted", children: "\u0E01\u0E23\u0E38\u0E13\u0E32\u0E23\u0E2D\u0E43\u0E2B\u0E49\u0E01\u0E32\u0E23\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E2A\u0E34\u0E49\u0E19" }), status === 'error' && (_jsxs(_Fragment, { children: [_jsx("div", { role: "alert", className: "notice error", children: error }), _jsx("button", { type: "button", className: "secondary full", disabled: disabled, onClick: () => setAttempt((n) => n + 1), children: "\u0E25\u0E2D\u0E07\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E23\u0E30\u0E1A\u0E1A\u0E14\u0E49\u0E27\u0E22 Google \u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07" })] }))] }))] }));
}
