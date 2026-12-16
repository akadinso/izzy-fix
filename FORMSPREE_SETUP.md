# Formspree Email Template for Izzy IFix Tech

## Settings to configure in Formspree Dashboard:

**Form Name:** Izzy IFix Tech Repair Request
**Email Subject:** New Repair Request from {{name}}
**Reply To:** {{email}}

---

## Email Template (HTML):

```html
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #1e293b; max-width: 600px; margin: 0 auto; padding: 20px;">
  <div style="background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%); padding: 30px; border-radius: 12px 12px 0 0;">
    <h1 style="color: white; margin: 0; font-size: 24px; font-weight: 700;">🔧 New Repair Request</h1>
    <p style="color: rgba(255,255,255,0.9); margin: 8px 0 0;">Izzy IFix Tech</p>
  </div>
  
  <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px; padding: 30px;">
    <p style="font-size: 16px; margin-bottom: 24px;">You received a new repair booking request from the website.</p>
    
    <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
      <tr>
        <td style="padding: 12px 0; font-weight: 600; color: #475569; width: 140px;">Customer:</td>
        <td style="padding: 12px 0; color: #1e293b;">{{name}}</td>
      </tr>
      <tr>
        <td style="padding: 12px 0; font-weight: 600; color: #475569;">Email:</td>
        <td style="padding: 12px 0; color: #1e293b;"><a href="mailto:{{email}}" style="color: #06b6d4; text-decoration: none;">{{email}}</a></td>
      </tr>
      <tr>
        <td style="padding: 12px 0; font-weight: 600; color: #475569;">Phone:</td>
        <td style="padding: 12px 0; color: #1e293b;"><a href="tel:{{phone}}" style="color: #06b6d4; text-decoration: none;">{{phone}}</a></td>
      </tr>
      <tr>
        <td style="padding: 12px 0; font-weight: 600; color: #475569;">Device:</td>
        <td style="padding: 12px 0; color: #1e293b;">{{device}} {{model}}</td>
      </tr>
      <tr>
        <td style="padding: 12px 0; font-weight: 600; color: #475569;">Issue:</td>
        <td style="padding: 12px 0; color: #1e293b;">{{issue}}</td>
      </tr>
      <tr>
        <td style="padding: 12px 0; font-weight: 600; color: #475569;">Urgency:</td>
        <td style="padding: 12px 0; color: #1e293b;">
          <span style="display: inline-block; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: 600; 
            {{#if (eq urgency "Emergency")}}background: #fef2f2; color: #dc2626;
            {{else if (eq urgency "Express")}}background: #fff7ed; color: #ea580c;
            {{else}}background: #f0fdf4; color: #16a34a;{{/if}}">
            {{urgency}}
          </span>
        </td>
      </tr>
      <tr>
        <td style="padding: 12px 0; font-weight: 600; color: #475569;">Preferred Time:</td>
        <td style="padding: 12px 0; color: #1e293b;">{{time}}</td>
      </tr>
    </table>
    
    <div style="background: white; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin-top: 24px;">
      <p style="margin: 0 0 12px; font-weight: 600; color: #1e293b;">Quick Actions:</p>
      <div style="display: flex; gap: 12px; flex-wrap: wrap;">
        <a href="mailto:{{email}}?subject=Re:%20Your%20Repair%20Request%20-%20Izzy%20IFix%20Tech&body=Hi%20{{name}},%0A%0AThanks%20for%20contacting%20Izzy%20IFix%20Tech..." style="background: #06b6d4; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px;">Reply via Email</a>
        <a href="tel:{{phone}}" style="background: #3b82f6; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px;">Call Customer</a>
        <a href="https://formspree.io" style="background: #64748b; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px;">View in Formspree</a>
      </div>
    </div>
    
    <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;">
    <p style="font-size: 12px; color: #94a3b8; margin: 0; text-align: center;">
      Submitted via Izzy IFix Tech website • {{_date}} {{_time}}
    </p>
  </div>
</body>
</html>
```

---

## Plain Text Version (fallback):

```
NEW REPAIR REQUEST - Izzy IFix Tech

Customer: {{name}}
Email: {{email}}
Phone: {{phone}}
Device: {{device}} {{model}}
Issue: {{issue}}
Urgency: {{urgency}}
Preferred Time: {{time}}

---
Quick Actions:
• Reply: mailto:{{email}}
• Call: tel:{{phone}}
• View in Formspree: https://formspree.io

Submitted: {{_date}} {{_time}}
```

---

## Setup Steps:

1. Go to https://formspree.io → Create New Form
2. Copy the Form ID (looks like `xaybqwer` or `f/abc123`)
3. Update `.env.local`:
   ```
   FORMSPREE_ENDPOINT="https://formspree.io/f/YOUR_ACTUAL_FORM_ID"
   ```
4. In Formspree Settings → Email Notifications:
   - Enable "Send email notifications"
   - Paste HTML template above
   - Set subject: `New Repair Request from {{name}}`
   - Set reply-to: `{{email}}`
5. Test by submitting the contact form on your site

---

## Formspree Field Names (must match exactly):

The form sends these fields - ensure they match in Formspree:
- `name`
- `email` 
- `phone`
- `device`
- `model`
- `issue`
- `urgency`
- `time`