// app/actions.js

const { Resend } = require('resend');

const resend = new Resend(process.env.RESEND_API_KEY);

async function sendContactEmail(prevState, formData) {
  // ← Add prevState here (can be ignored for now)

  // Safety check – prevents crash when called without formData
  if (!formData) {
    return { error: 'No form data received' };
  }

  const name = formData.get('name');
  const email = formData.get('email');
  const message = formData.get('message');

  // Very basic validation
  if (!name || !email || !message) {
    return { error: 'Please fill all fields' };
  }

  if (!email.includes('@')) {
    return { error: 'Invalid email address' };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: 'Contact Form <onboarding@resend.dev>',
      to: ['shahabbhutto15@gmail.com'],          // ← change to your real email
      subject: `New contact from ${name}`,
      text: `
You received a new message:

Name: ${name}
Email: ${email}

Message:
${message}
      `.trim(),
    });

    if (error) {
      console.error('Resend error:', error);
      return { error: 'Failed to send — please try again later' };
    }

    console.log('Email sent!', data);
    return { success: true };
  } catch (err) {
    console.error('Server error:', err);
    return { error: 'Something went wrong on our side' };
  }
}

module.exports = { sendContactEmail };