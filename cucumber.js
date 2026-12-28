
module.exports = {
   default:{
    paths: ["features/**/*.feature"],
    require: ["step_definition/**/*.ts"],
    requireModule: ["tsx/cjs"],
    //      dryRun: true,
    format :[
        "html:reports/cucumber-report.html"
    ],
   // dryRun: true,
    worldParameters: {
        url:"https://practicetestautomation.com/practice-test-login/"
    },
    tags:"@test"
   }
}