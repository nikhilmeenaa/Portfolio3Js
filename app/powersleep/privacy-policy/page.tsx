"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowLeft, Shield, Lock, EyeOff, UserX } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function PrivacyPolicy() {
  const [mounted, setMounted] = useState(false);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const privacyPoints = [
    {
      icon: <Shield size={32} />,
      title: "No Data Collection",
      description: "PowerSleep does not collect, store, or transmit any of your personal data or usage information.",
    },
    {
      icon: <Lock size={32} />,
      title: "No Login Required",
      description: "The app is completely open and accessible to all users. No account creation, no login, no credentials needed.",
    },
    {
      icon: <EyeOff size={32} />,
      title: "No Tracking",
      description: "We do not track your activities, app usage patterns, or any behavioral data. Your privacy is fully respected.",
    },
    {
      icon: <UserX size={32} />,
      title: "No Ads, No Sharing",
      description: "PowerSleep is completely ad-free and does not share any data with third parties. There's nothing to share because we don't collect anything.",
    },
  ];

  return (
    <main className="relative min-h-screen">
      <div className="section-padding">
        <div className="container-max">
          <motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            {/* Header */}
            <motion.div variants={itemVariants} className="mb-8">
              <Link
                href="/"
                className="inline-flex items-center space-x-2 text-white/80 hover:text-white transition-colors mb-6 group"
              >
                <ArrowLeft
                  size={20}
                  className="group-hover:-translate-x-1 transition-transform"
                />
                <span>Back to Home</span>
              </Link>
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
                PowerSleep{" "}
                <span className="text-gradient">Privacy Policy</span>
              </h1>
              <p className="text-xl text-white/80 max-w-3xl">
                Your privacy matters to us. Here's how PowerSleep protects it.
              </p>
            </motion.div>

            {/* App Description */}
            <motion.div
              variants={itemVariants}
              className="glass-effect rounded-2xl p-8 mb-12"
            >
              <h2 className="text-3xl font-bold text-white mb-4">
                About PowerSleep
              </h2>
              <div className="text-white/90 leading-relaxed space-y-4">
                <p>
                  PowerSleep is a bedtime enforcement application designed to
                  help you maintain a healthy sleep schedule and avoid
                  distractions during your rest time.
                </p>
                <p>
                  With PowerSleep, you can:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Select your preferred bedtime and wake-up time</li>
                  <li>
                    Choose which apps you want to allow during your sleep hours
                  </li>
                  <li>
                    Restrict access to distracting apps, helping you maintain
                    focus on rest and avoid late-night screen time
                  </li>
                </ul>
                <p>
                  Our goal is to help you achieve peaceful, uninterrupted sleep
                  by providing you with tools to manage your digital
                  distractions effectively.
                </p>
              </div>
            </motion.div>

            {/* Privacy Commitment */}
            <motion.div variants={itemVariants} className="mb-12">
              <h2 className="text-4xl font-bold text-white mb-8 text-center">
                Our Privacy <span className="text-gradient">Commitment</span>
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {privacyPoints.map((point, index) => (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="glass-effect rounded-xl p-6 hover-lift"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="text-blue-400 mb-4">{point.icon}</div>
                    <h3 className="text-xl font-bold text-white mb-3">
                      {point.title}
                    </h3>
                    <p className="text-white/80 leading-relaxed">
                      {point.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Detailed Privacy Policy */}
            <motion.div variants={itemVariants} className="glass-effect rounded-2xl p-8">
              <h2 className="text-3xl font-bold text-white mb-6">
                Privacy Policy Details
              </h2>
              <div className="text-white/90 leading-relaxed space-y-6">
                <section>
                  <h3 className="text-2xl font-semibold text-white mb-3">
                    1. Data Collection
                  </h3>
                  <p>
                    <strong className="text-white">We do not collect any data.</strong>{" "}
                    PowerSleep operates entirely locally on your device. We do
                    not collect, store, or transmit any personal information,
                    app usage data, sleep schedules, or any other user data.
                  </p>
                </section>

                <section>
                  <h3 className="text-2xl font-semibold text-white mb-3">
                    2. Account & Authentication
                  </h3>
                  <p>
                    PowerSleep requires no user accounts, no login credentials,
                    and no registration process. The app is completely open and
                    accessible to everyone, ensuring that there is no personal
                    information associated with your usage.
                  </p>
                </section>

                <section>
                  <h3 className="text-2xl font-semibold text-white mb-3">
                    3. Third-Party Services
                  </h3>
                  <p>
                    PowerSleep does not integrate with any third-party analytics
                    services, advertising networks, or data brokers. We do not
                    use cookies, trackers, or any other monitoring technologies.
                  </p>
                </section>

                <section>
                  <h3 className="text-2xl font-semibold text-white mb-3">
                    4. Advertising
                  </h3>
                  <p>
                    PowerSleep is completely ad-free. We do not display any
                    advertisements, sponsored content, or promotional materials
                    within the application.
                  </p>
                </section>

                <section>
                  <h3 className="text-2xl font-semibold text-white mb-3">
                    5. Data Sharing
                  </h3>
                  <p>
                    Since we do not collect any data, there is nothing to share.
                    PowerSleep does not share, sell, or disclose any information
                    to third parties, partners, or affiliates.
                  </p>
                </section>

                <section>
                  <h3 className="text-2xl font-semibold text-white mb-3">
                    6. Local Data Storage
                  </h3>
                  <p>
                    All settings you configure within PowerSleep (such as
                    bedtime, wake-up time, and app selections) are stored
                    locally on your device only. This data never leaves your
                    device and is not accessible to us or any third parties.
                  </p>
                </section>

                <section>
                  <h3 className="text-2xl font-semibold text-white mb-3">
                    7. Changes to This Policy
                  </h3>
                  <p>
                    If we ever make changes to our privacy practices, we will
                    update this policy accordingly. However, our core commitment
                    to privacy will always remain: no data collection, no
                    tracking, and complete user privacy.
                  </p>
                </section>

                <section>
                  <h3 className="text-2xl font-semibold text-white mb-3">
                    8. Contact Us
                  </h3>
                  <p>
                    If you have any questions or concerns about this privacy
                    policy, please feel free to reach out. We are committed to
                    transparency and will be happy to address any inquiries.
                  </p>
                </section>
              </div>
            </motion.div>

            {/* Footer */}
            <motion.div
              variants={itemVariants}
              className="mt-12 text-center text-white/60"
            >
              <p>Last Updated: {new Date().toLocaleDateString()}</p>
              <p className="mt-2">
                PowerSleep - Helping you sleep better, one night at a time.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}

