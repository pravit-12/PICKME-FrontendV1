import { request } from './api';
export function googleIdentity() {
    return window.google?.accounts
        ?.id;
}
let loading;
export function loadGoogleIdentity() {
    const existing = googleIdentity();
    if (existing)
        return Promise.resolve(existing);
    if (loading)
        return loading;
    loading = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        const timer = window.setTimeout(() => fail(), 15000);
        function fail() {
            clearTimeout(timer);
            script.remove();
            reject(new Error('ไม่สามารถโหลด Google Sign-In ได้ กรุณาลองใหม่'));
        }
        script.src = 'https://accounts.google.com/gsi/client';
        script.async = true;
        script.onload = () => {
            const sdk = googleIdentity();
            if (!sdk)
                return fail();
            clearTimeout(timer);
            resolve(sdk);
        };
        script.onerror = fail;
        document.head.append(script);
    }).catch((error) => {
        loading = undefined;
        throw error;
    });
    return loading;
}
export async function getGoogleChallenge(signal) {
    const data = await request('POST', '/login/google/challenge', {}, signal);
    if (typeof data?.challengeId !== 'string' ||
        !data.challengeId.trim() ||
        typeof data?.nonce !== 'string' ||
        !data.nonce.trim()) {
        throw new Error('API Google Login ยังไม่ได้ส่ง challenge ที่ถูกต้อง');
    }
    return data;
}
export function exchangeGoogleCredential(credential, challengeId, signal) {
    if (!credential.trim() || !challengeId.trim())
        throw new Error('ข้อมูลยืนยันตัวตน Google ไม่ครบถ้วน');
    return request('POST', '/login/google', { credential, challengeId }, signal);
}
export function googleLoginConfig() {
    const clientId = (import.meta.env.VITE_GOOGLE_CLIENT_ID || '').trim();
    return { clientId, enabled: import.meta.env.VITE_ENABLE_GOOGLE_LOGIN === 'true' && !!clientId };
}
