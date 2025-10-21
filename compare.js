

// Set the dimensions of the canvas / graph
var	margin = {top: 30, right:200, bottom: 70, left: 150},
	width = 1200 ,
	height = 500 - margin.top - margin.bottom;
 

// Set the ranges
var	x = d3.scale.linear().range([0, width- margin.left - margin.right]);
var	y = d3.scale.linear().range([height, 0]);
var	y2 = d3.scale.linear().range([height, 0]);
 
// Define the axes
var	xAxis = d3.svg.axis().scale(x)
	.orient("bottom").ticks(5);
 
var	yAxis = d3.svg.axis().scale(y)
    .orient("left").ticks(5);

var	yAxis2 = d3.svg.axis().scale(y2)
	.orient("right").ticks(5);    
 
    x.domain([2004,2017]);
    y.domain([0, 10]);


// Adds the svg canvas
var	svg = d3.select("#compare")
	.append("svg")
		.attr("width", width + margin.left + margin.right)
		.attr("height", height + margin.top + margin.bottom)
	.append("g")
		.attr("transform", "translate(" + margin.left + "," + margin.top + ")");
 
        	//    
    // Add the X Axis
svg.append("g")		
    .attr("class", "x axis")
    .attr("transform", "translate(0," + height + ")")
    .call(xAxis)
    .append("text")
        .attr("class", "axis-title")
        .attr("x", width/2.7)
        .attr("dy", "2.71em")
        .style("text-anchor", "end")
        .attr("fill", "black")
        .text("Year");

// Add the Y Axis
svg.append("g")		
    .attr("class", "y axis")
    .call(yAxis)
    .append("text")
    .attr("class", "y-axis-title")
    .attr("transform", "rotate(-90)")
    .attr("x", -150)
    .attr("y", -30)
   //.attr("dx", "3.71em")
    .style("text-anchor", "end")
    .attr("fill", "black")
        .text("World Happiness Index");

// Define the line
var	valueline = d3.svg.line()
.interpolate("monotone")   
	.x(function(d) { 
        return x(d.date); 
    })
    .y(function(d) { return y(d.value); })
    ;

	// Get the data

var c20 = d3.scale.category20();

function compare(countries,selctedMetric){

    svg.selectAll(".line").remove()
    svg.selectAll(".legend").remove()
    svg.selectAll(".circle").remove()
    svg.selectAll(".y2").remove()
    svg.selectAll("rect").remove()
var data = [];
var min = 9999, max =0;
countries.forEach(function(country,i) {
    var keys= d3.keys(happinessData[country])
    keys.forEach(function(d) {  
    if(happinessData[country][d][selctedMetric]){
        if(Number(happinessData[country][d][selctedMetric])<min){
            min = Number(happinessData[country][d][selctedMetric]);
        } else if(Number(happinessData[country][d][selctedMetric])>max){
            max = Number(happinessData[country][d][selctedMetric]);
        }
    }
});
});
console.log(min,max);
y2.domain([min, max]); 

svg.append("g")		
    .attr("class", "y2 axis")
    .attr("transform", "translate("+(width-margin.right-margin.left+20)+"," + 0 + ")")
    .call(yAxis2)
    .append("text")
    .attr("class", "y-axis-title-3")
    .attr("transform", "rotate(-90)")
    .attr("x", -150)
    .attr("y", 55)
   //.attr("dx", "3.71em")
    .style("text-anchor", "end")
    .attr("fill", "black")
        .text(selctedMetric);

if(countries){
countries.forEach(function(country,i) {
    
    var keys= d3.keys(happinessData[country]),data = [];
    keys.forEach(function(d) {  
        
        if(happinessData[country][d]["happiness"])
        data.push({"date":d,"value":happinessData[country][d]["happiness"],"barValue":Number(happinessData[country][d][selctedMetric])})
        });

	// Add the valueline path.
	svg.append("path")	
		.attr("class", "line line-3-"+i)
        .attr("d", valueline(data))
        .style("stroke",function(d){
            return c20(i)
        });

        animatelines(i,3)
    var bar = svg.selectAll("rect")
        .data(data)
      .enter().append("rect");


       bar 
       .style("fill", "steelblue")
        .style("opacity", "0.1")
        .attr("height",0)
        .attr("y", function(d) { return y2(0); })
       .transition()
        .delay(function(d,i){
            return 100*i;
        })
        .style("fill", "steelblue")
        .style("opacity", "0.5")
        .attr("x", function(d) { return x(d.date)-20; })
        .attr("width", 40)
        .attr("y", function(d) { return y2(Number(d.barValue)); })
        .attr("height", function(d) { 
          
            return height - y2(Number(d.barValue))-margin.bottom-10; });

        bar.on('mouseover', function(d){
            tooltip.attr("class", "data-tooltip");
        tooltip.style("left", d3.event.pageX + 10 + "px");
        tooltip.style("top", d3.event.pageY - 25 + "px");
        tooltip.style("display", "inline-block");
             
        tooltip.html("<div class='tooltip-title'>"+d.date+" : "+country+"</div><div class='tooltip-count'> Happiness Index :"+Number(d.value).toFixed(2)+
        "</br>"+selctedMetric+ " "+Number(d.barValue).toFixed(2)+
        "<div>");   
        })
        .on("mouseout", function(d) {
            tooltip.style("display", "none");
        });;


    var selectCircle = svg.selectAll(".c-"+country)
        .data(data)
        .enter()
        .append("circle");

    selectCircle
    .attr("r", 0)
    .style("fill",function(d){
        return c20(i)
    })
    .transition()
        .delay(1000)
    .attr("class", "circle c-"+country)
    .attr("r", 3.5)
    .attr("cx", function(d) {
      return x(d.date)
    })
    .attr("cy", function(d) {
      return y(d.value)
    })
    .style("fill",function(d){
        return c20(i)
    });

    selectCircle.on('mouseover', function(d){
        tooltip.attr("class", "data-tooltip");
    tooltip.style("left", d3.event.pageX + 10 + "px");
    tooltip.style("top", d3.event.pageY - 25 + "px");
    tooltip.style("display", "inline-block");
         
    tooltip.html("<div class='tooltip-title'>"+d.date+" : "+country+"</div><div class='tooltip-count'> Happiness Index :"+Number(d.value).toFixed(2)+
    "</br>"+selctedMetric+ " "+Number(d.barValue).toFixed(2)+
    "<div>");   
    })
    .on("mouseout", function(d) {
        tooltip.style("display", "none");
    });
	
   

 });
}
}