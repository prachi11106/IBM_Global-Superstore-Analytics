
import { useState } from "react";
import "./App.css";

const dashboardUrl =
  "https://us3.ca.analytics.ibm.com/bi/?perspective=dashboard&pathRef=.my_folders%2Fendsem%2Bproject&closeWindowOnLastView=true&ui_appbar=false&ui_navbar=false&shareMode=embedded&action=view&mode=dashboard&subView=model000001a1e5014cec_00000002&nav_filter=true";

const storyUrl =
  "https://us3.ca.analytics.ibm.com/bi/?perspective=story&pathRef=.my_folders%2Fendsem%2Bstory&closeWindowOnLastView=true&ui_appbar=false&ui_navbar=false&shareMode=embedded&action=view&sceneId=model000001a201c5a6d1_00000000&sceneTime=0&nav_filter=true";


function App() {
  const [activePage, setActivePage] = useState("Home");

  const navigation = ["Home", "Dashboard", "Story", "Insights", "About"];

  const stats = [
    { label: "Total Sales", value: "Explore Data", icon: "↗" },
    { label: "Total Profit", value: "Explore Data", icon: "◈" },
    { label: "Total Orders", value: "Explore Data", icon: "▤" },
    { label: "Global Reach", value: "Explore Data", icon: "◎" }
  ];

  const openCognos = activePage === "Dashboard" ? dashboardUrl : storyUrl;

  return (
    <div className="website">
      <nav className="navbar">
        <div className="logo" onClick={() => setActivePage("Home")}>
          <span className="logo-icon">I.</span>
          <span>INSIGHT<span className="logo-dot">.</span></span>
        </div>

        <div className="nav-links">
          {navigation.map((item) => (
            <button
              key={item}
              className={activePage === item ? "nav-link active" : "nav-link"}
              onClick={() => setActivePage(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <button className="contact-btn" onClick={() => setActivePage("About")}>
          Explore Project ↗
        </button>
      </nav>

      {activePage === "Home" && (
        <>
          <section className="hero">
            <div className="hero-content">
              <div className="eyebrow">
                <span className="live-dot"></span>
                BUSINESS INTELLIGENCE PROJECT
              </div>

              <h1>
                Turning Retail Data
                <br />
                Into <span>Business Insights.</span>
              </h1>

              <p>
                Explore global retail performance through interactive
                dashboards, data analysis and visual storytelling.
                Discover patterns, understand performance and uncover
                meaningful business insights.
              </p>

              <div className="hero-buttons">
                <button
                  className="primary-btn"
                  onClick={() => setActivePage("Dashboard")}
                >
                  Explore Dashboard ↗
                </button>

                <button
                  className="secondary-btn"
                  onClick={() => setActivePage("Story")}
                >
                  View Analytics Story →
                </button>
              </div>

              <div className="hero-caption">
                <span>DATA-DRIVEN DECISIONS</span>
                <span>•</span>
                <span>GLOBAL SUPERSTORE</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="visual-top">
                <div>
                  <span className="visual-label">ANALYTICS OVERVIEW</span>
                  <h3>Retail Performance</h3>
                </div>
                <span className="visual-menu">•••</span>
              </div>

              <div className="visual-chart">
                <div className="chart-y-labels">
                  <span>100%</span>
                  <span>75%</span>
                  <span>50%</span>
                  <span>25%</span>
                  <span>0%</span>
                </div>

                <div className="bars">
                  {[42, 68, 52, 85, 62, 95, 73, 58, 88, 70, 98, 79].map(
                    (height, index) => (
                      <div
                        className="bar"
                        key={index}
                        style={{ height: `${height}%` }}
                      />
                    )
                  )}
                </div>
              </div>

              <div className="chart-months">
                {["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(month => (
                    <span key={month}>{month}</span>
                  ))}
              </div>

              <div className="visual-footer">
                <span><i className="legend-dot"></i> Performance visualization</span>
                <span>Sample design</span>
              </div>
            </div>
          </section>

          <section className="stats-section">
            <div className="section-heading">
              <span className="section-tag">PROJECT OVERVIEW</span>
              <h2>Explore the Bigger Picture.</h2>
              <p>
                A closer look at retail performance through data visualization.
              </p>
            </div>

            <div className="stats-grid">
              {stats.map((stat) => (
                <div className="stat-card" key={stat.label}>
                  <div className="stat-icon">{stat.icon}</div>
                  <span>{stat.label}</span>
                  <h3>{stat.value}</h3>
                  <small>Available in the interactive dashboard</small>
                </div>
              ))}
            </div>
          </section>

          <section className="features-section">
            <div className="section-heading">
              <span className="section-tag">EXPLORE THE PROJECT</span>
              <h2>From Data to Discovery.</h2>
            </div>

            <div className="feature-grid">
              <div className="feature-card dashboard-card">
                <span className="feature-number">01 / DASHBOARD</span>
                <div>
                  <h3>Interactive Dashboard</h3>
                  <p>
                    Explore visual reports and understand key dimensions
                    of global retail performance.
                  </p>
                  <button onClick={() => setActivePage("Dashboard")}>
                    Explore Dashboard ↗
                  </button>
                </div>
              </div>

              <div className="feature-card story-card">
                <span className="feature-number">02 / STORY</span>
                <div>
                  <h3>Analytics Story</h3>
                  <p>
                    Follow a visual journey through the data, uncovering
                    patterns and meaningful observations.
                  </p>
                  <button onClick={() => setActivePage("Story")}>
                    Discover the Story ↗
                  </button>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {(activePage === "Dashboard" || activePage === "Story") && (
        <section className="cognos-page">
          <div className="cognos-heading">
            <span className="section-tag">GLOBAL SUPERSTORE ANALYTICS</span>
            <h1>
              {activePage === "Dashboard"
                ? "Interactive Dashboard"
                : "Analytics Story"}
            </h1>
            <p>
              {activePage === "Dashboard"
                ? "Explore the interactive retail performance dashboard."
                : "Discover the insights and narrative behind the data."}
            </p>
          </div>

          <div className="cognos-toolbar">
            <span>
              <span className="live-dot"></span>
              IBM Cognos Analytics
            </span>

            <a
              href={openCognos}
              target="_blank"
              rel="noreferrer"
              className="open-cognos-btn"
            >
              Open in Cognos ↗
            </a>
          </div>

          <div className="cognos-frame">
            <iframe
              key={activePage}
              src={openCognos}
              title={`IBM Cognos ${activePage}`}
              width="100%"
              height="750"
              allowFullScreen
              loading="lazy"
            />
          </div>

          <p className="cognos-note">
            If the content does not load here, open it directly in IBM Cognos
            using the button above. You may need to sign in.
          </p>
        </section>
      )}

      {activePage === "Insights" && (
        <section className="placeholder-page">
          <span className="section-tag">GLOBAL SUPERSTORE ANALYTICS</span>
          <h1>Key Insights</h1>
          <p>
            Business findings and recommendations based on the actual
            dashboard and story will be presented here.
          </p>
          <div className="embed-placeholder">
            <h3>Insights Coming Soon</h3>
            <p>We'll add your verified findings here.</p>
          </div>
        </section>
      )}

      {activePage === "About" && (
        <section className="placeholder-page">
          <span className="section-tag">ABOUT THE PROJECT</span>
          <h1>Global Superstore Analytics</h1>
          <p>
            An individual business intelligence project exploring retail
            performance through data visualization and storytelling.
          </p>
          <div className="embed-placeholder">
            <h3>Project Information</h3>
            <p>Tools: IBM Cognos Analytics and data visualization.</p>
            <p>Author: Prachi Kaushik</p>
            <p>Institution: K.R. Mangalam University</p>
          </div>
        </section>
      )}

      <footer>
        <div className="logo">
          <span className="logo-icon">I.</span>
          <span>INSIGHT<span className="logo-dot">.</span></span>
        </div>
        <p>Turning data into meaningful business insights.</p>
        <span>Global Superstore Analytics Project</span>
      </footer>
    </div>
  );
}

export default App;
