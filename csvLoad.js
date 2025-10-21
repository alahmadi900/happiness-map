function loadData(){

    d3.csv("happiness-input.csv",function(input) {
        d3.csv("gdp.csv",function(inputGDP) {
            d3.csv("corruption.csv",function(inputCorruption) {
                d3.csv("working_hours.csv",function(inputWorking) {
                    d3.csv("suicide.csv",function(inputSuicide) {
                        d3.csv("life.csv",function(inputLife) {
        input.forEach(function(d) {
                if(!happinessData[d.Entity]){
                    happinessData[d.Entity] ={} }
                if(!happinessData[d.Entity][d["Year"]]){
                    happinessData[d.Entity][d["Year"]]={
                 }
                }
                d.Entity.replace(/['"]+/g, '')
                happinessData[d.Entity][d["Year"]]["happiness"]=d["World Happiness Report 2016 (Cantril Ladder (0=worst; 10=best))"]
                
                if(happinessData[d.Entity][d["Year"]-1] && happinessData[d.Entity][d["Year"]-1]["happiness"] && happinessData[d.Entity][d["Year"]-1]["happiness"]!="NA"){
                 if(happinessData[d.Entity][d["Year"]-1]["happiness"]>happinessData[d.Entity][d["Year"]]["happiness"]) {
                    happinessData[d.Entity][d["Year"]]["happiness_change"]="-1"
                 } else  if(happinessData[d.Entity][d["Year"]-1]["happiness"]==happinessData[d.Entity][d["Year"]]["happiness"]){
                    happinessData[d.Entity][d["Year"]]["happiness_change"]="0"
                 } else
                    happinessData[d.Entity][d["Year"]]["happiness_change"]="1";
                } else {
                    happinessData[d.Entity][d["Year"]]["happiness_change"]="NA"
                }
       
        });
        inputGDP.forEach(function(d) {
            if(!happinessData[d.Entity]){
                happinessData[d.Entity] ={} }
            if(!happinessData[d.Entity][d["Year"]]){
                happinessData[d.Entity][d["Year"]]={
             }
            }
            d.Entity.replace(/['"]+/g, '')
            happinessData[d.Entity][d["Year"]]["GDP"]=d["GDP per capita, PPP (constant 2011 international $) (constant 2011 international $)"]
   
   
    });
    inputCorruption.forEach(function(d) {
            
        if(!happinessData[d.Entity]){
            happinessData[d.Entity] ={} }
        if(!happinessData[d.Entity][d["Year"]]){
            happinessData[d.Entity][d["Year"]]={
         }
        }
        d.Entity.replace(/['"]+/g, '')
        happinessData[d.Entity][d["Year"]]["Corruption"]=d["Corruption Perception Index"]


});
inputWorking.forEach(function(d) {
            
    if(!happinessData[d.Entity]){
        happinessData[d.Entity] ={} }
    if(!happinessData[d.Entity][d["Year"]]){
        happinessData[d.Entity][d["Year"]]={
     }
    }
    d.Entity.replace(/['"]+/g, '')
    happinessData[d.Entity][d["Year"]]["Working"]=d["Work hours per persons engaged (hours per person engaged)"]


});
inputSuicide.forEach(function(d) {
    if(d["Year"]>2000){
    if(!happinessData[d.Entity]){
        happinessData[d.Entity] ={} }
    if(!happinessData[d.Entity][d["Year"]]){
        happinessData[d.Entity][d["Year"]]={
     }
    }
    d.Entity.replace(/['"]+/g, '')
    happinessData[d.Entity][d["Year"]]["Suicide"]=d["Deaths - Self-harm - Sex: Both - Age: Age-standardized (Rate) (deaths per 100,000 individuals)"]
    }

});
inputLife.forEach(function(d) {
            if(d["Year"]>2000){
    if(!happinessData[d.Entity]){
        happinessData[d.Entity] ={} }
    if(!happinessData[d.Entity][d["Year"]]){
        happinessData[d.Entity][d["Year"]]={
     }
    }
    d.Entity.replace(/['"]+/g, '')
    happinessData[d.Entity][d["Year"]]["Life Expectancy"]=d["Life expectancy (Clio-Infra up to 1949; UN Population Division for 1950 to 2015) (years)"]
            }

});
console.log(happinessData)
      drawMap("2005",$("input[name='type']:checked").val());
      loadSelect2()
      drawBubble($("#metricX").val(),$("#metricY").val(),$("#metricR").val(),"2015")
    });
});
                });
});
        });
      });
      
}   
