'use client'

import { teamMembers } from '@/constants/data'
import Image from 'next/image'

export default function Team() {
  return (
    <section id="team" className="team">
      <h2>Our Players</h2>
      <div className="team-grid">
        {teamMembers.map((member) => (
          <div key={member.name} className="team-member fade-in">
            <Image
              src={member.image}
              alt={member.name}
              width={300}
              height={280}
              style={{ objectFit: 'cover', width: '100%', height: 280 }}
            />
            <h3>{member.name}</h3>
            <p>{member.position}</p>
          </div>
        ))}
      </div>
    </section>
  )
}