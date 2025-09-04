// pages/privacy-policy.tsx
import React from "react";

const PrivacyPolicy = () => {
  return (
    <main className="bg-white text-gray-800 min-h-screen px-4 py-10 sm:px-8 lg:px-32">
      <h1 className="text-3xl sm:text-4xl font-bold text-blue-600 mb-8 text-center">
        Privacy Policy
      </h1>

      <section className="space-y-6 text-justify">
        <p>
          At Block Synergy Technology Limited, we value and respect your privacy. This Privacy Policy explains how we collect, use,
          share, and protect your information when you interact with our website, services, and digital platforms. By using our platform,
          you agree to the practices outlined in this policy.
        </p>

        <h2 className="text-2xl font-semibold text-blue-500 mt-10">1. What We Do</h2>
        <p>
          Block Synergy is a Deep Tech company focused on delivering intelligent systems built on blockchain, AI, IoT, and scalable infrastructure.
          Our platform enables enterprises and partners to explore, request, and deploy cutting-edge digital solutions.
        </p>

        <h2 className="text-2xl font-semibold text-blue-500 mt-10">2. Information We Collect</h2>

        <h3 className="text-xl font-semibold mt-6">a. Information You Provide</h3>
        <ul className="list-disc list-inside space-y-2 pl-4">
          <li>Name, email address, phone number, and professional details upon registration or contact.</li>
          <li>For business partners: details such as company profile, technical documentation, ID verification, and billing info.</li>
          <li>Messages, support inquiries, or content shared via forms, chat, or email.</li>
          <li>Referrals or contact information for teams or partners you invite.</li>
        </ul>

        <h3 className="text-xl font-semibold mt-6">b. Information Collected Automatically</h3>
        <ul className="list-disc list-inside space-y-2 pl-4">
          <li>Device and access data (e.g., IP address, location, browser type, device model).</li>
          <li>Log files, navigation behavior, referral URLs, and interaction patterns.</li>
          <li>Cookies, tracking pixels, and analytics tools to improve user experience.</li>
        </ul>

        <h3 className="text-xl font-semibold mt-6">c. Messaging & Community Content</h3>
        <ul className="list-disc list-inside space-y-2 pl-4">
          <li>Direct messages between clients, collaborators, or vendors.</li>
          <li>Feedback, reviews, or testimonials (if submitted publicly or with consent).</li>
        </ul>

        <h2 className="text-2xl font-semibold text-blue-500 mt-10">3. How We Use Your Information</h2>
        <ul className="list-disc list-inside space-y-2 pl-4">
          <li>To create, manage, and support your account or project.</li>
          <li>To match enterprise needs with relevant solutions and partners.</li>
          <li>To improve platform performance, usability, and security.</li>
          <li>To send transactional updates and relevant service communication.</li>
          <li>To deliver marketing or product updates (with opt-out options).</li>
          <li>To meet legal and regulatory requirements.</li>
        </ul>

        <h2 className="text-2xl font-semibold text-blue-500 mt-10">4. How We Share Your Information</h2>
        <p>
          We do not sell or rent your personal information. However, we may share data under the following conditions:
        </p>
        <ul className="list-disc list-inside space-y-2 pl-4">
          <li>With project partners, solution vendors, or service providers involved in delivery.</li>
          <li>With verified third-party providers (e.g., cloud hosting, analytics, payment processors).</li>
          <li>When required by law, regulation, or security investigations.</li>
          <li>As part of a merger, acquisition, or business reorganization.</li>
        </ul>

        <h2 className="text-2xl font-semibold text-blue-500 mt-10">5. How We Protect Your Data</h2>
        <p>
          We implement robust security protocols including SSL encryption, firewalls, access controls, and secure infrastructure.
          While we take all reasonable precautions, no system can be 100% secure. You are responsible for protecting your login
          credentials and account access.
        </p>

        <h2 className="text-2xl font-semibold text-blue-500 mt-10">6. Your Privacy Choices</h2>
        <ul className="list-disc list-inside space-y-2 pl-4">
          <li>You may update or correct your information anytime through your account dashboard.</li>
          <li>Cookie preferences can be managed via browser settings or on-site prompts.</li>
          <li>You may request access, correction, or deletion of your personal data by contacting us.</li>
        </ul>

        <h2 className="text-2xl font-semibold text-blue-500 mt-10">7. External Links and Third Parties</h2>
        <p>
          Our platform may include links to third-party websites or services. Block Synergy is not responsible for their privacy
          practices, and we recommend reviewing their individual privacy policies.
        </p>

        <h2 className="text-2xl font-semibold text-blue-500 mt-10">8. Updates to This Policy</h2>
        <p>
          This Privacy Policy may be updated periodically. We will notify users of major changes through the platform or via email.
          Continued use of our services indicates your acceptance of the updated policy.
        </p>

        {/* <h2 className="text-2xl font-semibold text-blue-500 mt-10">9. Contact Us</h2>
        <p>
          If you have any questions or concerns about this policy or your data, please contact us at:{" "}
          <a className="text-blue-600 underline" href="mailto:info@blocksynergytech.com">
            info@blocksynergytech.com
          </a>
        </p> */}

        <p className="mt-10 text-sm text-gray-500 text-center">
          © Copyright 2021 All rights reserved Block Synergy Technology Limited
        </p>
      </section>
    </main>
  );
};

export default PrivacyPolicy;
