import { useState, type FormEvent } from 'react';
import { ArrowUpLeft, Check, LoaderCircle, RotateCcw } from 'lucide-react';
import { isSupabaseConfigured } from '../lib/supabase';
import {
  submitInquiry,
  validateInquiry,
  type InquiryErrors,
  type InquiryInput,
} from '../lib/inquiries';

const initialValues: InquiryInput = {
  name: '',
  email: '',
  projectType: '',
  budget: '',
  message: '',
  website: '',
};

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const [values, setValues] = useState<InquiryInput>(initialValues);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');

  function updateField(field: keyof InquiryInput, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    if (status === 'error') setStatus('idle');
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateInquiry(values);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const fieldOrder: Array<keyof InquiryInput> = ['name', 'email', 'projectType', 'message'];
      const firstErrorField = fieldOrder.find((field) => nextErrors[field]);
      window.setTimeout(() => document.getElementById(firstErrorField ?? '')?.focus(), 0);
      return;
    }

    setStatus('submitting');
    try {
      await submitInquiry(values);
      setValues(initialValues);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  function resetForm() {
    setErrors({});
    setStatus('idle');
  }

  if (status === 'success') {
    return (
      <div className="form-success" role="status" aria-live="polite">
        <span className="success-icon"><Check size={34} strokeWidth={2.4} /></span>
        <p className="form-kicker">پیامت با موفقیت ثبت شد</p>
        <h3>ممنون که بنی را انتخاب کردی.</h3>
        <p>جزئیات پروژه‌ات رسید. خیلی زود برای گفت‌وگو درباره قدم بعدی با تو در تماس هستیم.</p>
        <button className="button button-outline-dark" type="button" onClick={resetForm}>
          <RotateCcw size={18} />
          ثبت درخواست دیگر
        </button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-heading">
        <div>
          <p className="form-kicker">فرم شروع همکاری</p>
          <h3>کمی از ایده‌ات برایمان بگو.</h3>
        </div>
        <span className="required-note">همه فیلدها، به‌جز بودجه، ضروری‌اند.</span>
      </div>

      {!isSupabaseConfigured && (
        <p className="configuration-notice" role="note">
          پیش‌نمایش محلی: برای ارسال واقعی فرم، متغیرهای محیطی Supabase را تنظیم کنید.
        </p>
      )}

      <div className="form-grid">
        <div className="field-group">
          <label htmlFor="name">نام و نام خانوادگی</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="مثلاً سارا احمدی"
            value={values.name}
            onChange={(event) => updateField('name', event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            maxLength={80}
            required
          />
          {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
        </div>

        <div className="field-group">
          <label htmlFor="email">ایمیل</label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            dir="ltr"
            value={values.email}
            onChange={(event) => updateField('email', event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            maxLength={254}
            required
          />
          {errors.email && <span className="field-error" id="email-error">{errors.email}</span>}
        </div>

        <div className="field-group">
          <label htmlFor="projectType">چه چیزی نیاز داری؟</label>
          <select
            id="projectType"
            name="projectType"
            value={values.projectType}
            onChange={(event) => updateField('projectType', event.target.value)}
            aria-invalid={Boolean(errors.projectType)}
            aria-describedby={errors.projectType ? 'project-type-error' : undefined}
            required
          >
            <option value="" disabled>نوع پروژه را انتخاب کن</option>
            <option value="طراحی وب‌سایت">طراحی وب‌سایت</option>
            <option value="فروشگاه آنلاین">فروشگاه آنلاین</option>
            <option value="طراحی محصول دیجیتال">طراحی محصول دیجیتال</option>
            <option value="هویت بصری">هویت بصری</option>
            <option value="بازطراحی وب‌سایت">بازطراحی وب‌سایت</option>
            <option value="سایر">چیز دیگری در ذهن دارم</option>
          </select>
          {errors.projectType && <span className="field-error" id="project-type-error">{errors.projectType}</span>}
        </div>

        <div className="field-group">
          <label htmlFor="budget">بودجه تقریبی <span>(اختیاری)</span></label>
          <select
            id="budget"
            name="budget"
            value={values.budget}
            onChange={(event) => updateField('budget', event.target.value)}
          >
            <option value="">هنوز مطمئن نیستم</option>
            <option value="کمتر از ۱۰۰ میلیون تومان">کمتر از ۱۰۰ میلیون تومان</option>
            <option value="۱۰۰ تا ۲۰۰ میلیون تومان">۱۰۰ تا ۲۰۰ میلیون تومان</option>
            <option value="۲۰۰ تا ۴۰۰ میلیون تومان">۲۰۰ تا ۴۰۰ میلیون تومان</option>
            <option value="بیش از ۴۰۰ میلیون تومان">بیش از ۴۰۰ میلیون تومان</option>
          </select>
        </div>

        <div className="field-group field-full">
          <label htmlFor="message">درباره پروژه بگو</label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="هدف پروژه، مخاطبان و چیزی که در ذهنت داری..."
            value={values.message}
            onChange={(event) => updateField('message', event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : 'message-hint'}
            maxLength={1500}
            required
          />
          <div className="field-meta">
            {errors.message
              ? <span className="field-error" id="message-error">{errors.message}</span>
              : <span id="message-hint">دست‌کم ۲۰ نویسه</span>}
            <span>{new Intl.NumberFormat('fa-IR').format(values.message.length)} / ۱٬۵۰۰</span>
          </div>
        </div>
      </div>

      <div className="hp-field" aria-hidden="true">
        <label htmlFor="website">وب‌سایت</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => updateField('website', event.target.value)}
        />
      </div>

      {status === 'error' && (
        <p className="submit-error" role="alert">
          پیام ارسال نشد. لطفاً اتصال اینترنت را بررسی کن و چند لحظه بعد دوباره تلاش کن.
        </p>
      )}

      <button className="button button-primary submit-button" type="submit" disabled={status === 'submitting'}>
        {status === 'submitting' ? (
          <><LoaderCircle className="spin" size={20} /> در حال ارسال...</>
        ) : (
          <>ارسال درخواست <ArrowUpLeft size={20} /></>
        )}
      </button>
    </form>
  );
}
