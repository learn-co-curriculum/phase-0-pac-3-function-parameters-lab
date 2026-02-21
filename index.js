function introduction(name) {
  return `Hi, my name is ${name}.`;
}

console.log(introduction("Julian"));
function introductionWithLanguage(name, language) {
    return `Hi, my name is ${name} and I am learning to program in ${language}.`;
}
function sayHelloTo(firstName = "Julian") {
  console.log(`Hello, ${firstName}!`);
}
function introductionWithLanguageOptional(name, language = "JavaScript") {
  return `Hi, my name is ${name} and I am learning to program in ${language}.`;
}
