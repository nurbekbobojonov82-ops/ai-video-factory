"use client";

import { useState } from "react";

const languages = [
  "Узбекский",
  "Русский",
  "Английский",
  "Турецкий",
  "Арабский",
  "Испанский",
  "Французский",
  "Немецкий",
  "Португальский",
  "Итальянский",
  "Китайский",
  "Японский",
  "Корейский",
  "Хинди",
  "Индонезийский",
  "Персидский",
  "Польский",
  "Украинский",
  "Бенгальский",
  "Вьетнамский",
];

export default function HomePage() {
  const [topic, setTopic] = useState("");
  const [language, setLanguage] = useState("Русский");
  const [format, setFormat] = useState("16:9");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!topic.trim()) {
      setMessage("Сначала напиши тему своего будущего видео.");
      return;
    }

    setMessage(
      "Отлично! Тема, язык и формат выбраны. Генерация настоящего видео будет подключена на следующем этапе разработки."
    );
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#">
          <span className="brand-icon">✦</span>
          <span>AI VIDEO <strong>FACTORY</strong></span>
        </a>

        <nav className="navigation">
          <a href="#create">Создать видео</a>
          <a href="#how-it-works">Как это работает</a>
        </nav>

        <span className="version-label">BETA VERSION</span>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot"></span>
            AI VIDEO CREATION PLATFORM
          </div>

          <h1>
            Твоя идея.
            <br />
            <span>Твоё видео.</span>
            <br />
            Без сложностей.
          </h1>

          <p className="hero-description">
            Превращай обычный текст в увлекательные видеоролики
            с помощью искусственного интеллекта.
            Просто опиши свою идею и выбери настройки.
          </p>

          <div className="hero-benefits">
            <span>✦ Много языков</span>
            <span>✦ Разные форматы</span>
            <span>✦ AI-технологии</span>
          </div>
        </div>

        <div className="creator-card" id="create">
          <div className="card-heading">
            <div>
              <span className="card-kicker">VIDEO GENERATOR</span>
              <h2>Создай своё видео</h2>
            </div>
            <span className="sparkle">✧</span>
          </div>

          <form onSubmit={handleSubmit}>
            <label htmlFor="video-topic">
              01. О чём будет твоё видео?
            </label>

            <textarea
              id="video-topic"
              value={topic}
              onChange={(event) => {
                setTopic(event.target.value);
                setMessage("");
              }}
              placeholder="Например: удивительные тайны космоса, история Древнего Египта, красивые места планеты..."
              rows={5}
            />

            <label htmlFor="video-language">
              02. Выбери язык видео
            </label>

            <select
              id="video-language"
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
            >
              {languages.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <label>03. Формат видео</label>

            <div className="format-options">
              <button
                type="button"
                className={format === "16:9" ? "format active" : "format"}
                onClick={() => setFormat("16:9")}
              >
                <span className="format-icon landscape"></span>
                <span>
                  <strong>16:9</strong>
                  <small>YouTube</small>
                </span>
              </button>

              <button
                type="button"
                className={format === "9:16" ? "format active" : "format"}
                onClick={() => setFormat("9:16")}
              >
                <span className="format-icon portrait"></span>
                <span>
                  <strong>9:16</strong>
                  <small>Shorts / Reels</small>
                </span>
              </button>
            </div>

            <button className="create-button" type="submit">
              ✦ Создать видео
              <span>→</span>
            </button>

            {message && (
              <div className="notice" role="status">
                {message}
              </div>
            )}
          </form>

          <p className="card-footer">
            AI VIDEO FACTORY · YOUR CREATIVE SPACE
          </p>
        </div>
      </section>

      <section className="features" id="how-it-works">
        <div className="section-heading">
          <span>ПРОСТОЙ ПРОЦЕСС</span>
          <h2>От идеи до готового видео</h2>
          <p>В будущем весь процесс будет автоматизирован.</p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon">✎</div>
            <h3>01. Твоя идея</h3>
            <p>Опиши тему, на которую хочешь создать видеоролик.</p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">✧</div>
            <h3>02. Искусственный интеллект</h3>
            <p>AI подготовит сценарий, озвучку и материалы для видео.</p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">▶</div>
            <h3>03. Готовое видео</h3>
            <p>Получишь видео, которое можно будет скачать и использовать.</p>
          </article>
        </div>
      </section>

      <footer className="footer">
        <span>✦ AI VIDEO FACTORY</span>
        <span>Turn your ideas into videos.</span>
      </footer>

      <style jsx global>{`
        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          background: #0b1020;
          color: #f4f5ff;
          font-family: Arial, Helvetica, sans-serif;
        }

        button,
        textarea,
        select {
          font: inherit;
        }

        .page-shell {
          min-height: 100vh;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 15% 10%, #24265a 0, transparent 35%),
            radial-gradient(ellipse at 90% 35%, #192c4d 0, transparent 32%),
            #0b1020;
        }

        .topbar {
          max-width: 1200px;
          margin: auto;
          padding: 25px 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          border-bottom: 1px solid #ffffff12;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 11px;
          color: white;
          text-decoration: none;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 1.2px;
        }

        .brand strong {
          color: #a99aff;
        }

        .brand-icon {
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          color: white;
          font-size: 23px;
          background: linear-gradient(135deg, #8067ff, #b46bff);
        }

        .navigation {
          display: flex;
          gap: 30px;
        }

        .navigation a {
          color: #b4b9d0;
          text-decoration: none;
          font-size: 14px;
        }

        .navigation a:hover {
          color: white;
        }

        .version-label {
          padding: 9px 13px;
          color: #b8aaff;
          border: 1px solid #8067ff55;
          border-radius: 30px;
          font-size: 10px;
          letter-spacing: 1px;
        }

        .hero {
          max-width: 1200px;
          margin: auto;
          padding: 85px 28px 90px;
          display: grid;
          grid-template-columns: 1fr 0.85fr;
          align-items: center;
          gap: 65px;
        }

        .eyebrow {
          color: #b8aaff;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .eyebrow-dot {
          display: inline-block;
          width: 7px;
          height: 7px;
          margin-right: 9px;
          background: #9b83ff;
          border-radius: 50%;
        }

        .hero h1 {
          margin: 25px 0 20px;
          font-size: clamp(42px, 5.5vw, 68px);
          line-height: 1.1;
          letter-spacing: -2px;
        }

        .hero h1 span {
          color: #a995ff;
        }

        .hero-description {
          max-width: 490px;
          color: #abb2ca;
          font-size: 16px;
          line-height: 1.8;
        }

        .hero-benefits {
          margin-top: 30px;
          display: flex;
          flex-wrap: wrap;
          gap: 17px;
          color: #c6c9dd;
          font-size: 12px;
        }

        .creator-card {
          padding: 30px;
          border: 1px solid #ffffff20;
          border-radius: 22px;
          background: linear-gradient(145deg, #1a2037, #12182a);
          box-shadow: 0 25px 80px #00000050;
        }

        .card-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 28px;
        }

        .card-kicker {
          color: #a995ff;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .card-heading h2 {
          margin: 9px 0 0;
          font-size: 23px;
        }

        .sparkle {
          font-size: 38px;
          color: #b9a9ff;
        }

        .creator-card label {
          display: block;
          margin: 20px 0 10px;
          color: #e0e2f0;
          font-size: 13px;
          font-weight: 600;
        }

        .creator-card textarea,
        .creator-card select {
          width: 100%;
          padding: 14px;
          color: white;
          background: #0c1223;
          border: 1px solid #ffffff20;
          border-radius: 11px;
          outline: none;
        }

        .creator-card textarea {
          min-height: 120px;
          resize: vertical;
          line-height: 1.6;
        }

        .creator-card textarea::placeholder {
          color: #757d98;
        }

        .creator-card textarea:focus,
        .creator-card select:focus {
          border-color: #967fff;
        }

        .creator-card select option {
          color: white;
          background: #151c30;
        }

        .format-options {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .format {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          color: #e0e2f0;
          text-align: left;
          background: #0c1223;
          border: 1px solid #ffffff20;
          border-radius: 11px;
          cursor: pointer;
        }

        .format.active {
          border-color: #a48dff;
          background: #302758;
        }

        .format-icon {
          display: block;
          border: 2px solid #a995ff;
          border-radius: 3px;
        }

        .landscape {
          width: 28px;
          height: 19px;
        }

        .portrait {
          width: 16px;
          height: 27px;
        }

        .format strong,
        .format small {
          display: block;
        }

        .format small {
          margin-top: 4px;
          color: #979fba;
          font-size: 10px;
        }

        .create-button {
          width: 100%;
          margin-top: 23px;
          padding: 16px 19px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: white;
          background: linear-gradient(100deg, #7658ed, #a365f0);
          border: 0;
          border-radius: 11px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.2s;
        }

        .create-button:hover {
          opacity: 0.9;
          transform: translateY(-2px);
        }

        .create-button span {
          font-size: 20px;
        }

        .notice {
          margin-top: 16px;
          padding: 13px;
          color: #d9d2ff;
          background: #7658ed20;
          border: 1px solid #967fff55;
          border-radius: 10px;
          font-size: 12px;
          line-height: 1.6;
        }

        .card-footer {
          margin: 22px 0 0;
          color: #747d98;
          text-align: center;
          font-size: 9px;
          letter-spacing: 1.5px;
        }

        .features {
          padding: 75px 28px 90px;
          background: #10172a;
          border-top: 1px solid #ffffff10;
        }

        .section-heading {
          text-align: center;
        }

        .section-heading > span {
          color: #a995ff;
          font-size: 10px;
          letter-spacing: 2px;
        }

        .section-heading h2 {
          margin: 14px 0 10px;
          font-size: clamp(27px, 4vw, 38px);
        }

        .section-heading p {
          color: #9da5bf;
          font-size: 14px;
        }

        .feature-grid {
          max-width: 1100px;
          margin: 40px auto 0;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        .feature-card {
          padding: 27px;
          background: #171f34;
          border: 1px solid #ffffff12;
          border-radius: 16px;
        }

        .feature-icon {
          width: 45px;
          height: 45px;
          display: grid;
          place-items: center;
          color: #c0b3ff;
          background: #8067ff25;
          border-radius: 13px;
          font-size: 22px;
        }

        .feature-card h3 {
          margin: 20px 0 10px;
          font-size: 17px;
        }

        .feature-card p {
          margin: 0;
          color: #9da5bf;
          font-size: 13px;
          line-height: 1.7;
        }

        .footer {
          max-width: 1150px;
          margin: auto;
          padding: 25px 28px;
          display: flex;
          justify-content: space-between;
          gap: 15px;
          color: #858da7;
          font-size: 11px;
        }

        .footer span:first-child {
          color: #b8aaff;
          font-weight: 700;
          letter-spacing: 1px;
        }

        @media (max-width: 850px) {
          .hero {
            grid-template-columns: 1fr;
            gap: 45px;
            padding-top: 60px;
          }

          .creator-card {
            max-width: 600px;
            width: 100%;
            margin: auto;
          }
        }

        @media (max-width: 600px) {
          .topbar {
            flex-wrap: wrap;
            padding: 18px;
          }

          .navigation {
            order: 3;
            width: 100%;
            justify-content: center;
            gap: 20px;
          }

          .version-label {
            font-size: 9px;
          }

          .hero {
            padding: 50px 18px 65px;
          }

          .creator-card {
            padding: 22px 17px;
          }

          .feature-grid {
            grid-template-columns: 1fr;
          }

          .features {
            padding: 60px 18px;
          }

          .footer {
            padding: 22px 18px;
            flex-direction: column;
            align-items: center;
          }
        }
      `}</style>
    </main>
  );
}
