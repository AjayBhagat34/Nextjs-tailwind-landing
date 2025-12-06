export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }
  try {
    const { name, email, message } = req.body
    // For demo: log to server console (Vercel logs). In production, integrate an email API (SendGrid, Mailgun) or store in DB.
    console.log('Contact form received:', { name, email, message })
    // TODO: add real sending here
    return res.status(200).json({ message: 'Received' })
  } catch (err) {
    console.error(err)
    return res.status(500).json({ message: 'Server error' })
  }
}
