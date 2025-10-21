type Props = { name: string; email: string; message: string };

export default function ContactEmail({ name, email, message }: Props) {
  return (
    <html>
      <body>
        <table width="100%" cellPadding="0" cellSpacing="0" style={{ fontFamily: 'Inter, Arial, sans-serif', background: '#0b0b10', color: '#e8e8f0', padding: 24 }}>
          <tbody>
            <tr>
              <td>
                <h2 style={{ margin: 0, color: '#c4c8ff' }}>New Portfolio Message</h2>
                <p style={{ opacity: .85 }}>You received a new message via the portfolio contact form.</p>

                <div style={{ marginTop: 16, padding: 16, background: '#11121a', borderRadius: 12, border: '1px solid rgba(255,255,255,.06)' }}>
                  <p><strong>Name:</strong> {name}</p>
                  <p><strong>Email:</strong> {email}</p>
                  <p style={{ whiteSpace: 'pre-wrap' }}><strong>Message:</strong><br />{message}</p>
                </div>

                <p style={{ marginTop: 24, opacity: .65, fontSize: 12 }}>© {new Date().getFullYear()} Manikanta</p>
              </td>
            </tr>
          </tbody>
        </table>
      </body>
    </html>
  );
}