function createAbout() {
    const about = document.createElement('div');
    about.className = 'about';
    
    const heading = document.createElement('h1');
    heading.textContent = 'About La Bella Cucina';
    about.appendChild(heading);
    
    const story = document.createElement('div');
    story.className = 'story';
    
    const storyText = document.createElement('p');
    storyText.textContent = 'La Bella Cucina was founded in 1995 by Giovanni and Maria Moretti, who immigrated from Naples, Italy with a dream to share their family\'s culinary traditions with their new community. What started as a small trattoria has grown into one of the city\'s most beloved Italian restaurants.';
    story.appendChild(storyText);
    
    const storyText2 = document.createElement('p');
    storyText2.textContent = 'For over 25 years, we\'ve been serving authentic Italian dishes made from recipes passed down through generations. Our commitment to quality and tradition has remained unchanged, even as our restaurant has grown.';
    story.appendChild(storyText2);
    
    about.appendChild(story);
    
    const team = document.createElement('div');
    team.className = 'team';
    
    const teamHeading = document.createElement('h2');
    teamHeading.textContent = 'Meet Our Team';
    team.appendChild(teamHeading);
    
    const teamMembers = [
        { name: 'Giovanni Moretti', role: 'Executive Chef & Owner', bio: 'Born and raised in Naples, Giovanni brings 40 years of culinary expertise to our kitchen.' },
        { name: 'Maria Moretti', role: 'Pastry Chef & Owner', bio: 'Maria\'s desserts have been featured in numerous culinary magazines and are customer favorites.' },
        { name: 'Marco Rossi', role: 'Head Chef', bio: 'Trained in Florence, Marco has been with La Bella Cucina for 15 years.' },
        { name: 'Sophia Conti', role: 'Sommelier', bio: 'Sophia curates our extensive wine collection and ensures perfect pairings with every dish.' }
    ];
    
    teamMembers.forEach(member => {
        const memberElement = document.createElement('div');
        memberElement.className = 'team-member';
        
        const memberName = document.createElement('h3');
        memberName.textContent = member.name;
        
        const memberRole = document.createElement('p');
        memberRole.className = 'role';
        memberRole.textContent = member.role;
        
        const memberBio = document.createElement('p');
        memberBio.textContent = member.bio;
        
        memberElement.appendChild(memberName);
        memberElement.appendChild(memberRole);
        memberElement.appendChild(memberBio);
        team.appendChild(memberElement);
    });
    
    about.appendChild(team);
    
    return about;
}

export default createAbout;