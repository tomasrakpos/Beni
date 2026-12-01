import { supabase } from './supabase';

export type InquiryInput = {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
  website?: string;
};

export type InquiryErrors = Partial<Record<keyof InquiryInput, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateInquiry(input: InquiryInput): InquiryErrors {
  const errors: InquiryErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < 2) errors.name = 'لطفاً نامت را وارد کن.';
  else if (name.length > 80) errors.name = 'نام نمی‌تواند بیشتر از ۸۰ نویسه باشد.';

  if (!emailPattern.test(email)) errors.email = 'یک ایمیل معتبر وارد کن.';
  else if (email.length > 254) errors.email = 'ایمیل واردشده خیلی طولانی است.';

  if (!input.projectType) errors.projectType = 'نوع پروژه را انتخاب کن.';

  if (message.length < 20) errors.message = 'کمی بیشتر درباره پروژه بگو (دست‌کم ۲۰ نویسه).';
  else if (message.length > 1500) errors.message = 'توضیحات نمی‌تواند بیشتر از ۱۵۰۰ نویسه باشد.';

  return errors;
}

export async function submitInquiry(input: InquiryInput): Promise<void> {
  if (input.website) return;
  if (!supabase) throw new Error('SUPABASE_NOT_CONFIGURED');

  const { error } = await supabase.from('beni_project_inquiries').insert({
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    project_type: input.projectType,
    budget: input.budget || null,
    message: input.message.trim(),
  });

  if (error) throw error;
}
