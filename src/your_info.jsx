//////////////////////////////////////// ** HEADER / HERO SECTION **///////////////////////////////////////////

// your_info.jsx

import backgroundClip from './src/assets/images/Background.png';
import brightstarcommandClip from './src/assets/images/BrightStarCommand-clip.gif';
import projectcondemnationClip from './src/assets/images/ProjectCondemnation-clip.gif';
import coldcoreClip from './src/assets/images/ColdCore-clip.gif';
import projectgp1Clip from './src/assets/images/ProjectGP1-clip.gif';

const backgroundImageUrl = backgroundClip;

// Enter here your first and last name
const name = {
    firstname: 'Pablo',
    lastname: 'Alexander Wilis',
    // Enter as url a link where your resume can be downloaded (dropbox, OneDrive, etc.)
    url: 'https://drive.google.com/drive/folders/1hDscPrOrkNPJb2cw7Tq9guPbT_t7q6o5?usp=drive_link',
};

// Display your job title or skills or whatever you want in the typewriter
const typeWriterText = [
    'Game Designer',
    'Generalist',
];

// Social media profiles buttons
const socialProfiles = [
    {
        name: 'LinkedIn',
        icon: 'lni lni-linkedin',
        url: 'https://www.linkedin.com/in/Pablo-Alexander-Wilis',
    },
    {
        name: 'GitHub',
        icon: 'lni lni-github',
        url: 'https://github.com/PabloAlexanderWilis',
    },
];

//////////////////////////////////////// ** CONTENT SECTION **//////////////////////////////////////////////////

const categories = [
    {
        name: 'Web Development',
        icon: 'lni lni-code',
        title: 'Game Designer',
        description: 'I have experience in designing games in concepts and levels.',
        skills: [],
    },
    {
        name: 'Generalist',
        icon: 'lni lni-code',
        title: 'Generalist',
        description:
            'I am currently trying to broaden my approach by going to video game OSTs and music designs.',
        skills: [],
    },
];

// Here you can give in your achievements in a number counter animation
const achievements = [];

// If you already have some projects, fill the url
const projectData = [
    {
        title: 'BrightStar Command',
        description:
            'Bright Star Command is a 2D top-down shooter game where you control a private military contractor sent to rescue a really important person supposedly trapped in a building filled with numerous amount of creatures that look and act like the ordinary zombie. I worked on the games overall design and the balancing.',
        demoUrl: brightstarcommandClip,
    },
    {
        title: 'Project: Condemnation',
        description:
            'Project: Condemnation is a 2D top-down game where the player plays as an operative sent to investigate and recover a cursed artifact from a mansion. I contributed mostly on programming this game and also in some part of the game balance.',
        demoUrl: projectcondemnationClip,
    },
    {
        title: 'Cold Core',
        description:
            'Cold Core is a 2D Platformer Action Shooter, where players play as Rogue AI Military Mech. I worked on the sound effects of this game.',
        demoUrl: coldcoreClip,
    },
    {
        title: 'Project GP1',
        description: 'This game is a university project I did.',
        demoUrl: projectgp1Clip,
    },
];

//////////////////////////////////////// ** FOOTER SECTION **//////////////////////////////////////////////////

const aboutMeText = {
    infotext: `Hi there. I am Pablo Alexander Wilis. I am an undergraduate currently studying at Binus University. I am an aspiring game designer with some experiences in programming to help me in designing games so that I can be innovative while also knowing realistically how far can I pull off a mechanic in a video game.`,
};

export {
    backgroundImageUrl,
    name,
    typeWriterText,
    socialProfiles,
    categories,
    achievements,
    projectData,
    aboutMeText,
};