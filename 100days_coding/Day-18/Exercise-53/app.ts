// A list showing a programmer's skills in detail

let developerSkills = {
    languages : ["TypeScript", "JavaScript", "Python"],
    frameWorks : ["React", "Angular", "vue"],
    tools : ['Git', "Webpack", "Docker"]
}

// Getting specific skills from the list through destructing object

let {languages, frameWorks, tools} = developerSkills

console.log(`Language: ${languages[0]} FrameWork: ${frameWorks[0]} Tool: ${tools[0]}`);
console.log(`Language: ${languages[1]} FrameWork: ${frameWorks[1]} Tool: ${tools[1]}`);
console.log(`Language: ${languages[2]} FrameWork: ${frameWorks[2]} Tool: ${tools[2]}`);