"use client";

import { useState } from "react";

export function EnquiryForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    console.log("Form submission data:", data);
    setSent(true);
    event.currentTarget.reset();
  }

  return (
    <form id="enquiry-form" onSubmit={onSubmit}>
      <p className="form-success" id="form-success" style={{ display: sent ? "block" : "none" }}>
        Thank you for your enquiry. We will get back to you shortly.
      </p>
      <div>
        <label htmlFor="fullName">Full Name</label>
        <input type="text" id="fullName" name="fullName" required />
      </div>
      <div>
        <label htmlFor="phone">Phone Number</label>
        <input type="tel" id="phone" name="phone" required />
      </div>
      <div>
        <label htmlFor="email">Email Address</label>
        <input type="email" id="email" name="email" required />
      </div>
      <div>
        <label htmlFor="projectType">Project Type</label>
        <select id="projectType" name="projectType" required defaultValue="">
          <option value="" disabled>Select an option</option>
          <option value="Residential Villa">Residential Villa</option>
          <option value="Boutique Hotel/Resort">Boutique Hotel/Resort</option>
          <option value="Restaurant">Restaurant</option>
          <option value="Commercial Building">Commercial Building</option>
          <option value="Other">Other</option>
        </select>
      </div>
      <div>
        <label htmlFor="location">Project Location</label>
        <input type="text" id="location" name="location" required />
      </div>
      <div>
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required />
      </div>
      <button className="submit" type="submit">Send Enquiry</button>
    </form>
  );
}
