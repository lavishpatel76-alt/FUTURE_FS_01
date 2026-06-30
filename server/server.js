import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import nodemailer from 'nodemailer'
import db from './db.js'

// Load environment variables
dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Portfolio backend is running.' })
})

// Contact Form submission handler
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body

  // Validation checks
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields (name, email, subject, message) are required.' })
  }

  // Insert into SQLite database
  const query = `INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)`
  
  db.run(query, [name, email, subject, message], function (err) {
    if (err) {
      console.error('Failed to save contact message to database:', err.message)
      return res.status(500).json({ error: 'Failed to record your message. Please try again.' })
    }
    
    console.log(`Message saved to database with ID: ${this.lastID}`)

    // Dispatch email notification if SMTP is configured
    const smtpUser = process.env.SMTP_USER
    const smtpPass = process.env.SMTP_PASS

    if (smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: process.env.SMTP_SECURE === 'true', // true for 465, false for 587
        auth: {
          user: smtpUser,
          pass: smtpPass
        }
      })

      const recipient = process.env.CONTACT_RECIPIENT || smtpUser

      const mailOptions = {
        from: `"${name}" <${smtpUser}>`, // Send from authenticated SMTP user to avoid spoofing rejections
        replyTo: email,                  // Replies route to actual submitter
        to: recipient,
        subject: `[Portfolio Alert] ${subject}`,
        text: `You have received a new message from your portfolio contact form:\n\n` +
              `Sender: ${name}\n` +
              `Email: ${email}\n` +
              `Subject: ${subject}\n\n` +
              `Message:\n${message}\n\n` +
              `--- Recorded in portfolio.db ---`
      }

      transporter.sendMail(mailOptions, (mailErr, info) => {
        if (mailErr) {
          console.error('Nodemailer email transmission failed:', mailErr.message)
        } else {
          console.log('Email alert transmitted successfully:', info.response)
        }
      })
    } else {
      console.log('SMTP credentials not configured in .env; skipping email alert.')
    }

    // Return success response to client immediately (without blocking on email transmission)
    return res.status(201).json({ 
      success: true, 
      message: 'Message received and stored successfully.',
      messageId: this.lastID
    })
  })
})

// Listen on configured port
app.listen(PORT, () => {
  console.log(`Portfolio server is running on http://localhost:${PORT}`)
})
