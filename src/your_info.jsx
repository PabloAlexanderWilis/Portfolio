//////////////////////////////////////// ** HEADER / HERO SECTION **///////////////////////////////////////////

// your_info.jsx

const backgroundImageUrl = 'src/assets/images/Background.png';


// Enter here your first and last name
const name = {
  firstname: 'Pablo',
  lastname: 'Alexander WIlis',
// Enter as url a link where your resume can be downloaded ( dropbox, OneDrive, ect )
  url: 'https://www.google.com',
};

// Display your job title or skills or whatever you want in the typewriter
const typeWriterText = [
    'Game Designer',
    'Generalist'
//  'UX/UI designer...',
//  'Cool dude...'  
];

// Social media profiles buttons
const socialProfiles = [
  {
    name: 'LinkedIn',
    icon: 'lni lni-linkedin',
    url: 'https://www.linkedin.com/Pablo-Alexander-Wilis',
  },
  {
    name: 'GitHub',
    icon: 'lni lni-github',
    url: 'https://github.com/PabloAlexanderWilis',
  },
  //   Add more social profiles here, it will automatically add more link-buttons with icons (if available)
  //   {
  //     name: 'Twitter',
  //     icon: 'lni lni-twitter',
  //     url: 'https://twitter.com/your-username',
  //   },
  //   {
  //     name: 'Facebook',
  //     icon: 'lni lni-facebook',
  //     url: 'https://facebook.com/your-username',
  //   },
];

//////////////////////////////////////// ** CONTENT SECTION **//////////////////////////////////////////////////


const categories = [
  {
    name: 'Web Development',
    icon: 'lni lni-code',
    title: 'Game Designer',
    description:
      "I have experience in designing games in concepts and levels.",
    skills: [
      //{
      //  icon: 'lni lni-camera',
      //  title: 'HTML5',
      //},
      //{
      //  icon: 'lni lni-certificate',
      //  title: 'CSS3',
      //},
      //{
      //  icon: 'lni lni-instagram',
      //  title: 'JavaScript',
      //},
    ],
  },
  {
    name: 'Generalist',
    icon: 'lni lni-code',
    title: 'Generalist',
    description:
    "I am currently trying to broaden my approach by going to video game OSTs and music designs.",
    skills: [
      //{
      //  icon: 'lni lni-adobe',
      //  title: 'adobe',
      //},
      //{
      //  icon: 'lni lni-code',
      //  title: 'Code',
      //},
      //{
      //  icon: 'lni lni-sketch',
      //  title: 'Sketch'
      //},
     
      
    ],
  },
  
  
];

// Here you can give in your achiements in a number counter animation
const achievements = [
  //{ word: 'bullshit', value: 100, unit: '%' },
  //{ word: 'finished projects', value: 7500, unit: '' },
  //{ word: 'experience', value: 20, unit: ' years' },
];



// If you already have some projects, fill the url 
const projectData = [
  {
    title: 'BrightStar Command',
        description: 'Bright Star Command is a 2D top-down shooter game where you control a private military contractor sent to rescue a really important person supposedly trapped in a building filled with numerous amount of creatures that look and act like the ordinary zombie. I worked on the games overall design and the balancing.',
        demoUrl: 'src/assets/images/BrightStarCommand-clip.gif' 
  },
  {
    title: 'Project: Condemnation',
      description: 'Project : Condemnation is a 2D top-down game where the player plays as an operative sent to investigate and recover a cursed artifact from a mansion. I contributed mostly on programming this game and also in some part of the game balance.',
      demoUrl: 'src/assets/images/ProjectCondemnation-clip.gif' 
  },
  {
    title: 'Cold Core',
      description: 'Cold Core is a 2D Platformer Action Shooter, Where players play as Rogue AI Military Mech. I worked on the sound effects of this game.',
      demoUrl: 'src/assets/images/ColdCore-clip.gif' 
  },
  {
    title: 'Project GP1',
    description: 'This game is an university project I did.',
    demoUrl: 'src/assets/images/ProjectGP1-clip.gif' 
  },
  
];


//////////////////////////////////////// ** FOOTER SECTION **//////////////////////////////////////////////////



// You can tell something about yourself in the infotext.
const aboutMeText = {
    infotext: `Hi there. I am Pablo Alexander Wilis. I am an undergraduate currently studying at Binus University. I am an aspiring game designer with some experiences in programming to help me in designing games so that I can be innovative while also knowing realistically how far can I pull off a mechanic in a video game.
        `,
};

// For contact form: You need to make an account on emailjs.com
// There you can choose a free tier ( 200 emails per month )
// In your account settings you can see 'serviceID, templateID and userID. 
// Fill them here and it will automatically work. 

const emailConfig = {
  serviceID: 'service_XXXXXXX',
  templateID: 'template_XXXXXXXX',
  userID: 'XXXXXXXXXXXX',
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
  emailConfig,
};
