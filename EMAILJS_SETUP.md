# EmailJS Setup Guide for Portfolio

This guide will help you set up EmailJS to enable email functionality for your portfolio website, including contact form submissions and newsletter subscriptions.

## 🚀 Quick Setup

### 1. Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

### 2. Create Email Service
1. In your EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose **Gmail** (recommended)
4. Connect your Gmail account (fadnisw@gmail.com)
5. Note down your **Service ID** (e.g., `service_abc123`)

### 3. Create Email Templates

#### Contact Form Template
1. Go to **Email Templates**
2. Click **Create New Template**
3. Name it: `Contact Form Template`
4. Set the following:

**Subject:**
```
New Project Inquiry from {{from_name}}
```

**Body:**
```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>New Project Inquiry</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px;">
            🚀 New Project Inquiry
        </h2>
        
        <p>Hello,</p>
        
        <p>You have received a new project inquiry through your portfolio website:</p>
        
        <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #1e293b;">📋 Project Details</h3>
            
            <table style="width: 100%; border-collapse: collapse;">
                <tr>
                    <td style="padding: 8px 0; font-weight: bold; width: 120px;">Name:</td>
                    <td style="padding: 8px 0;">{{from_name}}</td>
                </tr>
                <tr>
                    <td style="padding: 8px 0; font-weight: bold;">Email:</td>
                    <td style="padding: 8px 0;">
                        <a href="mailto:{{from_email}}" style="color: #2563eb;">{{from_email}}</a>
                    </td>
                </tr>
                <tr>
                    <td style="padding: 8px 0; font-weight: bold;">Service Needed:</td>
                    <td style="padding: 8px 0;">{{service_needed}}</td>
                </tr>
                <tr>
                    <td style="padding: 8px 0; font-weight: bold;">Budget Range:</td>
                    <td style="padding: 8px 0;">{{budget_range}}</td>
                </tr>
            </table>
        </div>
        
        <div style="background: #fef3c7; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #f59e0b;">
            <h3 style="margin-top: 0; color: #92400e;">💬 Message</h3>
            <p style="margin: 0; white-space: pre-wrap;">{{project_message}}</p>
        </div>
        
        <div style="text-align: center; margin: 30px 0;">
            <a href="mailto:{{from_email}}?subject=Re: Project Inquiry - {{from_name}}" 
               style="background: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
                📧 Reply to {{from_name}}
            </a>
        </div>
        
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
        
        <p style="color: #6b7280; font-size: 14px; text-align: center;">
            This message was sent from your portfolio contact form at {{window.location.origin}}
        </p>
    </div>
</body>
</html>
```

5. Save the template and note down the **Template ID** (e.g., `template_xyz789`)

#### Newsletter Subscription Template
1. Create another template named `Newsletter Subscription`
2. Set the following:

**Subject:**
```
Welcome to My Newsletter! 📬
```

**Body:**
```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <title>Welcome to Newsletter</title>
</head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
    <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #2563eb; text-align: center; margin-bottom: 30px;">
            🎉 Welcome to My Newsletter!
        </h2>
        
        <p>Hello {{subscriber_name}},</p>
        
        <p>Thank you for subscribing to my newsletter! I'm excited to share valuable content with you.</p>
        
        <div style="background: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #0ea5e9;">
            <h3 style="margin-top: 0; color: #0c4a6e;">📚 What You'll Receive</h3>
            <ul style="margin: 0; padding-left: 20px;">
                <li>New blog posts on web development, travel, and lifestyle</li>
                <li>Latest projects and technical insights</li>
                <li>Career tips and personal experiences</li>
                <li>Exclusive content and behind-the-scenes updates</li>
            </ul>
        </div>
        
        <p>I typically publish new content every week, so you won't miss any updates!</p>
        
        <div style="text-align: center; margin: 30px 0;">
            <a href="{{window.location.origin}}/blog" 
               style="background: #10b981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
                📖 Read My Latest Posts
            </a>
        </div>
        
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
        
        <p style="color: #6b7280; font-size: 14px; text-align: center;">
            <strong>John Doe</strong><br>
            Full-stack Developer & Content Creator<br>
            <a href="mailto:fadnisw@gmail.com" style="color: #2563eb;">fadnisw@gmail.com</a>
        </p>
        
        <p style="color: #6b7280; font-size: 12px; text-align: center; margin-top: 20px;">
            To unsubscribe, simply reply to this email with "UNSUBSCRIBE"
        </p>
    </div>
</body>
</html>
```

### 4. Get Your Public Key
1. Go to **Account** → **API Keys**
2. Copy your **Public Key** (e.g., `user_abc123def456`)

### 5. Update Configuration
1. Open `src/lib/emailService.ts`
2. Replace the placeholder values with your actual credentials:

```typescript
const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_abc123', // Your actual service ID
  TEMPLATE_ID_CONTACT: 'template_xyz789', // Your contact template ID
  TEMPLATE_ID_NEWSLETTER: 'template_newsletter', // Your newsletter template ID
  PUBLIC_KEY: 'user_abc123def456', // Your actual public key
};
```

## 🧪 Testing

### Test Contact Form
1. Go to your portfolio's contact page
2. Fill out the form with test data
3. Click "Send Message"
4. Check your Gmail inbox (fadnisw@gmail.com)
5. You should receive a professionally formatted email

### Test Newsletter Subscription
1. Go to your blog page
2. Enter a test email in the newsletter signup
3. Click "Subscribe"
4. Check the test email inbox
5. You should receive a welcome email

## 📧 Email Templates Explained

### Contact Form Email
- **Recipient**: fadnisw@gmail.com
- **Content**: All form details in a professional format
- **Action**: Reply directly to the sender
- **Design**: Clean, professional layout with clear sections

### Newsletter Welcome Email
- **Recipient**: Subscriber's email
- **Content**: Welcome message and what to expect
- **Action**: Link to blog and contact information
- **Design**: Engaging layout with clear call-to-action

## 🔧 Advanced Features

### Blog Post Notifications
The system also includes functionality to send notifications when new blog posts are published. This would typically be used from an admin panel or automated system.

### Customization
You can customize the email templates by:
- Changing colors and styling
- Adding your logo
- Modifying the content structure
- Adding more dynamic fields

## 🚨 Important Notes

1. **Free Plan Limits**: EmailJS free plan allows 200 emails per month
2. **Rate Limiting**: Be mindful of sending too many emails quickly
3. **Spam Protection**: Ensure your templates follow email best practices
4. **Testing**: Always test with real email addresses before going live

## 🆘 Troubleshooting

### Common Issues:
1. **Emails not sending**: Check your EmailJS credentials
2. **Template not found**: Verify template IDs are correct
3. **Service connection**: Ensure Gmail service is properly connected
4. **Rate limiting**: Check your EmailJS usage limits

### Support:
- EmailJS Documentation: https://www.emailjs.com/docs/
- EmailJS Community: https://community.emailjs.com/

## ✅ Setup Checklist

- [ ] Created EmailJS account
- [ ] Connected Gmail service
- [ ] Created contact form template
- [ ] Created newsletter template
- [ ] Updated configuration in `emailService.ts`
- [ ] Tested contact form
- [ ] Tested newsletter subscription
- [ ] Verified emails are received correctly

Once you've completed this setup, your portfolio will have fully functional email capabilities for both contact form submissions and newsletter subscriptions! 🎉 