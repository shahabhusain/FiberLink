'use client';

import { useMemo, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { areaName, areas } from '@/lib/areas';
import { whatsAppHref } from '@/lib/contact';
import { formatPkr, plans } from '@/lib/plans';
import { trackContactClick } from '@/lib/tracking';
import { cn } from '@/lib/utils';

const fieldClass =
  'flex h-12 w-full rounded-2xl border border-input bg-card px-4 text-base text-foreground shadow-sm outline-none ring-[#0066FF] focus-visible:ring-2';

function formatCnic(value) {
  const digits = value.replace(/\D/g, '').slice(0, 13);
  if (digits.length <= 5) return digits;
  if (digits.length <= 12) return `${digits.slice(0, 5)}-${digits.slice(5)}`;
  return `${digits.slice(0, 5)}-${digits.slice(5, 12)}-${digits.slice(12)}`;
}

function validCnic(value) {
  return /^\d{5}-\d{7}-\d$/.test(value);
}

function validMobile(value) {
  const digits = value.replace(/\D/g, '');
  return /^03\d{9}$/.test(digits) || /^923\d{9}$/.test(digits);
}

export function LeadForm({ placement = 'lead-form', defaultType = 'home', id = 'request' }) {
  const t = useTranslations('lead');
  const locale = useLocale();
  const [values, setValues] = useState({
    name: '',
    cnic: '',
    mobile: '',
    type: defaultType,
    plan: '20',
    area: '',
    address: '',
    landmark: '',
  });
  const [errors, setErrors] = useState({});
  const [fallback, setFallback] = useState('');

  const areaOptions = useMemo(
    () => areas.map((area) => ({ id: area.id, name: areaName(area, locale) })),
    [locale]
  );

  function setField(key, value) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function validate(next) {
    const nextErrors = {};
    if (next.name.trim().length < 3) nextErrors.name = t('errorName');
    if (!validCnic(next.cnic)) nextErrors.cnic = t('errorCnic');
    if (!validMobile(next.mobile)) nextErrors.mobile = t('errorMobile');
    if (!next.plan) nextErrors.plan = t('errorPlan');
    if (!next.area) nextErrors.area = t('errorArea');
    if (next.address.trim().length < 8) nextErrors.address = t('errorAddress');
    return nextErrors;
  }

  function onSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }

    const plan = plans.find((item) => item.id === values.plan);
    const area = areaOptions.find((item) => item.id === values.area);
    const message = t('message', {
      name: values.name.trim(),
      cnic: values.cnic,
      mobile: values.mobile.trim(),
      type: values.type === 'business' ? t('business') : t('home'),
      plan: plan ? `${plan.mbps} Mbps (${formatPkr(plan.price)})` : values.plan,
      area: area ? area.name : values.area,
      address: values.address.trim(),
      landmark: values.landmark.trim() || t('none'),
    });

    trackContactClick({
      channel: 'whatsapp',
      placement,
      plan: plan?.mbps,
      area: area?.name || values.area,
    });

    const href = whatsAppHref(message);
    const opened = window.open(href, '_blank', 'noopener,noreferrer');
    setFallback(opened ? '' : href);
  }

  return (
    <form id={id} noValidate onSubmit={onSubmit} className="scroll-mt-24 rounded-[2rem] border border-border bg-card p-5 sm:p-8">
      <p className="text-sm font-semibold text-[#0066FF]">{t('eyebrow')}</p>
      <h2 className="mt-2 text-3xl text-balance">{t('title')}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{t('privacy')}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field label={t('name')} error={errors.name} htmlFor={`${id}-name`}>
          <Input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            required
            value={values.name}
            onChange={(event) => setField('name', event.target.value)}
          />
        </Field>
        <Field label={t('cnic')} error={errors.cnic} htmlFor={`${id}-cnic`} hint={t('cnicHint')}>
          <Input
            id={`${id}-cnic`}
            name="cnic"
            inputMode="numeric"
            autoComplete="off"
            dir="ltr"
            placeholder="17301-1234567-1"
            required
            value={values.cnic}
            onChange={(event) => setField('cnic', formatCnic(event.target.value))}
          />
        </Field>
        <Field label={t('mobile')} error={errors.mobile} htmlFor={`${id}-mobile`} hint={t('mobileHint')}>
          <Input
            id={`${id}-mobile`}
            name="mobile"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            placeholder="03XX XXXXXXX"
            required
            value={values.mobile}
            onChange={(event) => setField('mobile', event.target.value)}
          />
        </Field>
        <Field label={t('type')} htmlFor={`${id}-type`}>
          <select
            id={`${id}-type`}
            name="type"
            className={fieldClass}
            value={values.type}
            onChange={(event) => setField('type', event.target.value)}
          >
            <option value="home">{t('home')}</option>
            <option value="business">{t('business')}</option>
          </select>
        </Field>
        <Field label={t('plan')} error={errors.plan} htmlFor={`${id}-plan`}>
          <select
            id={`${id}-plan`}
            name="plan"
            required
            className={fieldClass}
            value={values.plan}
            onChange={(event) => setField('plan', event.target.value)}
          >
            {plans.map((plan) => (
              <option key={plan.id} value={plan.id}>
                {plan.mbps} Mbps — {formatPkr(plan.price)}
                {plan.badge === 'new' ? ` (${t('new')})` : ''}
              </option>
            ))}
          </select>
        </Field>
        <Field label={t('area')} error={errors.area} htmlFor={`${id}-area`}>
          <select
            id={`${id}-area`}
            name="area"
            required
            className={fieldClass}
            value={values.area}
            onChange={(event) => setField('area', event.target.value)}
          >
            <option value="">{t('areaPlaceholder')}</option>
            {areaOptions.map((area) => (
              <option key={area.id} value={area.id}>
                {area.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label={t('address')} error={errors.address} htmlFor={`${id}-address`} className="sm:col-span-2">
          <Input
            id={`${id}-address`}
            name="address"
            autoComplete="street-address"
            required
            dir="auto"
            placeholder={t('addressPlaceholder')}
            value={values.address}
            onChange={(event) => setField('address', event.target.value)}
          />
        </Field>
        <Field label={t('landmark')} htmlFor={`${id}-landmark`} hint={t('optional')} className="sm:col-span-2">
          <Input
            id={`${id}-landmark`}
            name="landmark"
            dir="auto"
            value={values.landmark}
            onChange={(event) => setField('landmark', event.target.value)}
          />
        </Field>
      </div>

      <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto">
        <MessageCircle aria-hidden="true" />
        {t('submit')}
      </Button>
      {fallback ? (
        <a href={fallback} target="_blank" rel="noopener noreferrer" className="mt-3 block text-sm font-semibold text-[#0066FF]">
          {t('fallback')}
        </a>
      ) : null}
    </form>
  );
}

function Field({ label, error, hint, htmlFor, className, children }) {
  return (
    <div className={cn(className)}>
      <label htmlFor={htmlFor} className="text-sm font-semibold">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {hint && !error ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
      {error ? <p className="mt-1 text-sm text-red-500">{error}</p> : null}
    </div>
  );
}
