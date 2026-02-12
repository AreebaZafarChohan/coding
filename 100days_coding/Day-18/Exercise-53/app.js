// A list showing a programmer's skills in detail
var developerSkills = {
    languages: ["TypeScript", "JavaScript", "Python"],
    frameWorks: ["React", "Angular", "vue"],
    tools: ['Git', "Webpack", "Docker"]
};
// Getting specific skills from the list through destructing object
var languages = developerSkills.languages, frameWorks = developerSkills.frameWorks, tools = developerSkills.tools;
console.log("Language: ".concat(languages[0], " FrameWork: ").concat(frameWorks[0], " Tool: ").concat(tools[0]));
console.log("Language: ".concat(languages[1], " FrameWork: ").concat(frameWorks[1], " Tool: ").concat(tools[1]));
console.log("Language: ".concat(languages[2], " FrameWork: ").concat(frameWorks[2], " Tool: ").concat(tools[2]));
