"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What states do you serve GLP-1 programs?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  },
  {
    question: "Do you take insurance?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
  {
    question: "What medications do your doctors prescribe?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
  {
    question: 'What is Lttl\'s "Same Price at Every Dose" guarantee?',
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
  {
    question: "Do your plans include prescriptions and medications?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
  {
    question: "Can I use my FSA/HSA?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
];

function PlusIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 5v14M5 12h14" stroke="#171717" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14" stroke="#171717" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      onClick={() => setOpen((prev) => !prev)}
      style={{
        borderRadius: 16,
        border: "1px solid rgba(0,0,0,0.05)",
        background: "#FFFFFF",
        cursor: "pointer",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "24px",
          minHeight: 83,
        }}
      >
        <span
          className="text-[20px] md:text-[28px]"
          style={{
            fontFamily: "Outfit, sans-serif",
            fontWeight: 500,
            lineHeight: "100%",
            color: "#171717",
          }}
        >
          {question}
        </span>
        <span className="shrink-0 ml-4">
          {open ? <MinusIcon /> : <PlusIcon />}
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateRows: open ? "1fr" : "0fr",
          transition: "grid-template-rows 0.35s ease",
        }}
      >
        <div style={{ overflow: "hidden" }}>
          <p
            className="text-[16px] md:text-[20px]"
            style={{
              fontFamily: "Outfit, sans-serif",
              fontWeight: 400,
              lineHeight: "150%",
              color: "#7C8268",
              margin: 0,
              padding: "0 24px 24px",
            }}
          >
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQSection() {
  return (
    <section
      style={{
        backgroundColor: "#F9F9F9",
        border: "1px solid rgba(0,0,0,0.05)",
        padding: "100px 260px",
      }}
      className="w-full faq-section"
    >
      <h2
        className="text-[32px] md:text-[60px]"
        style={{
          fontFamily: "Outfit, sans-serif",
          fontWeight: 600,
          lineHeight: "110%",
          color: "#171717",
          marginBottom: 40,
          textAlign: "center",
        }}
      >
        Your Questions,{" "}
        <em style={{ fontStyle: "italic", fontWeight: 400 }}>Answered</em>
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
        {faqs.map((faq) => (
          <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
        ))}
      </div>
    </section>
  );
}
