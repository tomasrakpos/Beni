import { describe, expect, it } from 'vitest';
import { validateInquiry, type InquiryInput } from './inquiries';

const validInquiry: InquiryInput = {
  name: 'کاربر بنی',
  email: 'hello@example.com',
  projectType: 'طراحی وب‌سایت',
  budget: '۱۰۰ تا ۲۰۰ میلیون تومان',
  message: 'برای معرفی خدمات کسب‌وکارمان به یک وب‌سایت تازه نیاز داریم.',
};

describe('validateInquiry', () => {
  it('accepts a valid inquiry', () => {
    expect(validateInquiry(validInquiry)).toEqual({});
  });

  it('requires a valid name and email', () => {
    const errors = validateInquiry({ ...validInquiry, name: ' ', email: 'wrong' });
    expect(errors.name).toBeTruthy();
    expect(errors.email).toBeTruthy();
  });

  it('requires a project type', () => {
    expect(validateInquiry({ ...validInquiry, projectType: '' }).projectType).toBeTruthy();
  });

  it('rejects very short messages', () => {
    expect(validateInquiry({ ...validInquiry, message: 'سلام' }).message).toBeTruthy();
  });

  it('trims surrounding whitespace before validating', () => {
    expect(validateInquiry({
      ...validInquiry,
      name: '  کاربر بنی  ',
      email: '  hello@example.com  ',
    })).toEqual({});
  });
});
