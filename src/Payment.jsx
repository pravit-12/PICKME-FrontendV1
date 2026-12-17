import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Elements, PaymentElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { request, errorText } from './services/api';
import { money } from './data';
import { stripeTestEnabled } from './services/features';
const pk = String(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || '');
const enabled = stripeTestEnabled();
const stripePromise = enabled ? loadStripe(pk) : null;
export function TestPayment({ summary, addressId, onFinish, }) {
    const [secret, setSecret] = useState(''), [busy, setBusy] = useState(false), [err, setErr] = useState('');
    async function prepare() {
        setBusy(true);
        setErr('');
        try {
            const r = await request('POST', '/user/create-payment-intent');
            if (!r.clientSecret)
                throw new Error('API ไม่ส่ง clientSecret');
            const stripe = await stripePromise;
            if (!stripe)
                throw new Error('Stripe โหลดไม่สำเร็จ');
            const check = await stripe.retrievePaymentIntent(r.clientSecret);
            if (check.error ||
                !check.paymentIntent ||
                check.paymentIntent.amount !== Math.round(Number(summary.total) * 100) ||
                check.paymentIntent.currency !== 'thb')
                throw new Error('ยอด Stripe ไม่ตรงกับยอด Checkout จึงไม่อนุญาตให้ชำระเงิน');
            setSecret(r.clientSecret);
        }
        catch (e) {
            setErr(errorText(e));
        }
        finally {
            setBusy(false);
        }
    }
    if (!enabled)
        return (_jsx("div", { className: "notice", children: "Stripe \u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E34\u0E14\u0E43\u0E0A\u0E49\u0E07\u0E32\u0E19: \u0E17\u0E35\u0E21\u0E15\u0E49\u0E2D\u0E07\u0E41\u0E01\u0E49 API \u0E41\u0E25\u0E30\u0E01\u0E33\u0E2B\u0E19\u0E14\u0E04\u0E35\u0E22\u0E4C\u0E17\u0E14\u0E2A\u0E2D\u0E1A\u0E01\u0E48\u0E2D\u0E19 \u0E44\u0E21\u0E48\u0E21\u0E35\u0E01\u0E32\u0E23\u0E15\u0E31\u0E14\u0E40\u0E07\u0E34\u0E19\u0E08\u0E23\u0E34\u0E07" }));
    return (_jsxs(_Fragment, { children: [err && _jsx("div", { className: "notice error", children: err }), !secret ? (_jsx("button", { className: "primary full", disabled: busy, onClick: prepare, children: busy ? 'กำลังเตรียม…' : 'เตรียม Stripe ทดสอบ ' + money(summary.total) })) : (_jsx(Elements, { stripe: stripePromise, options: {
                    clientSecret: secret,
                    appearance: { theme: 'stripe', variables: { colorPrimary: '#ee4b89' } },
                }, children: _jsx(StripeForm, { summary: summary, addressId: addressId, onFinish: onFinish }) }))] }));
}
function StripeForm({ summary, addressId, onFinish, }) {
    const stripe = useStripe(), elements = useElements();
    const [busy, setBusy] = useState(false), [error, setError] = useState(''), [paid, setPaid] = useState(null);
    async function submit(e) {
        e.preventDefault();
        if (!stripe || !elements || busy)
            return;
        setBusy(true);
        setError('');
        let id = paid;
        try {
            if (!id) {
                const result = await stripe.confirmPayment({
                    elements,
                    redirect: 'if_required',
                    confirmParams: { return_url: window.location.origin + '/checkout' },
                });
                if (result.error)
                    throw new Error(result.error.message);
                if (result.paymentIntent?.status !== 'succeeded')
                    throw new Error('การชำระเงินยังไม่สำเร็จ');
                id = result.paymentIntent.id;
                setPaid(id);
            }
            const order = await request('POST', '/user/order', {
                paymentIntent: { id },
                address_id: addressId,
                order_type: 'DELIVERY',
                delivery_fee: Number(summary.delivery_fee),
                service_fee: Number(summary.service_fee),
                discount: Number(summary.discount),
                estimated_time: 30,
            });
            if (!order.order?.id)
                throw new Error('API ไม่ส่งเลขออเดอร์');
            onFinish(order.order);
        }
        catch (err) {
            setError((id ? 'Stripe ชำระแล้ว แต่บันทึกออเดอร์ไม่สำเร็จ กรุณากดบันทึกซ้ำโดยไม่ชำระใหม่: ' : '') +
                errorText(err));
        }
        finally {
            setBusy(false);
        }
    }
    return (_jsxs("form", { className: "form", onSubmit: submit, children: [!paid && _jsx(PaymentElement, { options: { layout: 'tabs', paymentMethodOrder: ['card'] } }), error && _jsx("div", { className: "notice error", children: error }), _jsx("button", { className: "primary", disabled: busy || !stripe || !elements, children: paid ? 'บันทึกออเดอร์อีกครั้ง' : busy ? 'กำลังดำเนินการ…' : 'ชำระเงินทดสอบ' })] }));
}
