# Password Intelligence

A modern **real-time password intelligence tool** built with **Next.js** that helps users create stronger passwords by analyzing password strength, estimating crack time, calculating entropy, and checking whether a password has appeared in known data breaches—all **without ever exposing the actual password**.

## Features

* **Real-time password analysis**

  * Instant feedback as you type
  * Password strength scoring
  * Entropy calculation

* **Crack time estimation**

  * Estimates how long different attack methods would take to crack a password
  * Provides easy-to-understand security insights

* **Data breach detection**

  * Uses the **Have I Been Pwned** k-Anonymity API
  * Checks whether a password has been exposed in known breaches
  * Your complete password is **never sent over the network**

* **Security recommendations**

  * Highlights weaknesses
  * Suggests improvements for stronger passwords

* **Modern UI**

  * Responsive design
  * Built with Next.js App Router
  * Fast and interactive experience

---

## Tech Stack

* **Framework:** Next.js
* **Language:** TypeScript
* **React**
* **Tailwind CSS**
* **Have I Been Pwned (HIBP) API** using the k-Anonymity model

---

## Getting Started

### Prerequisites

* Node.js 18+
* npm (or yarn, pnpm, bun)

### Installation

Clone the repository:

```bash
git clone https://github.com/SayyedMudassir2/password-intelligence.git
```

Navigate into the project:

```bash
cd password-intelligence
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:3000
```

---

## 🌐 Live Demo

Try the application here:

https://password-intelligence.vercel.app/

---

## Project Structure

```
.
├── app/              # Next.js App Router pages
├── components/       # Reusable UI components
├── hooks/            # Custom React hooks
├── lib/              # Utility functions and helpers
├── data/             # Static data and configuration
├── public/           # Static assets
└── actions/          # Server actions
```

---

## Privacy First

Password Intelligence follows a **privacy-first** approach.

* Passwords are analyzed locally whenever possible.
* Breach detection uses the **k-Anonymity** protocol.
* The full password is never transmitted to external services.
* Only a partial SHA-1 hash prefix is used during breach checks.

This ensures your password remains private while still allowing secure breach verification.

---

## Password Metrics

The application provides insights such as:

* Password strength
* Entropy (bits)
* Estimated crack time
* Character diversity
* Password length analysis
* Known breach detection
* Actionable security recommendations

---

## Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new feature branch

```bash
git checkout -b feature/my-feature
```

3. Commit your changes

```bash
git commit -m "Add my feature"
```

4. Push your branch

```bash
git push origin feature/my-feature
```

5. Open a Pull Request

---

## License

This project is licensed under the MIT License. Feel free to use, modify, and distribute it according to the license terms.

---

## Author

**Mudassir Sayyed**

GitHub: https://github.com/SayyedMudassir2

---

## Support

If you found this project useful, consider giving it a ⭐ on GitHub. It helps others discover the project and supports future development.
