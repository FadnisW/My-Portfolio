import emailjs from '@emailjs/browser';

// EmailJS Configuration
// You'll need to replace these with your actual EmailJS credentials
const EMAILJS_CONFIG = {
  SERVICE_ID: 'YOUR_EMAILJS_SERVICE_ID', // Replace with your EmailJS service ID
  TEMPLATE_ID_CONTACT: 'YOUR_CONTACT_TEMPLATE_ID', // Replace with your contact template ID
  TEMPLATE_ID_NEWSLETTER: 'YOUR_NEWSLETTER_TEMPLATE_ID', // Replace with your newsletter template ID
  PUBLIC_KEY: 'YOUR_EMAILJS_PUBLIC_KEY', // Replace with your EmailJS public key
};

// Initialize EmailJS
emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);

export interface ContactFormData {
  name: string;
  email: string;
  service: string;
  budget: string;
  message: string;
}

export interface NewsletterSubscription {
  email: string;
  name?: string;
}

/**
 * Send contact form email
 * Sends a professional email with all form details to fadnisw@gmail.com
 */
export const sendContactEmail = async (formData: ContactFormData): Promise<{ success: boolean; message: string }> => {
  try {
    const templateParams = {
      to_email: 'fadnisw@gmail.com',
      from_name: formData.name,
      from_email: formData.email,
      service_needed: formData.service,
      budget_range: formData.budget,
      project_message: formData.message,
      reply_to: formData.email,
    };

    const response = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID_CONTACT,
      templateParams
    );

    if (response.status === 200) {
      return {
        success: true,
        message: 'Thank you! Your message has been sent successfully. I\'ll get back to you within 24 hours.'
      };
    } else {
      throw new Error('Failed to send email');
    }
  } catch (error) {
    console.error('Error sending contact email:', error);
    return {
      success: false,
      message: 'Sorry, there was an error sending your message. Please try again or contact me directly at fadnisw@gmail.com'
    };
  }
};

/**
 * Send newsletter subscription email
 * Sends a welcome email to new subscribers
 */
export const sendNewsletterSubscription = async (subscription: NewsletterSubscription): Promise<{ success: boolean; message: string }> => {
  try {
    const templateParams = {
      to_email: subscription.email,
      subscriber_name: subscription.name || 'there',
      reply_to: 'fadnisw@gmail.com',
    };

    const response = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID_NEWSLETTER,
      templateParams
    );

    if (response.status === 200) {
      return {
        success: true,
        message: 'Thank you for subscribing! You\'ll receive updates about new blog posts and insights.'
      };
    } else {
      throw new Error('Failed to send subscription email');
    }
  } catch (error) {
    console.error('Error sending newsletter subscription:', error);
    return {
      success: false,
      message: 'Sorry, there was an error with your subscription. Please try again.'
    };
  }
};

/**
 * Send new blog post notification to all subscribers
 * This would typically be called from an admin panel or automated system
 */
export const sendBlogPostNotification = async (
  blogPost: {
    title: string;
    excerpt: string;
    slug: string;
    category: string;
  },
  subscribers: string[]
): Promise<{ success: boolean; message: string }> => {
  try {
    const blogUrl = `${window.location.origin}/blog/${blogPost.slug}`;
    
    const templateParams = {
      to_email: subscribers.join(','), // EmailJS can handle multiple recipients
      blog_title: blogPost.title,
      blog_excerpt: blogPost.excerpt,
      blog_category: blogPost.category,
      blog_url: blogUrl,
      reply_to: 'fadnisw@gmail.com',
    };

    const response = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID_NEWSLETTER,
      templateParams
    );

    if (response.status === 200) {
      return {
        success: true,
        message: `Blog post notification sent to ${subscribers.length} subscribers.`
      };
    } else {
      throw new Error('Failed to send blog post notification');
    }
  } catch (error) {
    console.error('Error sending blog post notification:', error);
    return {
      success: false,
      message: 'Failed to send blog post notification to subscribers.'
    };
  }
};

/**
 * Setup instructions for EmailJS configuration
 */
export const getEmailJSSetupInstructions = () => {
  return `
    To set up EmailJS for your portfolio:

    1. Go to https://www.emailjs.com/ and create a free account
    2. Create a new Email Service (Gmail recommended)
    3. Create two email templates:
       
       CONTACT FORM TEMPLATE:
       - Subject: New Project Inquiry from {{from_name}}
       - Body:
         Hello,
         
         You have received a new project inquiry:
         
         Name: {{from_name}}
         Email: {{from_email}}
         Service Needed: {{service_needed}}
         Budget Range: {{budget_range}}
         
         Message:
         {{project_message}}
         
         Please respond to: {{from_email}}
         
         Best regards,
         Your Portfolio Website
       
       NEWSLETTER TEMPLATE:
       - Subject: Welcome to My Newsletter!
       - Body:
         Hello {{subscriber_name}},
         
         Thank you for subscribing to my newsletter! You'll receive updates about:
         - New blog posts on web development, travel, and lifestyle
         - Latest projects and insights
         - Career tips and personal experiences
         
         Stay tuned for valuable content!
         
         Best regards,
         John Doe
         
         To unsubscribe, reply with "UNSUBSCRIBE"
     
    4. Get your Service ID, Template IDs, and Public Key
    5. Replace the placeholder values in this file with your actual credentials
    6. Test the functionality
  `;
}; 