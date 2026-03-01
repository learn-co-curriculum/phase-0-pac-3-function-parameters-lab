//function prameters lab

function introduction(name) {//function with one parameter
    return `Hi, my name is ${name}.`
}

function introductionWithLanguage(name, language) {//function with two parameters
    return `Hi, my name is ${name} and I am learning to program in ${language}.`
}

function introductionWithLanguageOptional(name, language = "JavaScript") {//fucntion with optional parameter
    return `Hi, my name is ${name} and I am learning to program in ${language}.`
}