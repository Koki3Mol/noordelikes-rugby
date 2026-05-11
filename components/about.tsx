import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="about">
      <h2>About Our Club</h2>
      <div className="about-content">
        <div className="about-text">
          <p>
            Noordelikes is an amateur rugby club based in Polokwane (Pietersburg), Limpopo.
            We field three senior teams and an U/21 side, proudly competing in the local leagues.
            With a history of six league titles (B Division), we are a family of passionate players,
            coaches, and supporters.
          </p>
          <p>
            <strong>Address:</strong> 101 Vermikuliet St, Polokwane Ext 8, Polokwane, 0700, South Africa
          </p>
          <div className="stats">
            <div className="stat-item">
              <h3>3</h3>
              <p>Senior Teams</p>
            </div>
            <div className="stat-item">
              <h3>6</h3>
              <p>League Titles</p>
            </div>
            <div className="stat-item">
              <h3>1970</h3>
              <p>Established</p>
            </div>
          </div>
        </div>
        <div className="about-image">
          <Image
            src="/images/logo.png"
            alt="Club history"
            width={600}
            height={400}
            style={{ objectFit: 'cover' }}
          />
        </div>
      </div>
    </section>
  )
}