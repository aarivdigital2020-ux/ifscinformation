"use client"

import { useState } from "react"

export default function Page() {
  const [query, setQuery] = useState("")

  return (
    <main style={styles.page}>

      {/* ================= HEADER ================= */}
      <header style={styles.header}>
        
        {/* LOGO */}
        <div style={styles.logoSection}>
          <h1 style={styles.logo}>IFSC Information</h1>
        </div>

        {/* MENU */}
        <nav style={styles.navbar}>
          
          <div style={styles.menuItem}>Home</div>

          <div style={styles.dropdown}>
            <button style={styles.dropbtn}>Banks ▼</button>

            <div style={styles.dropdownContent}>
              <a href="#">SBI</a>
              <a href="#">HDFC</a>
              <a href="#">ICICI</a>
              <a href="#">Axis Bank</a>
              <a href="#">PNB</a>
            </div>
          </div>

          <div style={styles.dropdown}>
            <button style={styles.dropbtn}>States ▼</button>

            <div style={styles.dropdownContent}>
              <a href="#">Andhra Pradesh</a>
              <a href="#">Telangana</a>
              <a href="#">Tamil Nadu</a>
              <a href="#">Karnataka</a>
            </div>
          </div>

          <div style={styles.dropdown}>
            <button style={styles.dropbtn}>Cities ▼</button>

            <div style={styles.dropdownContent}>
              <a href="#">Hyderabad</a>
              <a href="#">Chennai</a>
              <a href="#">Bangalore</a>
              <a href="#">Vijayawada</a>
            </div>
          </div>

          <div style={styles.dropdown}>
            <button style={styles.dropbtn}>Branch Locator ▼</button>

            <div style={styles.dropdownContent}>
              <a href="#">Near Me</a>
              <a href="#">By IFSC</a>
              <a href="#">By City</a>
            </div>
          </div>

          <div style={styles.dropdown}>
            <button style={styles.dropbtn}>Bank Holidays ▼</button>

            <div style={styles.dropdownContent}>
              <a href="#">RBI Holidays</a>
              <a href="#">AP Holidays</a>
              <a href="#">National Holidays</a>
            </div>
          </div>

        </nav>

      </header>

      {/* ================= TOP AD ================= */}
      <div style={styles.topAd}>
        TOP ADVERTISEMENT SPACE 970 x 90
      </div>

      {/* ================= MAIN LAYOUT ================= */}
      <div style={styles.layout}>

        {/* LEFT SIDEBAR */}
        <aside style={styles.leftSidebar}>

          <div style={styles.sidebarAd}>
            LEFT AD SPACE
            <br />
            160 x 600
          </div>

          <div style={styles.sidebarCard}>
            <h3>Quick Links</h3>

            <ul style={styles.sidebarList}>
              <li>SBI IFSC Codes</li>
              <li>HDFC IFSC Codes</li>
              <li>ICICI Branches</li>
              <li>NEFT Codes</li>
            </ul>
          </div>

        </aside>

        {/* CENTER CONTENT */}
        <section style={styles.mainContent}>

          {/* HERO */}
          <div style={styles.hero}>
            <h2 style={styles.heroTitle}>
              Search IFSC Codes Instantly
            </h2>

            <p style={styles.heroText}>
              Find IFSC code, MICR code, branch details,
              bank address and contact information.
            </p>

            <div style={styles.searchBox}>
              <input
                type="text"
                placeholder="Search IFSC / Bank / City"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={styles.input}
              />

              <button style={styles.searchButton}>
                Search
              </button>
            </div>
          </div>

          {/* RESULTS SECTION */}
          <div style={styles.card}>
            <h2>Latest Searches</h2>

            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Bank</th>
                  <th style={styles.th}>IFSC</th>
                  <th style={styles.th}>City</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td style={styles.td}>SBI</td>
                  <td style={styles.ifsc}>SBIN0001234</td>
                  <td style={styles.td}>Hyderabad</td>
                </tr>

                <tr>
                  <td style={styles.td}>HDFC</td>
                  <td style={styles.ifsc}>HDFC0005678</td>
                  <td style={styles.td}>Chennai</td>
                </tr>
              </tbody>
            </table>
          </div>

        </section>

        {/* RIGHT SIDEBAR */}
        <aside style={styles.rightSidebar}>

          <div style={styles.sidebarAdLarge}>
            RIGHT AD SPACE
            <br />
            300 x 600
          </div>

          <div style={styles.sidebarCard}>
            <h3>Popular Searches</h3>

            <ul style={styles.sidebarList}>
              <li>Bank Holidays 2026</li>
              <li>RBI Updates</li>
              <li>MICR Search</li>
              <li>Branch Locator</li>
            </ul>
          </div>

          <div style={styles.sidebarAd}>
            ADVERTISEMENT
            <br />
            300 x 250
          </div>

        </aside>

      </div>

      {/* ================= FOOTER ================= */}
      <footer style={styles.footer}>
        © 2026 IFSC Information. All Rights Reserved.
      </footer>

    </main>
  )
}

const styles: any = {
  page: {
    backgroundColor: "#f5f7fb",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif"
  },

  header: {
    backgroundColor: "#ffffff",
    padding: "15px 30px",
    borderBottom: "1px solid #ddd",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap"
  },

  logoSection: {
    display: "flex",
    alignItems: "center"
  },

  logo: {
    margin: 0,
    fontSize: "30px",
    fontWeight: "bold"
  },

  navbar: {
    display: "flex",
    gap: "18px",
    alignItems: "center",
    flexWrap: "wrap"
  },

  menuItem: {
    cursor: "pointer",
    fontWeight: "bold"
  },

  dropdown: {
    position: "relative"
  },

  dropbtn: {
    backgroundColor: "transparent",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "15px"
  },

  dropdownContent: {
    display: "none",
    position: "absolute",
    backgroundColor: "#fff",
    minWidth: "180px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    borderRadius: "8px",
    zIndex: 10,
    padding: "10px"
  },

  topAd: {
    height: "90px",
    margin: "20px auto",
    width: "95%",
    backgroundColor: "#ddd",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold"
  },

  layout: {
    display: "grid",
    gridTemplateColumns: "200px 1fr 320px",
    gap: "20px",
    width: "95%",
    margin: "0 auto"
  },

  leftSidebar: {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },

  rightSidebar: {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },

  sidebarAd: {
    backgroundColor: "#ddd",
    height: "250px",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    fontWeight: "bold"
  },

  sidebarAdLarge: {
    backgroundColor: "#ddd",
    height: "600px",
    borderRadius: "12px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    fontWeight: "bold"
  },

  sidebarCard: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
  },

  sidebarList: {
    paddingLeft: "18px",
    lineHeight: "2"
  },

  mainContent: {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },

  hero: {
    backgroundColor: "#fff",
    padding: "40px",
    borderRadius: "16px",
    textAlign: "center",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
  },

  heroTitle: {
    fontSize: "38px",
    marginBottom: "10px"
  },

  heroText: {
    color: "#666",
    marginBottom: "30px"
  },

  searchBox: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    flexWrap: "wrap"
  },

  input: {
    width: "400px",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    fontSize: "16px"
  },

  searchButton: {
    padding: "14px 22px",
    backgroundColor: "#111827",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  card: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "16px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse"
  },

  th: {
    backgroundColor: "#111827",
    color: "#fff",
    padding: "14px",
    textAlign: "left"
  },

  td: {
    padding: "14px",
    borderBottom: "1px solid #eee"
  },

  ifsc: {
    padding: "14px",
    borderBottom: "1px solid #eee",
    color: "#2563eb",
    fontWeight: "bold"
  },

  footer: {
    marginTop: "40px",
    padding: "20px",
    textAlign: "center",
    color: "#777"
  }
}